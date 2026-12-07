import { sfx } from './sfx'

// The games inside the 4-button handheld. Everything draws on a 10×20 grid of LCD pixels.
// Each game is a small object: step() runs one tick, press() takes a button, draw() lights
// pixels. The handheld component owns timing, menus and the screen.

export const W = 10
export const H = 20

export type Btn = 'left' | 'right' | 'up' | 'down' | 'act'
export type Px = Uint8Array

export type Game = {
  step(): void
  press(b: Btn): void
  draw(px: Px, t: number): void
  interval(): number
  preview?(): Px // 4×4 cells for the side panel
  score: number
  over: boolean
}

type Pt = [number, number]

const rnd = (n: number) => Math.floor(Math.random() * n)
export const blank = (n = W * H) => new Uint8Array(n)
export const put = (px: Px, x: number, y: number) => {
  if (x >= 0 && x < W && y >= 0 && y < H) px[y * W + x] = 1
}
const DIRS: Record<Btn, Pt | null> = {
  left: [-1, 0],
  right: [1, 0],
  up: [0, -1],
  down: [0, 1],
  act: null
}

/* ---------------------------------------------------------------- A · race */

const CAR: Pt[] = [
  [1, 0],
  [0, 1],
  [1, 1],
  [2, 1],
  [1, 2],
  [0, 3],
  [2, 3]
]
const LANES = [2, 5]

export function race(level: number): Game {
  let lane = 0
  let cars: { lane: number; y: number }[] = []
  let gap = 3
  let road = 0
  let boost = 0
  const crash = () => cars.some((c) => c.lane === lane && c.y + 3 >= 16 && c.y <= 19)

  const g: Game = {
    score: 0,
    over: false,
    interval: () => Math.max(40, 150 - level * 11) / (boost > 0 ? 2.2 : 1),
    step() {
      road++
      if (boost > 0) boost--
      for (const c of cars) c.y++
      const before = cars.length
      cars = cars.filter((c) => c.y < H)
      g.score += (before - cars.length) * level
      if (--gap <= 0) {
        cars.push({ lane: rnd(2), y: -4 })
        gap = 8 + rnd(4)
      }
      if (crash()) g.over = true
    },
    press(b) {
      if (b === 'left' || b === 'right') {
        const next = b === 'left' ? 0 : 1
        if (next !== lane) {
          lane = next
          sfx.move()
          if (crash()) g.over = true
        }
      }
      if (b === 'up' || b === 'act') boost = 6
    },
    draw(px) {
      for (let y = 0; y < H; y++) {
        if ((((y - road) % 4) + 4) % 4 !== 0) {
          put(px, 0, y)
          put(px, W - 1, y)
        }
      }
      for (const c of cars) CAR.forEach(([dx, dy]) => put(px, LANES[c.lane] + dx, c.y + 3 - dy))
      CAR.forEach(([dx, dy]) => put(px, LANES[lane] + dx, 16 + dy))
    }
  }
  return g
}

/* ---------------------------------------------------------------- B · tank */

const TANK_UP = [
  [0, 1, 0],
  [1, 1, 1],
  [1, 0, 1]
]
const TANKS = [TANK_UP]
for (let i = 1; i < 4; i++) {
  const m = TANKS[i - 1]
  TANKS.push(m.map((_, r) => m.map((__, c) => m[2 - c][r])))
}
const HEADING: Pt[] = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0]
]
const HEADING_OF: Partial<Record<Btn, number>> = { up: 0, right: 1, down: 2, left: 3 }

type Tank = { x: number; y: number; d: number; cool: number }
type Shot = { x: number; y: number; d: number; mine: boolean }

export function tank(level: number): Game {
  const me: Tank = { x: 4, y: 17, d: 0, cool: 0 }
  let foes: Tank[] = []
  let shots: Shot[] = []
  let spawnIn = 1
  let ticks = 0

  const overlap = (a: Tank, b: Tank) => Math.abs(a.x - b.x) < 3 && Math.abs(a.y - b.y) < 3
  const inside = (t: Tank) => t.x >= 0 && t.y >= 0 && t.x <= W - 3 && t.y <= H - 3
  const free = (t: Tank, self: Tank) =>
    inside(t) && [me, ...foes].every((o) => o === self || !overlap(t, o))
  const inBox = (t: Tank, x: number, y: number) =>
    x >= t.x && x < t.x + 3 && y >= t.y && y < t.y + 3
  const fire = (t: Tank, mine: boolean) =>
    shots.push({ x: t.x + 1 + HEADING[t.d][0], y: t.y + 1 + HEADING[t.d][1], d: t.d, mine })
  const go = (t: Tank, d: number) => {
    if (t.d !== d) {
      t.d = d
      return
    }
    const n = { ...t, x: t.x + HEADING[d][0], y: t.y + HEADING[d][1] }
    if (free(n, t)) {
      t.x = n.x
      t.y = n.y
    }
  }

  const advance = (mineOnly: boolean) => {
    for (const s of shots) {
      if (mineOnly && !s.mine) continue
      s.x += HEADING[s.d][0]
      s.y += HEADING[s.d][1]
    }
    shots = shots.filter((s) => s.x >= 0 && s.y >= 0 && s.x < W && s.y < H)
    shots = shots.filter((s, i) => !shots.some((o, j) => j !== i && o.x === s.x && o.y === s.y))
    for (const s of [...shots]) {
      if (s.mine) {
        const hit = foes.find((f) => inBox(f, s.x, s.y))
        if (hit) {
          foes = foes.filter((f) => f !== hit)
          shots = shots.filter((o) => o !== s)
          g.score += 10 * level
          sfx.hit()
        }
      } else if (inBox(me, s.x, s.y)) g.over = true
    }
  }

  const g: Game = {
    score: 0,
    over: false,
    interval: () => Math.max(70, 190 - level * 12),
    step() {
      ticks++
      advance(false)
      advance(true) // your shells fly twice as fast
      if (g.over) return

      const max = Math.min(4, 2 + Math.floor(level / 3))
      if (foes.length < max && --spawnIn <= 0) {
        const spot = [0, 7, 4][rnd(3)]
        const t = { x: spot, y: 0, d: 2, cool: 3 }
        if (free(t, t)) foes.push(t)
        spawnIn = 6
      }

      if (ticks % 2) return
      for (const f of foes) {
        if (f.cool > 0) f.cool--
        const aim = f.x === me.x ? (me.y > f.y ? 2 : 0) : f.y === me.y ? (me.x > f.x ? 1 : 3) : -1
        if (aim >= 0 && Math.random() < 0.6) {
          if (f.d !== aim) f.d = aim
          else if (!f.cool) {
            fire(f, false)
            f.cool = 5
          }
        } else if (!f.cool && Math.random() < 0.08) {
          fire(f, false)
          f.cool = 5
        } else if (Math.random() < 0.2) f.d = rnd(4)
        else {
          const [x, y] = [f.x, f.y]
          go(f, f.d)
          if (x === f.x && y === f.y) f.d = rnd(4)
        }
      }
    },
    press(b) {
      if (b === 'act') {
        if (shots.filter((s) => s.mine).length < 2) {
          fire(me, true)
          sfx.shoot()
        }
        return
      }
      go(me, HEADING_OF[b]!)
      sfx.move()
    },
    draw(px, t) {
      for (const k of [me, ...foes]) {
        if (k === me && g.over && Math.floor(t / 120) % 2) continue
        TANKS[k.d].forEach((row, dy) => row.forEach((on, dx) => on && put(px, k.x + dx, k.y + dy)))
      }
      for (const s of shots) put(px, s.x, s.y)
    }
  }
  return g
}

/* ---------------------------------------------------------------- C · snake */

export function snake(level: number): Game {
  let body: Pt[] = [
    [4, 12],
    [4, 13],
    [4, 14]
  ]
  let dir: Pt = [0, -1]
  const queue: Pt[] = []
  const place = (): Pt | undefined => {
    const spots: Pt[] = []
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) if (!body.some(([a, b]) => a === x && b === y)) spots.push([x, y])
    return spots[rnd(spots.length)]
  }
  let food = place()!

  const g: Game = {
    score: 0,
    over: false,
    interval: () => Math.max(70, 330 - level * 28),
    step() {
      dir = queue.shift() ?? dir
      const nx = body[0][0] + dir[0]
      const ny = body[0][1] + dir[1]
      const ate = nx === food[0] && ny === food[1]
      const rest = ate ? body : body.slice(0, -1)
      if (nx < 0 || ny < 0 || nx >= W || ny >= H || rest.some(([x, y]) => x === nx && y === ny)) {
        g.over = true
        return
      }
      body = [[nx, ny], ...rest]
      if (ate) {
        g.score += 10 * level
        sfx.eat()
        const next = place()
        if (!next) g.over = true
        else food = next
      }
    },
    press(b) {
      const d = DIRS[b]
      if (!d) return g.step() // the big button dashes
      const last = queue[queue.length - 1] ?? dir
      if (d[0] === -last[0] && d[1] === -last[1]) return
      if ((d[0] !== last[0] || d[1] !== last[1]) && queue.length < 2) queue.push(d)
    },
    draw(px, t) {
      body.forEach(([x, y]) => put(px, x, y))
      if (Math.floor(t / 160) % 2) put(px, food[0], food[1])
    }
  }
  return g
}

/* ---------------------------------------------------------------- D · bricks */

const PIECES: Pt[][] = [
  [
    [0, 1],
    [1, 1],
    [2, 1],
    [3, 1]
  ],
  [
    [1, 0],
    [2, 0],
    [1, 1],
    [2, 1]
  ],
  [
    [1, 0],
    [0, 1],
    [1, 1],
    [2, 1]
  ],
  [
    [1, 0],
    [2, 0],
    [0, 1],
    [1, 1]
  ],
  [
    [0, 0],
    [1, 0],
    [1, 1],
    [2, 1]
  ],
  [
    [0, 0],
    [0, 1],
    [1, 1],
    [2, 1]
  ],
  [
    [2, 0],
    [0, 1],
    [1, 1],
    [2, 1]
  ]
]

export function bricks(level: number): Game {
  const board = blank()
  let lines = 0
  const make = (k: number) => ({ k, cells: PIECES[k], x: 3, y: k === 0 ? -1 : 0 })
  let piece = make(rnd(7))
  let nextK = rnd(7)

  const fits = (cells: Pt[], x: number, y: number) =>
    cells.every(([cx, cy]) => {
      const ax = cx + x
      const ay = cy + y
      return ax >= 0 && ax < W && ay < H && (ay < 0 || !board[ay * W + ax])
    })

  const lock = () => {
    for (const [cx, cy] of piece.cells) {
      const y = cy + piece.y
      if (y < 0) {
        g.over = true
        return
      }
      board[y * W + cx + piece.x] = 1
    }
    let n = 0
    for (let y = H - 1; y >= 0; y--) {
      if (board.subarray(y * W, y * W + W).every(Boolean)) {
        board.copyWithin(W, 0, y * W)
        board.fill(0, 0, W)
        n++
        y++
      }
    }
    if (n) {
      lines += n
      g.score += [0, 100, 300, 500, 800][n] * level
      sfx.clear(n)
    } else sfx.lock()
    piece = make(nextK)
    nextK = rnd(7)
    if (!fits(piece.cells, piece.x, piece.y)) g.over = true
  }

  const g: Game = {
    score: 0,
    over: false,
    interval: () => Math.max(70, 720 - level * 65 - Math.floor(lines / 10) * 30),
    step() {
      if (fits(piece.cells, piece.x, piece.y + 1)) piece.y++
      else lock()
    },
    press(b) {
      if (b === 'left' || b === 'right') {
        const dx = b === 'left' ? -1 : 1
        if (fits(piece.cells, piece.x + dx, piece.y)) {
          piece.x += dx
          sfx.move()
        }
      } else if (b === 'down') g.step()
      else if (piece.k !== 1) {
        const n = piece.k === 0 ? 4 : 3
        const cells = piece.cells.map(([x, y]) => [n - 1 - y, x] as Pt)
        for (const dx of [0, -1, 1, -2, 2]) {
          if (fits(cells, piece.x + dx, piece.y)) {
            piece = { ...piece, cells, x: piece.x + dx }
            sfx.rotate()
            return
          }
        }
      }
    },
    preview() {
      const px = blank(16)
      const cells = PIECES[nextK]
      const top = Math.min(...cells.map(([, y]) => y))
      cells.forEach(([x, y]) => (px[(y - top + 1) * 4 + x] = 1))
      return px
    },
    draw(px) {
      px.set(board)
      piece.cells.forEach(([cx, cy]) => put(px, cx + piece.x, cy + piece.y))
    }
  }
  return g
}

/* ---------------------------------------------------------------- E · ball */

export function ball(level: number): Game {
  const wall = blank()
  let lives = 3
  let pad = 4
  let bx = 5
  let by = 18
  let dx = 1
  let dy = -1
  let stuck = true

  const fill = () => {
    const rows = Math.min(8, 4 + Math.floor(level / 2))
    for (let i = 0; i < rows * W; i++) wall[i] = Math.random() < 0.88 ? 1 : 0
  }
  fill()

  const brickAt = (x: number, y: number) => x >= 0 && x < W && y >= 0 && y < H && wall[y * W + x]
  const smash = (x: number, y: number) => {
    wall[y * W + x] = 0
    g.score += level
    sfx.blip()
  }

  const g: Game = {
    score: 0,
    over: false,
    interval: () => Math.max(55, 170 - level * 12),
    step() {
      if (stuck) {
        bx = pad + 1
        by = 18
        return
      }
      if (bx + dx < 0 || bx + dx >= W) dx = -dx
      if (by + dy < 0) dy = -dy
      if (brickAt(bx, by + dy)) {
        smash(bx, by + dy)
        dy = -dy
      } else if (brickAt(bx + dx, by + dy)) {
        smash(bx + dx, by + dy)
        dy = -dy
        dx = -dx
      }
      if (by + dy === 19 && bx + dx >= pad - 1 && bx + dx <= pad + 3) {
        const at = bx + dx - pad
        dy = -1
        dx = at <= 0 ? -1 : at >= 2 ? 1 : dx
        sfx.move()
      }
      if (bx + dx < 0 || bx + dx >= W) dx = -dx
      bx += dx
      by += dy
      if (by > 19) {
        lives--
        sfx.crash()
        if (lives <= 0) g.over = true
        stuck = true
        return
      }
      if (!wall.some(Boolean)) {
        level++
        fill()
        stuck = true
        sfx.win()
      }
    },
    press(b) {
      if (b === 'left' || b === 'right') {
        const next = Math.max(0, Math.min(W - 3, pad + (b === 'left' ? -1 : 1)))
        if (next !== pad) {
          pad = next
          if (stuck) bx = pad + 1
        }
      } else if (stuck && (b === 'act' || b === 'up')) {
        stuck = false
        dx = Math.random() < 0.5 ? -1 : 1
        dy = -1
        sfx.shoot()
      }
    },
    preview() {
      const px = blank(16)
      for (let i = 0; i < lives; i++) px[5 + i] = 1
      return px
    },
    draw(px) {
      px.set(wall)
      for (let i = 0; i < 3; i++) put(px, pad + i, 19)
      put(px, bx, by)
    }
  }
  return g
}

/* ---------------------------------------------------------------- the menu */

export const GAMES = [
  { id: 'A', name: 'race', make: race },
  { id: 'B', name: 'tank', make: tank },
  { id: 'C', name: 'snake', make: snake },
  { id: 'D', name: 'bricks', make: bricks },
  { id: 'E', name: 'ball', make: ball }
]

const FONT: Record<string, string[]> = {
  A: ['.###.', '#...#', '#####', '#...#', '#...#'],
  B: ['####.', '#...#', '####.', '#...#', '####.'],
  C: ['.####', '#....', '#....', '#....', '.####'],
  D: ['####.', '#...#', '#...#', '#...#', '####.'],
  E: ['#####', '#....', '####.', '#....', '#####']
}

// the menu: a big letter on top, a little looping picture of the game underneath
export function drawMenu(px: Px, pick: number, t: number) {
  FONT[GAMES[pick].id].forEach((row, y) =>
    [...row].forEach((c, x) => c === '#' && put(px, x + 2, y + 1))
  )
  const s = Math.floor(t / 150)
  switch (GAMES[pick].id) {
    case 'A': {
      for (let y = 8; y < H; y++) {
        if ((((y - s) % 4) + 4) % 4 !== 0) {
          put(px, 0, y)
          put(px, W - 1, y)
        }
      }
      const ey = 4 + (s % 12)
      CAR.forEach(([dx, dy]) => ey + 3 - dy >= 8 && put(px, LANES[1] + dx, ey + 3 - dy))
      CAR.forEach(([dx, dy]) => put(px, LANES[0] + dx, 16 + dy))
      break
    }
    case 'B': {
      TANKS[2].forEach((row, dy) => row.forEach((on, dx) => on && put(px, 1 + dx, 9 + dy)))
      TANKS[0].forEach((row, dy) => row.forEach((on, dx) => on && put(px, 4 + dx, 16 + dy)))
      put(px, 5, 15 - (s % 6))
      break
    }
    case 'C': {
      const loop: Pt[] = []
      for (let x = 1; x <= 8; x++) loop.push([x, 10])
      for (let y = 11; y <= 17; y++) loop.push([8, y])
      for (let x = 7; x >= 1; x--) loop.push([x, 17])
      for (let y = 16; y >= 11; y--) loop.push([1, y])
      for (let i = 0; i < 6; i++) {
        const [x, y] = loop[(s + i) % loop.length]
        put(px, x, y)
      }
      if (s % 2) put(px, 5, 13)
      break
    }
    case 'D': {
      const floor = ['##.#####.#', '#######.##', '.####.####']
      floor.forEach((row, y) => [...row].forEach((c, x) => c === '#' && put(px, x, 17 + y)))
      const py = 8 + (s % 7)
      PIECES[2].forEach(([x, y]) => put(px, x + 3, y + py))
      break
    }
    case 'E': {
      for (let y = 8; y < 10; y++) for (let x = 0; x < W; x++) if ((x + y) % 3) put(px, x, y)
      const path: Pt[] = [
        [4, 18],
        [5, 17],
        [6, 16],
        [7, 15],
        [8, 14],
        [9, 13],
        [8, 12],
        [7, 11],
        [6, 12],
        [5, 13],
        [4, 14],
        [3, 15],
        [2, 16],
        [3, 17]
      ]
      const [x, y] = path[s % path.length]
      put(px, x, y)
      for (let i = 0; i < 3; i++) put(px, 3 + i, 19)
      break
    }
  }
}
