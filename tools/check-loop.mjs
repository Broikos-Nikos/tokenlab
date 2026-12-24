/**
 * The picture at the top is a comparison, not a wall of red and a freeze.
 *
 *   npm run check:loop            # or against any GIF: node tools/check-loop.mjs path.gif
 *
 * RC-F6, from the recruiter pass. Measured frame by frame on the recording that
 * shipped, motion per frame taken as the mean change between consecutive
 * frames:
 *
 *   4.91 s long, 59 frames
 *   the o200k state, the good news and the whole point, held 0.67 s of it
 *   the last 1.49 s, 30 percent of the loop, had no motion at all: a still
 *     photograph of the red wall
 *   the first frame, which is the one a streaming GIF paints first and the one
 *     a reader landing mid scroll sees, was a half drawn box with a red warning
 *     under it and "n/a" where the price goes
 *
 * "I get one or two loops. If both of them are mostly a blue wall and a frozen
 * frame, I have seen a mess, not a comparison, and the point of the project is
 * the comparison."
 *
 * ## What this reads
 *
 * The GIF itself, not the tool that made it: decoded, in JavaScript, by
 * `gif-pixels.mjs`. Nothing is installed to do it and nothing shells out, so
 * this passes in a clone that has never recorded anything and under
 * `preflight-runner.mjs`, which takes ffmpeg out of PATH on purpose.
 *
 * It used to read the encoded size of each frame instead and call a large frame
 * a redraw. That proxy cost a day. Two films of this page, this code and these
 * beats, twenty minutes apart: the first has its shatter at 83 percent of the
 * largest frame in the file and its loudest other frame at 59, and passed; the
 * second has 73 and 62, and was refused. Re-encoding the second film's own
 * frames, unchanged, passes. The verdict was coming off the encoder, because
 * dithering a lossy screencast rewrites pixels everywhere and a frame's size
 * measures the dither as much as the page.
 *
 * On the decoded pixels the two populations are not close. In that same film
 * the shatter changes the picture by 14.00 grey levels on average and the frame
 * that was read as a third redraw changes it by 0.52, moving no pixel by more
 * than 31 levels of 255. The smallest real transition is 5x the loudest frame
 * that is not one, against 1.19x on bytes, and that is before asking whether
 * anything visible moved at all.
 *
 * Nothing here is tuned to a film. Both freeze figures below come out of
 * RC-F6's own measurement.
 *
 * Six assertions:
 *
 *   exactly two transitions, so the loop goes there and back and is a
 *     comparison rather than a one way animation with an ending, and a third
 *     one is not quietly allowed either: a glimpse of the calm state inside the
 *     red wall is four transitions and reads as a flicker
 *   three beats, each long enough to read
 *   a total short enough that a reader who gives it ten seconds sees it twice
 *   the two calm beats together are a real share of the loop, which is the half
 *     the old recording gave 0.67 s to, and they are calm because the pixels say
 *     so rather than because of where they sit
 *   both ends of the loop are the calm state, measured, not taken from a record
 *     the recorder writes out of the same constant this file imports
 *   no held photograph: nothing visible stops for 2.5 s, the same line the
 *     beats are held to, measured around the cycle rather than along the file,
 *     because a film still at both ends holds one picture across the seam
 *   the recording opens and closes on the same state, so the cycle has no seam
 */

import { readFileSync, existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { FINAL_ENCODING } from './capture-state.mjs'
import { decodeGif, motionOf } from './gif-pixels.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const file = process.argv[2] ? resolve(process.argv[2]) : resolve(root, 'docs/shatter.gif')

let failed = 0
const fail = (what, detail) => {
  failed++
  console.error(`FAIL  ${what}`)
  if (detail) console.error(`      ${detail}`)
}

if (!existsSync(file)) {
  console.error(`FAIL  ${file} is missing, and the README leads with it`)
  process.exit(1)
}

/**
 * A transition is a frame that changes the picture by a quarter as much as the
 * largest change in the file, and the two clicks are the largest changes in a
 * loop like this.
 *
 * A quarter is a long way below either of them. Measured on both films: the two
 * transitions are 92 to 100 percent of the peak and the leading frame of one is
 * 18, while everything else is under 7 percent and almost all of it under 4.
 * The bar could sit anywhere between 8 and 90 percent without changing a
 * verdict on any film in this repository, which is what a threshold should look
 * like.
 */
const TRANSITION = 0.25

/**
 * Nothing visible moved: fewer than 30 pixels changed by 40 grey levels or
 * more, out of 290,400.
 *
 * A frame can touch a fifth of the picture and still be the encoder's dither.
 * In the film shipped on 2026-12-24 the quietest stretch moves 22 percent of
 * the pixels and almost none of them by more than 31 levels, where text
 * appearing or a digit changing moves thousands of pixels by 150 and more.
 *
 * The size alone is not enough, which is TL6-2. A stray pixel of the encoder's
 * lands well past 40 on its own: two frames of this film carry one pixel at 54,
 * seven frames of the September film carry one at 40 to 42, and the oldest
 * reach 73 on 25 pixels. Each of those ended a still run and hid up to 0.08 s of
 * held picture. So the count carries the rule and the size qualifies it. The
 * floor is a tenth of a thousandth of the frame: measured over every film in
 * this repository, no bar between 1 and several hundred pixels changes a
 * verdict, because a real change is four figures of pixels and noise is one.
 */
const INVISIBLE = 40
const INVISIBLE_PIXELS = 30

/**
 * The freeze: how long the picture may stop for, measured around the cycle.
 *
 * Two and a half seconds, which is this gate's own existing line for a held
 * state reading as a frozen picture, and it is deliberately not RC-F6's 1.49 s.
 *
 * That number was tried first, at 1.45 s, together with the complaint's other
 * figure of 30 percent. Both turned out to describe the film RC-F6 was about
 * rather than a defect, once the stretch is measured around the loop instead of
 * along the file. Measured on every film of this page: the calm state is static
 * and the loop meets itself inside it, so a correct film holds 2.08 s across the
 * seam with its numbers right, or 1.16 s if the loop is allowed to open on a
 * token row that is still arriving, which is what put a count of 38 on a page
 * reading 35 and is TL5-4. Two calm beats of 0.9 s each, which is this gate's
 * own floor, already meet as 1.8 s. So a line at 1.45 s is not a statement about
 * readers, it is a statement about one recording.
 *
 * What RC-F6 actually reported is held elsewhere, by rules that name it: the
 * loop ended frozen on the red wall, which the seam check and `calmShare` refuse
 * together, and the calm state got 0.67 s, which the beat floor refuses. A long
 * held calm state is the opposite of that complaint. It is the state this page
 * argues for, on screen, being read.
 */
const HELD_MS = 2500

/**
 * How long a beat may be, and how short.
 *
 * Named rather than written twice, because the alarm bound printed at the end of
 * a green run is `BEAT_MAX` minus the settle this film measures, and TL9-1 is
 * what happens when a number like that is prose: the refusal note claimed the
 * bound moves on its own if `BEATS` or `settle()` change, and nothing was
 * printing it, so it moved only if somebody re-typed it.
 */
const BEAT_MAX = 2500
const BEAT_MIN = 900

const { frames, width, height } = decodeGif(readFileSync(file))
if (frames.length < 8) {
  fail(`${frames.length} frames in ${file}, which is not a loop this gate can read`)
  process.exit(1)
}
/* Cyclic, because the reader sees the change from the last frame to the first
   once per cycle and a held picture can sit astride it. TL6-1. */
const motion = motionOf(frames, { cyclic: true, visible: INVISIBLE })
const total = motion.reduce((s, f) => s + f.delayMs, 0)

/*
 * The first frame is the whole picture arriving against nothing, so it is never
 * a transition and it is left out of everything below.
 */
const rest = motion.slice(1)
const peak = Math.max(...rest.map((f) => f.mean))

/**
 * The longest stretch in which nothing visible changes, measured around the
 * loop rather than along the file.
 *
 * TL6-1, and it is the stretch a reader actually sees: a film that is still for
 * a second at each end holds one picture for two seconds every cycle, and this
 * gate read that as 1.17 s until the auditor built one. The film shipped at
 * 20:05 keeps its 1.16 s either way, because the chips arriving in its first
 * frames break the run, which is why the fault never showed on a real film.
 */
const stopped = (f) => f.over < INVISIBLE_PIXELS
let longestStill = { ms: 0, at: 0 }
for (let start = 0; start < motion.length; start++) {
  if (!stopped(motion[start])) continue
  /* The picture a run holds is painted by the frame before it, and is on screen
     for that frame's delay as well. Counting from the first still frame reported
     2.08 s where the shipped film holds 2.16 s. TL7-4. */
  let ms = motion[(start - 1 + motion.length) % motion.length].delayMs
  for (let k = 0; k < motion.length; k++) {
    const f = motion[(start + k) % motion.length]
    if (!stopped(f)) break
    ms += f.delayMs
  }
  if (ms > longestStill.ms) longestStill = { ms, at: motion[start].at }
}
if (longestStill.ms >= total) longestStill = { ms: total, at: 0 }

const clusters = []
for (const f of rest) {
  if (f.mean < peak * TRANSITION) continue
  const last = clusters.at(-1)
  if (last && f.at - last.endsAt <= 300) {
    last.endsAt = f.at + f.delayMs
    last.mean = Math.max(last.mean, f.mean)
  } else {
    clusters.push({ at: f.at, endsAt: f.at + f.delayMs, mean: f.mean })
  }
}

const where = () => {
  console.error(
    `      it is ${(total / 1000).toFixed(2)}s long and its longest motionless stretch is ` +
      `${(longestStill.ms / 1000).toFixed(2)}s, from ${(longestStill.at / 1000).toFixed(2)}s`,
  )
  console.error(`\n${failed} things wrong with the picture at the top of the README.`)
}

if (clusters.length !== 2) {
  fail(
    `the loop has ${clusters.length} transition${clusters.length === 1 ? '' : 's'} and a comparison has two`,
    clusters.length < 2
      ? 'One transition is a one way animation: it shows the repair and stops, or the damage and stops.'
      : `at ${clusters.map((c) => `${(c.at / 1000).toFixed(2)}s`).join(', ')}. ` +
          'A third is a flicker: the state changes back and forth inside a beat that is supposed to be held.',
  )
  where()
  process.exit(1)
}

/**
 * Which state each beat is in, read off the pixels.
 *
 * TL7-1. Every rule below used to take the state on trust: the first and last
 * beats were called calm because of where they sat in the loop, and the seam
 * check compared `capture.json`'s `opensOn` with `FINAL_ENCODING`, which
 * `capture.mjs` writes from the same constant, so it was a comparison of a
 * constant with itself. The auditor rotated the shipped film's own frames into
 * one that opens on the red wall, heals, shatters and ends on the red wall. It
 * passed, reporting that 51 percent of it was "the state this page argues for",
 * and every frame of that 51 percent was red.
 *
 * So the warm pixels decide it, and nothing here is a threshold: the alarm beat
 * is whichever of the three carries the most, and the other two have to be the
 * ones that carry less. Measured on the film in the README, taken as the median
 * over each beat's own frames: 95 and 70 warm pixels in the two calm beats
 * against 1,806 in the red wall, a margin of nineteen times, and on the rotated
 * build the same three numbers come back in the order that refuses it.
 */
const median = (xs) => {
  const sorted = [...xs].sort((a, b) => a - b)
  return sorted[Math.floor(sorted.length / 2)]
}
const beats = [
  { name: 'the calm state it opens on', ms: clusters[0].at, from: 0, to: clusters[0].at },
  {
    name: 'the red wall in the middle',
    ms: clusters[1].at - clusters[0].at,
    from: clusters[0].at,
    to: clusters[1].at,
  },
  { name: 'the calm state it closes on', ms: total - clusters[1].at, from: clusters[1].at, to: total },
]
/* The frame list and the motion rows are the same list in the same order. */
for (let i = 0; i < beats.length; i++) {
  const b = beats[i]
  const warms = []
  for (let k = 0; k < motion.length; k++) {
    if (motion[k].at >= b.from && motion[k].at < b.to) warms.push(frames[k].warm)
  }
  b.warm = warms.length > 0 ? median(warms) : 0
}

const loudest = beats.reduce((a, b) => (b.warm > a.warm ? b : a))
if (loudest !== beats[1]) {
  fail(
    `the ${loudest === beats[0] ? 'first' : 'last'} beat is the red wall and the middle one is the calm state`,
    `Warm pixels by beat: ${beats.map((b) => b.warm).join(', ')}. A loop that holds the alarm at its ends ` +
      'shows a reader landing mid scroll the damage and nothing else, which is what RC-F6 was about.',
  )
}

/*
 * And the seam, for real this time. The two ends are the frames either side of
 * it, and they have to be in the same state as each other and in the calm one.
 */
const calmLevel = Math.min(beats[0].warm, beats[2].warm)
const midpoint = (calmLevel + beats[1].warm) / 2
const ends = [
  { name: 'opens', warm: frames[0].warm },
  { name: 'closes', warm: frames[frames.length - 1].warm },
]
for (const end of ends) {
  if (end.warm > midpoint) {
    fail(
      `the loop ${end.name} on the red wall`,
      `${end.warm} warm pixels in that frame, against ${beats.map((b) => b.warm).join(', ')} across the three beats. ` +
        'The old recording ended frozen on the damage, and the first frame a streaming GIF paints is the one a reader lands on.',
    )
  }
}

for (const b of beats) {
  if (b.ms < BEAT_MIN) {
    fail(
      `${b.name} lasts ${(b.ms / 1000).toFixed(2)}s`,
      'Under nine tenths of a second a state is a flicker. The recruiter pass measured the old one at 0.67s and could not tell you what it had seen.',
    )
  }
  if (b.ms > BEAT_MAX) {
    fail(
      `${b.name} lasts ${(b.ms / 1000).toFixed(2)}s`,
      'Past two and a half seconds a held state reads as a frozen picture, which is what 30 percent of the old loop was.',
    )
  }
}

/*
 * And the freeze, which is what the finding was called: 30 percent of the old
 * loop was a still photograph of the red wall, at the end, where a reader who
 * gives the picture one cycle sees it last and longest.
 */
if (longestStill.ms >= HELD_MS) {
  fail(
    `nothing moves for ${(longestStill.ms / 1000).toFixed(2)}s, from ${(longestStill.at / 1000).toFixed(2)}s` +
      (longestStill.at + longestStill.ms > total ? ', across the seam into the next cycle' : ''),
    `A loop that stops for ${(HELD_MS / 1000).toFixed(2)}s reads as a page that has stopped working, which is this gate's own line for a held state and the one the beats are held to.`,
  )
}

if (total < 3000 || total > 5500) {
  fail(
    `the loop is ${(total / 1000).toFixed(2)}s long`,
    'A recruiter gives the picture ten seconds. Under three it cannot hold three beats; over five and a half they see it once.',
  )
}

const calmShare = (beats[0].ms + beats[2].ms) / total
if (calmShare < 0.4) {
  fail(
    `the two calm beats are ${(100 * calmShare).toFixed(0)} percent of the loop`,
    'The old recording gave the state this project is arguing for 14 percent and the damage the rest.',
  )
}

/*
 * The record still has to exist and still has to name the state the film ends
 * on, because `check:capture` compares that record with the live page. What it
 * can no longer do is stand in for the seam: `capture.mjs` writes `opensOn` from
 * `FINAL_ENCODING` and this file imported the same constant, so the two were
 * never going to disagree. TL7-1. The seam is measured above, in pixels.
 */
const record = resolve(root, 'docs/capture.json')
if (!existsSync(record)) {
  fail('docs/capture.json is missing, so nothing records what the page looked like while this was filmed')
} else {
  const was = JSON.parse(readFileSync(record, 'utf8'))
  if (was.opensOn !== FINAL_ENCODING) {
    fail(
      `docs/capture.json says the loop opens on ${JSON.stringify(was.opensOn)} and this project ends its films on ${FINAL_ENCODING}`,
      'The record and the tool that writes it have come apart, which means one of them has been edited by hand.',
    )
  }
}

if (failed > 0) {
  where()
  process.exit(1)
}

const quietest = Math.max(...rest.filter((f) => f.mean < peak * TRANSITION).map((f) => f.mean))
console.log(
  `  ok      ${frames.length} frames of ${width}x${height}, ${(total / 1000).toFixed(2)}s: ${beats
    .map((b) => `${(b.ms / 1000).toFixed(2)}s`)
    .join(' then ')}, and ${(100 * calmShare).toFixed(0)} percent of it is the state this page argues for`,
)
console.log(
  `  ok      two transitions at ${clusters.map((c) => `${(c.at / 1000).toFixed(2)}s`).join(' and ')}, ` +
    `${(Math.min(...clusters.map((c) => c.mean)) / quietest).toFixed(1)}x the loudest frame that is not one, ` +
    `and the longest held picture is ${(longestStill.ms / 1000).toFixed(2)}s`,
)
console.log(
  `  ok      the red wall is the middle beat, ${beats[1].warm} warm pixels against ${beats[0].warm} and ${beats[2].warm}, ` +
    'and both ends of the loop are the calm state',
)
/**
 * How much of the red wall is a frozen picture, and how much it could be.
 *
 * The alarm has no shorter held line than the calm state, and the reason is this
 * pair of numbers rather than a judgement: the red wall cannot outlast
 * `BEAT_MAX`, and the page is not still for the first part of it, so the most a
 * legal red wall can be frozen for is `BEAT_MAX` minus however long it takes the
 * chips to land and the counter to stop. RC-F6, which is the complaint a shorter
 * line would be for, measured 1.49 s.
 *
 * Printed on a green run because the refusal is written down in
 * `docs/AUDITS.md`, and a refusal that rests on a measurement has to be able to
 * stop resting on it. If a longer hold or a quicker settle widens the band, this
 * line says so on the next run, which is TL9-1.
 */
const afterShatter = motion.filter((f) => f.at >= clusters[0].at && f.at < clusters[1].at)
const lastMoving = [...afterShatter].reverse().find((f) => f.over >= INVISIBLE_PIXELS)
const settleMs = lastMoving ? lastMoving.at + lastMoving.delayMs - clusters[0].at : 0
const frozenRed = beats[1].ms - settleMs
console.log(
  `  ok      the red wall settles for ${(settleMs / 1000).toFixed(2)}s and is frozen for ` +
    `${(frozenRed / 1000).toFixed(2)}s, where a beat of ${(BEAT_MAX / 1000).toFixed(2)}s leaves room for ` +
    `${((BEAT_MAX - settleMs) / 1000).toFixed(2)}s of it`,
)
console.log('loop: the picture is a comparison, both states hold long enough to read, and the cycle has no seam')
