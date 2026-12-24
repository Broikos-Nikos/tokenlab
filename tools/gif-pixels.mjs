/**
 * Decode a GIF to frames of grey, in JavaScript, with nothing installed.
 *
 *   import { decodeGif, motionOf } from './gif-pixels.mjs'
 *
 * `check:loop` used to read frame sizes out of the file and treat a large
 * frame as a redraw. The auditor measured the decoded pixels on 2026-12-24 and
 * that proxy does not survive it: in the film shipped that evening, frame 6 is
 * 62 percent of the largest frame in the file and changes the picture by 0.52
 * grey levels on average, where the shatter changes it by 14.0. Dithering a
 * lossy screencast rewrites pixels everywhere, so bytes measure the encoder as
 * much as the page, and the two populations overlap inside that measure: the
 * smallest real transition was 1.19x the loudest frame that is not one.
 *
 * On the pixels the same two populations are 5x apart, which is why this file
 * exists. It is also the measure RC-F6 was written from: motion per frame as
 * the mean change between consecutive frames.
 *
 * ffmpeg would do this in one line and is not available to a gate. The runner
 * does not have it, `preflight-runner.mjs` deliberately takes it out of PATH,
 * and `npm run check` has to pass in a clone that has never recorded anything.
 * So the decoder is here: LZW, the frame rects, transparency and the three
 * disposal methods, which is all a GIF written by ffmpeg uses.
 */

/**
 * Walk the blocks and decode every frame onto its own canvas.
 *
 * Returns the logical screen size, and a frame per image descriptor with its
 * delay in milliseconds and the composited picture as one byte of grey per
 * pixel. Grey rather than RGB because every measure here is "how much of the
 * picture changed", and this page is a dark surface with warm text on it: the
 * luma carries the change and three channels would only triple the memory.
 */
export function decodeGif(buf, { classify = warmOrCool } = {}) {
  if (buf.length < 13 || buf.toString('latin1', 0, 3) !== 'GIF') {
    throw new Error('not a GIF: the first three bytes are not the signature')
  }
  const width = buf.readUInt16LE(6)
  const height = buf.readUInt16LE(8)
  const flags = buf[10]
  let at = 13
  let global = null
  if (flags & 0x80) {
    const size = 1 << ((flags & 7) + 1)
    global = buf.subarray(at, at + 3 * size)
    at += 3 * size
  }
  const background = buf[11]

  /* One canvas, drawn on in place, because a GIF frame is a patch over the one
     before it. Each frame is copied out after it is composed.
     `classes` is the same canvas in warm, cool or neither, kept alongside so a
     frame's colour majority costs nothing: the counts are updated as pixels are
     written rather than by walking the picture again. */
  const canvas = new Uint8Array(width * height)
  const classes = new Int8Array(width * height)
  const counts = { warm: 0, cool: 0 }
  const paint = (at, r, g, b) => {
    canvas[at] = grey(r, g, b)
    const was = classes[at]
    const now = classify(r, g, b)
    if (was === now) return
    if (was === 1) counts.warm--
    else if (was === -1) counts.cool--
    if (now === 1) counts.warm++
    else if (now === -1) counts.cool++
    classes[at] = now
  }
  if (global && background * 3 + 2 < global.length) {
    const bg = background * 3
    for (let at = 0; at < canvas.length; at++) paint(at, global[bg], global[bg + 1], global[bg + 2])
  }

  const frames = []
  let delay = 0
  let transparent = -1
  let disposal = 0

  while (at < buf.length) {
    const block = buf[at]
    if (block === 0x3b) break
    if (block === 0x21) {
      const label = buf[at + 1]
      at += 2
      if (label === 0xf9) {
        /* Graphic control: the delay, the transparent index and what to do with
           this frame once it has been shown. */
        const size = buf[at]
        const packed = buf[at + 1]
        disposal = (packed >> 2) & 7
        transparent = packed & 1 ? buf[at + 4] : -1
        delay = buf.readUInt16LE(at + 2) * 10
        at += size + 1
      }
      while (buf[at] !== 0) at += buf[at] + 1
      at++
      continue
    }
    if (block !== 0x2c) {
      at++
      continue
    }

    const left = buf.readUInt16LE(at + 1)
    const top = buf.readUInt16LE(at + 3)
    const w = buf.readUInt16LE(at + 5)
    const h = buf.readUInt16LE(at + 7)
    const packed = buf[at + 9]
    at += 10
    let palette = global
    if (packed & 0x80) {
      const size = 1 << ((packed & 7) + 1)
      palette = buf.subarray(at, at + 3 * size)
      at += 3 * size
    }
    const interlaced = (packed & 0x40) !== 0
    const minCode = buf[at]
    at++

    /* The data sub-blocks, joined before decoding: a code can straddle the
       boundary between two of them. */
    const parts = []
    while (buf[at] !== 0) {
      const n = buf[at]
      parts.push(buf.subarray(at + 1, at + 1 + n))
      at += n + 1
    }
    at++
    const indices = inflateLzw(Buffer.concat(parts), minCode, w * h)

    const before = disposal === 3 ? { canvas: canvas.slice(), classes: classes.slice(), counts: { ...counts } } : null
    const rows = interlaced ? deinterlace(h) : null
    for (let y = 0; y < h; y++) {
      const dy = top + (rows ? rows[y] : y)
      if (dy >= height) continue
      for (let x = 0; x < w; x++) {
        const dx = left + x
        if (dx >= width) continue
        const index = indices[y * w + x]
        const to = dy * width + dx
        if (index === transparent) continue
        paint(to, palette[index * 3], palette[index * 3 + 1], palette[index * 3 + 2])
      }
    }

    frames.push({
      delayMs: delay,
      grey: canvas.slice(),
      warm: counts.warm,
      cool: counts.cool,
      left,
      top,
      w,
      h,
      disposal,
    })

    if (disposal === 2) {
      const bg = background * 3
      const r = global ? global[bg] : 0
      const g = global ? global[bg + 1] : 0
      const b = global ? global[bg + 2] : 0
      for (let y = top; y < Math.min(top + h, height); y++) {
        for (let x = left; x < Math.min(left + w, width); x++) paint(y * width + x, r, g, b)
      }
    } else if (disposal === 3 && before) {
      canvas.set(before.canvas)
      classes.set(before.classes)
      counts.warm = before.counts.warm
      counts.cool = before.counts.cool
    }
  }

  return { width, height, frames }
}

/**
 * Motion per frame: how much changed since the frame before it.
 *
 *   mean   the mean absolute change in grey levels over the whole picture
 *   max    the largest change any single pixel took
 *   over   how many pixels changed by `visible` levels or more
 *   moved  the share of pixels that changed at all
 *
 * The mean is the number RC-F6 was measured with and the one the transition
 * bar is set against. The other two answer a different question: whether a
 * reader would see anything. Dithering a lossy screencast rewrites a fifth of
 * the picture by a level or two, and a stray pixel of the encoder's can land 54
 * levels out on its own, so "nothing moved" needs both a size and a count.
 *
 * `cyclic` measures the first frame against the last one instead of against
 * nothing. A GIF loops, so the reader sees that change once per cycle, and it
 * is the one a held picture hides behind: a film can be still for a second at
 * each end and read as still for two across the seam. TL6-1.
 */
export function motionOf(frames, { cyclic = false, visible = 40 } = {}) {
  const out = []
  let at = 0
  for (let i = 0; i < frames.length; i++) {
    const f = frames[i]
    const previous = i === 0 ? (cyclic ? frames[frames.length - 1] : null) : frames[i - 1]
    if (!previous) {
      out.push({ at, delayMs: f.delayMs, mean: 0, max: 0, over: 0, moved: 0 })
      at += f.delayMs
      continue
    }
    const a = previous.grey
    const b = f.grey
    let sum = 0
    let max = 0
    let over = 0
    let moved = 0
    for (let p = 0; p < b.length; p++) {
      const d = Math.abs(b[p] - a[p])
      if (d === 0) continue
      sum += d
      moved++
      if (d >= visible) over++
      if (d > max) max = d
    }
    out.push({
      at,
      delayMs: f.delayMs,
      mean: sum / b.length,
      max,
      over,
      moved: moved / b.length,
    })
    at += f.delayMs
  }
  return out
}

const grey = (r, g, b) => Math.round(0.299 * r + 0.587 * g + 0.114 * b)

/**
 * Warm, cool, or neither: which half of this page's two states a pixel belongs
 * to.
 *
 * The page has exactly two palettes and they are not subtle. The alarm is
 * `--alarm` at #ff6a00 and everything it touches runs warm; the calm state is
 * built on hue 155, which is green. Most of the picture is neither: the surface
 * is #080604 and the text is white, and both stay out of the count.
 *
 * Measured on the frames of the film in the README: a held calm frame carries
 * about 1,950 cool pixels against 60 warm, and a held alarm frame about 1,500
 * warm against 40 cool. That is a margin of twenty to forty times, and nothing
 * here reads a threshold: a frame is whichever count is larger. TL7-1, which is
 * what this exists for, needed a rule with no number in it, because the gate had
 * been calling a beat calm by where it sat in the loop rather than by what was
 * on screen.
 *
 * 40 levels of separation and a floor of 70 keep the dark surface and the
 * antialiasing of white text out of both counts.
 */
export function warmOrCool(r, g, b) {
  if (r - g >= 40 && r >= 70) return 1
  if (g - r >= 40 && g >= 70) return -1
  return 0
}

/** Interlaced GIFs walk the rows in four passes. ffmpeg writes none, but a GIF
    handed to this gate by hand might be one. */
function deinterlace(h) {
  const rows = new Array(h)
  let i = 0
  for (const [start, step] of [
    [0, 8],
    [4, 8],
    [2, 4],
    [1, 2],
  ]) {
    for (let y = start; y < h; y += step) rows[i++] = y
  }
  return rows
}

/**
 * LZW, the variable width kind a GIF carries.
 *
 * Codes grow from `minCode + 1` bits up to 12, the clear code resets the table
 * and the end code stops. The dictionary is kept as a prefix and a byte per
 * code rather than as arrays, so a long run does not allocate a new array for
 * every entry it extends.
 */
function inflateLzw(data, minCode, pixels) {
  const clear = 1 << minCode
  const end = clear + 1
  const out = new Uint8Array(pixels)
  const prefix = new Int32Array(4096)
  const suffix = new Uint8Array(4096)
  const first = new Uint8Array(4096)
  const stack = new Uint8Array(4096)

  let bits = minCode + 1
  let next = end + 1
  let mask = (1 << bits) - 1
  let previous = -1
  let written = 0
  let bit = 0

  for (let i = 0; i <= end; i++) {
    prefix[i] = -1
    suffix[i] = i
    first[i] = i
  }

  const read = () => {
    const byte = bit >> 3
    if (byte + 2 >= data.length + 2) return end
    const chunk = data[byte] | (data[byte + 1] << 8) | (data[byte + 2] << 16)
    const code = (chunk >> (bit & 7)) & mask
    bit += bits
    return code
  }

  while (written < pixels) {
    if ((bit >> 3) >= data.length) break
    let code = read()
    if (code === clear) {
      bits = minCode + 1
      mask = (1 << bits) - 1
      next = end + 1
      previous = -1
      continue
    }
    if (code === end) break

    let top = 0
    let current = code
    if (code >= next) {
      if (previous === -1) break
      stack[top++] = first[previous]
      current = previous
    }
    while (current > end) {
      stack[top++] = suffix[current]
      current = prefix[current]
    }
    stack[top++] = suffix[current]
    while (top > 0 && written < pixels) out[written++] = stack[--top]

    if (previous !== -1 && next < 4096) {
      prefix[next] = previous
      suffix[next] = first[code >= next ? previous : code]
      first[next] = first[previous]
      next++
      if ((next & mask) === 0 && bits < 12) {
        bits++
        mask = (1 << bits) - 1
      }
    }
    previous = code
  }

  return out
}
