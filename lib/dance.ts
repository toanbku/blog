// The dance video: two kittens standing on their back legs, bobbing to the beat.
// Each kitten is drawn from shapes (signed distance fields), then rasterised into
// braille characters, 2×4 dots per cell. Frames are plain data ([text, colour] runs
// per row) so the browser and `curl` share them.

export type Run = [string, string]
export type Frame = Run[][]

export const FPS = 15
export const COLS = 72
export const ROWS = 26
const LOOP = 16 // seconds
export const FRAMES = LOOP * FPS

const PH = ROWS * 4
const GROUND = PH - 5 // where the feet touch, in dots from the top

const PINK = '#f2a0b2'
const WHITE = '#ffffff'
const SHADOW = '#2b2926'
const ACCENT = '#f2c94c'

/* ---------------------------------------------------------------- math */

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const smoothstep = (t: number) => {
  t = clamp(t, 0, 1)
  return t * t * (3 - 2 * t)
}

function ellipse(x: number, y: number, cx: number, cy: number, rx: number, ry: number) {
  return (Math.hypot((x - cx) / rx, (y - cy) / ry) - 1) * Math.min(rx, ry)
}

function capsule(x: number, y: number, ax: number, ay: number, bx: number, by: number, r: number) {
  const px = x - ax
  const py = y - ay
  const ex = bx - ax
  const ey = by - ay
  const h = clamp((px * ex + py * ey) / (ex * ex + ey * ey), 0, 1)
  return Math.hypot(px - ex * h, py - ey * h) - r
}

function triangle(x: number, y: number, t: number[]) {
  const [ax, ay, bx, by, cx, cy] = t
  const edges = [
    [ax, ay, bx - ax, by - ay],
    [bx, by, cx - bx, cy - by],
    [cx, cy, ax - cx, ay - cy]
  ]
  const s = Math.sign((bx - ax) * (ay - cy) - (by - ay) * (ax - cx))
  let dist = Infinity
  let side = Infinity
  for (const [ox, oy, ex, ey] of edges) {
    const vx = x - ox
    const vy = y - oy
    const h = clamp((vx * ex + vy * ey) / (ex * ex + ey * ey), 0, 1)
    dist = Math.min(dist, (vx - ex * h) ** 2 + (vy - ey * h) ** 2)
    side = Math.min(side, s * (vx * ey - vy * ex))
  }
  return -Math.sqrt(dist) * Math.sign(side)
}

function smin(a: number, b: number, k: number) {
  const h = clamp(0.5 + (0.5 * (b - a)) / k, 0, 1)
  return mix(b, a, h) - k * h * (1 - h)
}

function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return s - Math.floor(s)
}

function noise(x: number, y: number) {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const ux = smoothstep(x - ix)
  const uy = smoothstep(y - iy)
  return mix(
    mix(hash(ix, iy), hash(ix + 1, iy), ux),
    mix(hash(ix, iy + 1), hash(ix + 1, iy + 1), ux),
    uy
  )
}

function ramp(from: string, to: string, steps: number) {
  const a = from.match(/\w\w/g)!.map((h) => parseInt(h, 16))
  const b = to.match(/\w\w/g)!.map((h) => parseInt(h, 16))
  return Array.from(
    { length: steps },
    (_, i) =>
      '#' +
      a
        .map((v, k) =>
          Math.round(mix(v, b[k], i / (steps - 1)))
            .toString(16)
            .padStart(2, '0')
        )
        .join('')
  )
}

/* ---------------------------------------------------------------- choreography */

type Pose = {
  x: number // sway, in dots
  y: number // jump height
  sq: number // squash on the beat, 0..1
  lean: number // whole body, radians
  tilt: number // head only
  armL: number // 0 hangs down, π points up, negative folds in front of the chest
  armR: number
  legL: number // foot lift
  legR: number
  tail: number
  ear: number
  blink: number
}

const KEYS: (keyof Pose)[] = [
  'x',
  'y',
  'sq',
  'lean',
  'tilt',
  'armL',
  'armR',
  'legL',
  'legR',
  'tail',
  'ear',
  'blink'
]

const TAU = Math.PI * 2

// four 4-second sections, two beats a second
const SECTIONS: ((b: number) => Omit<Pose, 'blink' | 'tail'>)[] = [
  // paws up in front of the chin, bob on every beat (the sticker move)
  (b) => ({
    x: 0,
    y: 1.5 * (0.5 - 0.5 * Math.cos(TAU * b)),
    sq: 0.5 + 0.5 * Math.cos(TAU * b),
    lean: 0,
    tilt: 0.14 * Math.sin(Math.PI * b),
    armL: -2.3 + 0.25 * Math.sin(TAU * b),
    armR: -2.3 + 0.25 * Math.sin(TAU * b),
    legL: 0,
    legR: 0,
    ear: 1.2 * Math.sin(Math.PI * b)
  }),
  // sway side to side, the arm on the high side waves out
  (b) => {
    const s = Math.sin((Math.PI * b) / 2)
    return {
      x: 5 * s,
      y: 0,
      sq: 0.5 + 0.5 * Math.cos(TAU * b),
      lean: 0.16 * s,
      tilt: -0.12 * s,
      armL: mix(0.5, 2.5, 0.5 - 0.5 * s),
      armR: mix(0.5, 2.5, 0.5 + 0.5 * s),
      legL: 0,
      legR: 0,
      ear: 0
    }
  },
  // raise the roof: one paw up per beat, stepping
  (b) => {
    const s = Math.sin(Math.PI * b)
    return {
      x: 0,
      y: 0,
      sq: 0.5 + 0.5 * Math.cos(TAU * b),
      lean: 0.05 * s,
      tilt: 0.12 * s,
      armL: mix(0.4, 2.9, 0.5 + 0.5 * s),
      armR: mix(0.4, 2.9, 0.5 - 0.5 * s),
      legL: 4 * Math.max(0, -s),
      legR: 4 * Math.max(0, s),
      ear: s
    }
  },
  // hop every two beats, both paws up
  (b) => {
    const p = (b / 2) % 1
    const air = Math.sin(Math.PI * p)
    return {
      x: 0,
      y: 11 * air,
      sq: Math.max(0, 1 - air * 4),
      lean: 0,
      tilt: 0,
      armL: mix(1.9, 2.8, air),
      armR: mix(1.9, 2.8, air),
      legL: 3 * air,
      legR: 3 * air,
      ear: -1.5 * air
    }
  }
]

const SECTION = LOOP / SECTIONS.length
const BLEND = 0.35

function poseAt(t: number): Pose {
  t = ((t % LOOP) + LOOP) % LOOP
  const b = t * 2
  const s = Math.floor(t / SECTION)
  const now = SECTIONS[s](b)
  const next = SECTIONS[(s + 1) % SECTIONS.length](b)
  const k = smoothstep((t - (s + 1) * SECTION + BLEND) / BLEND)
  const pose = {} as Pose
  for (const key of KEYS) {
    if (key === 'blink' || key === 'tail') continue
    pose[key] = mix(now[key], next[key], k)
  }
  pose.tail = 0.45 * Math.sin(Math.PI * b * 0.5)
  pose.blink = t % 4 > 2.6 && t % 4 < 2.8 ? 1 : 0
  return pose
}

function mirror(p: Pose): Pose {
  return {
    ...p,
    x: -p.x,
    lean: -p.lean,
    tilt: -p.tilt,
    armL: p.armR,
    armR: p.armL,
    legL: p.legR,
    legR: p.legL,
    tail: -p.tail
  }
}

/* ---------------------------------------------------------------- the kitten */

const EAR_L = [-18.5, 51, -5.5, 60.5, -15.5, 70]
const EAR_IN = [-16, 54, -8.5, 59.5, -14.5, 66]

type Cat = {
  cx: number
  scale: number
  pose: Pose
  fur: string[]
  flip: boolean
  earShape: number[]
  earInner: number[]
}

const ears = (p: Pose) => ({
  earShape: EAR_L.map((v, i) => (i === 4 ? v + p.ear : v)),
  earInner: EAR_IN.map((v, i) => (i === 4 ? v + p.ear : v)).map((v, i) => (i % 2 ? v : -v))
})

// what one dot shows: nothing, fur (with a shade 0..1), pink, a white glint, or a hole
// (dark, but still part of the cat so nothing behind shows through)
type Dot = { kind: 'fur'; shade: number } | { kind: 'pink' | 'white' | 'hole' } | null

function sample(cat: Cat, px: number, py: number): Dot {
  const p = cat.pose
  let x = (px - cat.cx - p.x) / cat.scale
  let y = (GROUND - py) / cat.scale - p.y
  if (x < -45 || x > 45 || y < -3 || y > 82) return null

  // lean around the feet, then squash
  const c = Math.cos(p.lean)
  const s = Math.sin(p.lean)
  ;[x, y] = [x * c + y * s, -x * s + y * c]
  const k = 0.1 * p.sq
  x /= 1 + k * 0.7
  y /= 1 - k

  // head space: tilt around the neck
  const ct = Math.cos(p.tilt)
  const st = Math.sin(p.tilt)
  const hx = x * ct + (y - 35) * st
  const hy = -x * st + (y - 35) * ct + 35
  const ax = Math.abs(hx)

  const head = ellipse(hx, hy, 0, 49, 19, 14.5)
  const ear = cat.earShape
  const ears = Math.min(triangle(hx, hy, ear) - 1.2, triangle(-hx, hy, ear) - 1.2)
  const body = ellipse(x, y, 0, 20, 12.5, 15.5)
  const legs = Math.min(
    capsule(x, y, -6, 10, -7, 3 + p.legL, 5),
    capsule(x, y, 6, 10, 7, 3 + p.legR, 5),
    ellipse(x, y, -8, 2.6 + p.legL, 6, 3.3),
    ellipse(x, y, 8, 2.6 + p.legR, 6, 3.3)
  )
  let tail = Infinity
  {
    const tsx = cat.flip ? -x : x
    let tx = 9
    let ty = 9
    let a = 0.9 + p.tail
    for (let i = 0; i < 4; i++) {
      const nx = tx + 7 * Math.sin(a)
      const ny = ty + 7 * Math.cos(a)
      tail = Math.min(tail, capsule(tsx, y, tx, ty, nx, ny, 3.2 - i * 0.4))
      tx = nx
      ty = ny
      a -= 0.45
    }
  }

  let d = smin(smin(body, head, 4), ears, 2)
  d = smin(d, legs, 2)
  d = smin(d, tail, 1.5)
  d += (noise(x * 0.7, y * 0.7) - 0.5) * 1.6 // fluff

  let arm = Infinity
  for (const [side, a] of [
    [-1, p.armL],
    [1, p.armR]
  ]) {
    const sx = side * 9.5
    const sy = 30
    const ex = sx + 11 * side * Math.sin(a)
    const ey = sy - 11 * Math.cos(a)
    arm = Math.min(arm, capsule(x, y, sx, sy, ex, ey, 4), ellipse(x, y, ex, ey, 4.8, 4.8))
  }

  if (arm < 0) {
    if (arm > -1 && d < 0) return { kind: 'hole' } // outline the arm over the body
    return { kind: 'fur', shade: clamp(-arm / 4, 0, 1) }
  }
  if (d >= 0) return null

  // face
  if (head < 0) {
    const eye = ellipse(ax, hy, 7.5, 48.5, 3.3, 4 * (1 - 0.85 * p.blink))
    if (eye < 0) {
      if (!p.blink && Math.hypot(ax - 6.3, hy - 50) < 1.4) return { kind: 'white' }
      return { kind: 'hole' }
    }
    if (ellipse(hx, hy, 0, 44.8, 1.9, 1.3) < 0) return { kind: 'pink' }
    if (hy < 43.6 && Math.abs(Math.hypot(ax - 1.8, hy - 43.6) - 1.8) < 0.6) return { kind: 'hole' }
    if (ellipse(ax, hy, 12.5, 44.5, 3, 1.7) < 0) return { kind: 'pink' }
  }
  if (triangle(ax, hy, cat.earInner) < 0 && Math.abs(hx) > 4) return { kind: 'pink' }

  return { kind: 'fur', shade: clamp(-d / 5, 0, 1) }
}

/* ---------------------------------------------------------------- frames */

const GREY = ramp('8f877c', 'f6f1e7', 4)
const CREAM = ramp('9f8460', 'f3dcb8', 4)
const BITS = [
  [0x01, 0x08],
  [0x02, 0x10],
  [0x04, 0x20],
  [0x40, 0x80]
]

function render(f: number): Frame {
  const t = f / FPS
  const a = poseAt(t)
  const b = mirror(poseAt(t - 0.12))
  const front: Cat = { cx: 44, scale: 1.18, pose: a, fur: GREY, flip: false, ...ears(a) }
  const back: Cat = { cx: 106, scale: 1.06, pose: b, fur: CREAM, flip: true, ...ears(b) }
  const cats = [front, back]

  const grid: [string, string][][] = []
  for (let row = 0; row < ROWS; row++) {
    const line: [string, string][] = []
    for (let col = 0; col < COLS; col++) {
      let bits = 0
      let fur = 0
      let pink = 0
      let white = 0
      let shadow = 0
      let shade = 0
      let palette = GREY
      for (let dy = 0; dy < 4; dy++) {
        for (let dx = 0; dx < 2; dx++) {
          const px = col * 2 + dx + 0.5
          const py = row * 4 + dy + 0.5
          let dot: Dot = null
          for (const cat of cats) {
            dot = sample(cat, px, py)
            if (dot) {
              if (dot.kind === 'fur') palette = cat.fur
              break
            }
          }
          if (!dot) {
            // soft shadow under each cat, shrinking as it jumps
            for (const cat of cats) {
              const rx = 15 * cat.scale * (1 - cat.pose.y / 24)
              if (ellipse(px, py, cat.cx + cat.pose.x, GROUND + 2.5, rx, 1.8) < 0) {
                bits |= BITS[dy][dx]
                shadow++
                break
              }
            }
            continue
          }
          if (dot.kind === 'hole') continue
          bits |= BITS[dy][dx]
          if (dot.kind === 'fur') {
            fur++
            shade += dot.shade
          } else if (dot.kind === 'pink') pink++
          else white++
        }
      }
      if (!bits) {
        line.push([' ', ''])
        continue
      }
      const colour = white
        ? WHITE
        : pink > fur
          ? PINK
          : fur
            ? palette[Math.min(3, Math.floor((shade / fur) * 4))]
            : shadow
              ? SHADOW
              : PINK
      line.push([String.fromCharCode(0x2800 + bits), colour])
    }
    grid.push(line)
  }

  const put = (x: number, y: number, ch: string, c: string) => {
    if (y >= 0 && y < ROWS && x >= 0 && x < COLS && grid[y][x][0] === ' ') grid[y][x] = [ch, c]
  }

  // floating notes
  for (let k = 0; k < 4; k++) {
    const x = Math.floor(k * 19 + 6 + 3 * Math.sin(t * 1.3 + k))
    const y = Math.floor((k * 2 + t * 1.5) % 4)
    put(x, y, k % 2 ? '♪' : '♫', ACCENT)
  }
  // hearts float up during the hops
  if (t >= SECTION * 3) {
    const h = t - SECTION * 3
    for (let k = 0; k < 3; k++) {
      const age = (h - k * 1.1) % 3.3
      if (age < 0 || h < k * 1.1) continue
      put(Math.floor(COLS / 2 - 2 + k * 2 + Math.sin(age * 3)), Math.floor(9 - age * 3), '♥', PINK)
    }
  }

  return grid.map((line) => {
    const runs: Run[] = []
    for (const [ch, c] of line) {
      const last = runs[runs.length - 1]
      if (last && last[1] === c) last[0] += ch
      else runs.push([ch, c])
    }
    return runs
  })
}

const cache = new Map<number, Frame>()

export function danceFrame(i: number): Frame {
  i = ((i % FRAMES) + FRAMES) % FRAMES
  let frame = cache.get(i)
  if (!frame) {
    frame = render(i)
    cache.set(i, frame)
  }
  return frame
}
