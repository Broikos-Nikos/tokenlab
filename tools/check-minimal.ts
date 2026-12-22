/**
 * The claim in the name: the smallest runs of tokens that form whole characters.
 *
 *   npm run check:minimal
 *
 * `check:segments` is the strong gate here and it holds a lot: the drawn text
 * is the text, the ids are all covered, the fracture counts per encoding are
 * what they should be, and a capped segmentation agrees with an uncapped one on
 * its prefix. It holds all of that against a table of chosen strings.
 *
 * What nothing held is the word "smallest". `segment` is documented as
 * returning the smallest runs whose bytes form whole characters, and the
 * fracture count on the page is a count of runs longer than one token. If a run
 * could have been cut shorter, every number downstream is too small and too
 * dramatic at once: fewer segments, each of them looking more fractured than
 * the tokenizer made it. That is the figure this project leads with.
 *
 * So this file states the contract and lets a generator hunt for the
 * counterexample, over text nobody chose:
 *
 *   minimal     no segment of 2 or more tokens has a shorter prefix that
 *               already forms whole characters
 *   whole       no decoded segment carries U+FFFD, which is what a lossy
 *               decoder emits when the bytes were not whole after all
 *   partition   the segment texts concatenate to the text, and their ids to
 *               the ids, with nothing dropped or doubled
 *   fractured   the reported count is the number of segments over one token
 *   determinism the same ids give the same segmentation every time
 *
 * `minimal` is the one worth having and the only one here `check:segments`
 * could not have. It is checked the slow and obvious way, by trying every
 * shorter prefix of every multi-token segment with a strict decoder, which is
 * the definition rather than a restatement of the implementation: `segment`
 * decides boundaries from the bytes without decoding, and this decodes.
 *
 * `determinism` is in the list because of chunkline, where the same four lines
 * of prefix decoding drew 19 rules in the wrong place for three months.
 * `src/lib/segment.ts` already works in bytes with a decoder it owns precisely
 * to make that impossible, and a property that cannot fail today is the one to
 * keep: it is the regression test for the next person who finds the byte walk
 * slow and reaches for the library's decode.
 *
 * Method borrowed, not installed: Trail of Bits' `property-based-testing`
 * skill, downloaded to a temporary folder on 2026-12-22 and audited clean.
 */
import { ENCODINGS, loadEncoder, type Encoder, type EncodingId } from '../src/lib/tokenizers'
import { segment, textOf } from '../src/lib/segment'

const CASES = Number(process.env.MINIMAL_CASES ?? 50)
const ONLY = process.argv[2] === undefined ? null : Number(process.argv[2])

/** Strict: throws unless the bytes are complete, valid UTF-8. That throw is the test. */
const strict = new TextDecoder('utf-8', { fatal: true })

const prng = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

/*
 * Alphabets chosen for where a tokenizer spends more than one token on one
 * character, because a segment of one token is minimal by definition and tells
 * this gate nothing. Polytonic Greek and emoji are the expensive cases on every
 * encoding here; ASCII is in it so the common case is covered too.
 */
const ALPHABETS: Record<string, string[]> = {
  ascii: [...'the quick brown fox 0123456789 ,.!? \n'],
  greek: [...'ακόμη και όταν ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ ςάέήίόύώϊϋΐΰ'],
  polytonic: [...'ᾳᾴᾶᾷἀἁἂἃἄἅἆἇἈἉᾊᾋῆῇῒΐῖῗῢΰῦῧ'],
  cjk: [...'日本語と中文和한국어。、'],
  emoji: ['\u{1f600}', '\u{1f648}', '\u{1f680}', '\u{1f1ec}\u{1f1f7}', '\u{1f469}\u200d\u{1f4bb}'],
  combining: [...'a\u0301e\u0300i\u0302o\u0308u\u030a'],
}
const NAMES = Object.keys(ALPHABETS)

/*
 * Text of whole characters, never cut through one.
 *
 * The first version ended with `out.slice(0, chars)`, and `chars` counts UTF-16
 * units, so it cut emoji in half and left a lone high surrogate at the end. 50
 * of 200 cases then failed, every one of them on `r50k_base` and at the last
 * token, and none of them was a bug: a lone surrogate is not well-formed text,
 * it cannot come out of any document, and a tokenizer asked to encode one
 * produces replacement bytes because that is the only honest answer. The
 * generator was making inputs outside the domain the function is defined on,
 * which is the generator being wrong rather than the code.
 *
 * It is worth the paragraph because the failure looked exactly like a real one:
 * a replacement character on a page whose whole job is showing what happened to
 * your text. The two strings even printed identically, because the difference
 * was U+FFFD against an unpaired surrogate and a terminal draws neither.
 */
const textFor = (rnd: () => number, chars: number): string => {
  const out: string[] = []
  let units = 0
  while (units < chars) {
    const alphabet = ALPHABETS[NAMES[Math.floor(rnd() * NAMES.length)] as string] as string[]
    const run = 1 + Math.floor(rnd() * 24)
    for (let i = 0; i < run && units < chars; i++) {
      const c = alphabet[Math.floor(rnd() * alphabet.length)] as string
      out.push(c)
      units += c.length
    }
  }
  return out.join('')
}

const fails: string[] = []
const seen = { cases: 0, segments: 0, fractured: 0, chars: 0, longest: 0 }

const IDS = ENCODINGS.map((e) => e.id as EncodingId)
const ENCODERS = new Map<EncodingId, Encoder>()
for (const id of IDS) ENCODERS.set(id, await loadEncoder(id))

for (const id of IDS) {
  const enc = ENCODERS.get(id) as Encoder
  for (let seed = 0; seed < CASES; seed++) {
    if (ONLY !== null && seed !== ONLY) continue
    const rnd = prng(seed * 7919 + id.length * 104729)
    const text = textFor(rnd, 30 + Math.floor(rnd() * 600))
    const ids = enc.encode(text)
    const at = `${id} seed ${seed} (${text.length} chars, ${ids.length} tokens)`
    seen.cases++
    seen.chars += text.length

    const seg = segment(enc, ids)
    seen.segments += seg.total
    seen.fractured += seg.fractured

    /* minimal: no shorter prefix of a multi-token segment already forms whole characters. */
    for (const s of seg.drawn) {
      if (s.ids.length < 2 || s.incomplete) continue
      seen.longest = Math.max(seen.longest, s.ids.length)
      for (let take = 1; take < s.ids.length; take++) {
        const parts = s.ids.slice(0, take).map((t) => enc.tokenBytes(t))
        const bytes = new Uint8Array(parts.reduce((n, b) => n + b.length, 0))
        let off = 0
        for (const b of parts) {
          bytes.set(b, off)
          off += b.length
        }
        let whole = false
        try {
          strict.decode(bytes)
          whole = true
        } catch {
          whole = false
        }
        if (whole) {
          fails.push(
            `${at}: the segment at token ${s.start} takes ${s.ids.length} tokens and its first ${take} ` +
              `already form whole characters, ${JSON.stringify(strict.decode(bytes))}. ` +
              `A run that could be shorter makes the fracture count smaller and each fracture look worse than it is`,
          )
          break
        }
      }
    }

    /* whole: a lossy decoder's replacement character means the bytes were not whole. */
    for (const s of seg.drawn) {
      if (s.text === null || s.incomplete) continue
      if (s.text.includes('\ufffd') && !text.includes('\ufffd')) {
        fails.push(`${at}: the segment at token ${s.start} decoded to ${JSON.stringify(s.text)}, which has a replacement character the text does not`)
        break
      }
    }

    /* partition: the segments are the text and the ids, once. */
    const drawnText = seg.drawn.filter((s) => !s.incomplete).map(textOf).join('')
    const expectText = seg.drawn.some((s) => s.incomplete) ? null : text
    if (expectText !== null && drawnText !== text) {
      const k = [...drawnText].findIndex((c, i) => c !== text[i])
      fails.push(`${at}: the segments spell something else from character ${k}: ${JSON.stringify(drawnText.slice(Math.max(0, k - 3), k + 3))} against ${JSON.stringify(text.slice(Math.max(0, k - 3), k + 3))}`)
    }
    const covered = seg.drawn.reduce((n, s) => n + s.ids.length, 0)
    if (covered !== ids.length) fails.push(`${at}: the segments cover ${covered} of ${ids.length} tokens`)

    /* fractured: the headline count is the number of runs longer than one token. */
    const counted = seg.drawn.filter((s) => s.ids.length > 1 && !s.incomplete).length
    if (seg.fractured !== counted) {
      fails.push(`${at}: fractured is ${seg.fractured} and ${counted} segments take more than one token`)
    }
    if (seg.total !== seg.drawn.length) fails.push(`${at}: total is ${seg.total} and ${seg.drawn.length} segments came back`)

    /* determinism: the same ids, after the encoder has been asked something else. */
    const before = seg.drawn.map((s) => s.ids.join('.')).join('|')
    segment(enc, enc.encode(text.slice(0, Math.max(1, text.length >> 2))))
    const after = segment(enc, ids).drawn.map((s) => s.ids.join('.')).join('|')
    if (after !== before) {
      fails.push(`${at}: segmenting the same ids twice, with another call in between, gave two different answers`)
    }
  }
}

if (fails.length) {
  console.error(fails.map((f) => 'FAIL  ' + f).join('\n'))
  console.error(`\n${fails.length} of ${seen.cases} generated cases broke the segmentation's contract.`)
  process.exit(1)
}
console.log(
  `  ok      ${seen.cases} generated texts, ${seen.chars.toLocaleString('en-US')} characters, ${seen.segments.toLocaleString('en-US')} segments, ` +
    `${seen.fractured.toLocaleString('en-US')} of them fractured, longest run ${seen.longest} tokens: every run is the shortest that forms whole characters`,
)
console.log('minimal: the segments are the smallest runs, on text nobody chose')
