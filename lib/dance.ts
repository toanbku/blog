import { DANCER } from './dancer'

// The dance video: the ASCII avatar bobs, sways, spins, jumps and ends on a kamehameha.
// Frames are plain data ([text, colour] runs per row) so the browser and `curl` share them.

export type Run = [string, string]
export type Frame = Run[][]

export const FPS = 10

const ACCENT = '#f2c94c'
const CORE = '#fff6d8'
const DIM = '#3d3a35'
const EQ = '▁▂▃▄▅▆▇█'

type Cell = { ch: string; c: string }
type Pose = {
  dx?: number
  dy?: number
  shear?: number
  mirror?: boolean
  squash?: number
  text?: string
  beam?: number // 0..1, how far the beam has travelled
}

// source sprite as a grid of cells
const SPRITE: Cell[][] = DANCER.map((row) =>
  row.flatMap(([t, c]) => [...t].map((ch) => ({ ch, c })))
)
const H = SPRITE.length
const W = Math.max(...SPRITE.map((r) => r.length))
const PAD = 13
export const COLS = W + PAD * 2
const TOP = 3
const FLOOR = TOP + H
export const ROWS = FLOOR + 2
const HANDS = Math.round(H * 0.66)

function choreography(): Pose[] {
  const seq: Pose[] = []
  const beat = (...poses: Pose[]) => poses.forEach((p) => seq.push(p))
  const bob: Pose[] = [{}, {}, { squash: 2 }, { squash: 2 }]

  for (let i = 0; i < 4; i++) beat(...bob)
  for (const s of [-1, 0, 1, 0, -1, 0, 1, 0]) {
    beat({ shear: s * 1.6, dx: s }, { shear: s * 1.6, dx: s }, { squash: 1 }, { squash: 1 })
  }
  for (let i = 0; i < 4; i++) {
    const mirror = i % 2 === 1
    beat({ mirror }, { mirror }, { mirror, squash: 2 }, { mirror, squash: 2 })
  }
  for (let i = 0; i < 2; i++) {
    beat(
      { squash: 3 },
      { dy: -1 },
      { dy: -3 },
      { dy: -4 },
      { dy: -3 },
      { dy: -1 },
      { squash: 3 },
      {}
    )
  }
  for (let i = 0; i < 8; i++) beat({ dx: i % 2 ? 1 : -1, shear: i % 2 ? 0.6 : -0.6 })

  const charge = ['ka…', 'ka… me…', 'ka… me… ha…', 'ka… me… ha… me…']
  for (const text of charge)
    beat(
      { squash: 1, text },
      { squash: 1, dx: 1, text },
      { squash: 1, text },
      { squash: 1, dx: -1, text }
    )
  for (let i = 1; i <= 8; i++) beat({ text: 'HAAAAAA!', beam: i / 8, dx: -1 })
  for (let i = 0; i < 8; i++) beat({ text: 'HAAAAAA!', beam: 1, dx: i % 2 ? -1 : -2 })
  for (let i = 0; i < 4; i++) beat(...bob)
  return seq
}

function render(p: Pose, f: number): Frame {
  const grid: Cell[][] = Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => ({ ch: ' ', c: '' }))
  )
  const put = (x: number, y: number, ch: string, c: string) => {
    if (y >= 0 && y < ROWS && x >= 0 && x < COLS) grid[y][x] = { ch, c }
  }

  // floating notes
  for (let k = 0; k < 4; k++) {
    const x = (k * 17 + Math.floor(f / 2) * (k % 2 ? 1 : -1) + COLS * 4) % COLS
    const y = (k + Math.floor(f / 4)) % TOP
    if (!p.text || y !== 1) put(x, y, k % 2 ? '♪' : '♫', ACCENT)
  }

  // body: drop a few rows at the waist to "bend the knees", keep feet on the floor
  const squash = p.squash ?? 0
  const waist = Math.floor(H * 0.55)
  const rows = SPRITE.filter((_, r) => r < waist || r >= waist + squash)
  const top = FLOOR - rows.length + (p.dy ?? 0)
  rows.forEach((row, i) => {
    const lean = Math.round(((p.shear ?? 0) * (rows.length - 1 - i) * 4) / (rows.length - 1))
    for (let c = 0; c < W; c++) {
      const cell = row[p.mirror ? W - 1 - c : c]
      if (cell && cell.ch !== ' ') put(PAD + c + (p.dx ?? 0) + lean, top + i, cell.ch, cell.c)
    }
  })

  // kamehameha
  if (p.beam) {
    const y = top + HANDS - (H - rows.length)
    const start = PAD + W + (p.dx ?? 0) - 2
    const end = start + Math.round((COLS - start) * p.beam)
    put(start - 1, y, '◉', CORE)
    for (let x = start; x < end; x++) {
      put(x, y - 1, '═', ACCENT)
      put(x, y, '≡', CORE)
      put(x, y + 1, '═', ACCENT)
    }
  }

  // caption
  if (p.text) {
    const x = Math.floor((COLS - p.text.length) / 2)
    ;[...p.text].forEach((ch, i) => put(x + i, 1, ch, p.beam ? CORE : ACCENT))
  }

  // floor + equaliser
  for (let x = 0; x < COLS; x++) {
    put(x, FLOOR, '─', DIM)
    const level = Math.floor(
      ((Math.sin(x * 0.55 + f * 0.8) + Math.sin(x * 0.21 - f * 0.5) + 2) / 4) * EQ.length
    )
    put(x, FLOOR + 1, EQ[Math.min(EQ.length - 1, level)], x % 2 ? ACCENT : '#a8892f')
  }

  return grid.map((row) => {
    const runs: Run[] = []
    for (const { ch, c } of row) {
      const last = runs[runs.length - 1]
      if (last && last[1] === c) last[0] += ch
      else runs.push([ch, c])
    }
    return runs
  })
}

let cache: Frame[] | null = null

export function danceFrames(): Frame[] {
  if (!cache) cache = choreography().map(render)
  return cache
}
