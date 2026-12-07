'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { quotes } from '@/lib/content'
import { setSound, setTempo, sfx, soundOn, startMusic, stopMusic } from '@/lib/sfx'

// Minigames that open full screen from the terminal: 2048, minesweeper, a typing test.
// Esc (or the quit button) closes any of them.

type Dir = 'left' | 'right' | 'up' | 'down'

const DIRS: Record<string, Dir> = {
  ArrowLeft: 'left',
  a: 'left',
  h: 'left',
  ArrowRight: 'right',
  d: 'right',
  l: 'right',
  ArrowUp: 'up',
  w: 'up',
  k: 'up',
  ArrowDown: 'down',
  s: 'down',
  j: 'down'
}

function readNum(key: string) {
  try {
    return Number(localStorage.getItem(key)) || 0
  } catch {
    return 0
  }
}

function saveNum(key: string, value: number) {
  try {
    localStorage.setItem(key, String(value))
  } catch {}
}

/* ------------------------------------------------------------------ */
/* shared bits                                                        */
/* ------------------------------------------------------------------ */

// window keydown, attached a tick late so the Enter that opened the game doesn't reach it
function useKeys(handler: (e: KeyboardEvent) => void) {
  const ref = useRef(handler)
  useEffect(() => {
    ref.current = handler
  })
  useEffect(() => {
    const on = (e: KeyboardEvent) => ref.current(e)
    const arm = setTimeout(() => window.addEventListener('keydown', on), 0)
    return () => {
      clearTimeout(arm)
      window.removeEventListener('keydown', on)
    }
  }, [])
}

function useSwipe(onSwipe: (d: Dir) => void) {
  const ref = useRef(onSwipe)
  useEffect(() => {
    ref.current = onSwipe
  })
  useEffect(() => {
    let from: [number, number] | null = null
    const down = (e: PointerEvent) => {
      from = (e.target as Element).closest('button') ? null : [e.clientX, e.clientY]
    }
    const up = (e: PointerEvent) => {
      if (!from) return
      const dx = e.clientX - from[0]
      const dy = e.clientY - from[1]
      from = null
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return
      ref.current(
        Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up'
      )
    }
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    return () => {
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
    }
  }, [])
}

export function SoundToggle({ mKey = true }: { mKey?: boolean }) {
  const [on, setOn] = useState(soundOn)
  const toggle = () => {
    setSound(!on)
    setOn(!on)
    if (!on) setTimeout(sfx.blip, 0)
  }
  useKeys((e) => {
    if (mKey && e.key.toLowerCase() === 'm' && !e.metaKey && !e.ctrlKey) toggle()
  })
  return (
    <button type='button' className='quit' onClick={toggle}>
      sound {on ? 'on' : 'off'}
    </button>
  )
}

function Shell({
  title,
  status,
  hint,
  onExit,
  className,
  children,
  mKey = true
}: {
  title: string
  status: ReactNode
  hint: string
  onExit: () => void
  className: string
  children: ReactNode
  mKey?: boolean
}) {
  return (
    <div className={`overlay game ${className}`}>
      <div className='game-box'>
        <div className='game-head'>
          <span className='b'>{title}</span>
          <span className='dim'>{status}</span>
        </div>
        {children}
      </div>
      <p className='overlay-hint'>
        {hint} · <SoundToggle mKey={mKey} /> · esc ·{' '}
        <button type='button' className='quit' onClick={onExit}>
          quit
        </button>
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* 2048                                                               */
/* ------------------------------------------------------------------ */

type G2048 = {
  board: number[]
  score: number
  best: number
  born: number // index of the newest tile
  spawns: number
  won: boolean
  over: boolean
}

function slide(row: number[]) {
  const xs = row.filter(Boolean)
  const out: number[] = []
  let gained = 0
  for (let i = 0; i < xs.length; i++) {
    if (xs[i] === xs[i + 1]) {
      out.push(xs[i] * 2)
      gained += xs[i] * 2
      i++
    } else out.push(xs[i])
  }
  while (out.length < 4) out.push(0)
  return { row: out, gained }
}

function shift(board: number[], d: Dir) {
  const next = Array<number>(16).fill(0)
  let gained = 0
  for (let i = 0; i < 4; i++) {
    const idx = [0, 1, 2, 3].map((j) =>
      d === 'left'
        ? i * 4 + j
        : d === 'right'
          ? i * 4 + 3 - j
          : d === 'up'
            ? j * 4 + i
            : (3 - j) * 4 + i
    )
    const r = slide(idx.map((k) => board[k]))
    gained += r.gained
    idx.forEach((k, j) => (next[k] = r.row[j]))
  }
  return { board: next, gained, moved: next.some((v, i) => v !== board[i]) }
}

function spawn(board: number[]) {
  const empty = board.flatMap((v, i) => (v ? [] : [i]))
  const at = empty[Math.floor(Math.random() * empty.length)]
  const next = [...board]
  next[at] = Math.random() < 0.9 ? 2 : 4
  return { board: next, at }
}

const stuck = (b: number[]) =>
  !b.includes(0) && !b.some((v, i) => (i % 4 < 3 && v === b[i + 1]) || (i < 12 && v === b[i + 4]))

function new2048(best: number): G2048 {
  const first = spawn(Array<number>(16).fill(0))
  const second = spawn(first.board)
  return {
    board: second.board,
    score: 0,
    best,
    born: second.at,
    spawns: 0,
    won: false,
    over: false
  }
}

const TILES: Record<number, [string, string]> = {
  2: ['#262522', '#e6e1d6'],
  4: ['#34312b', '#e6e1d6'],
  8: ['#47391c', '#f2c94c'],
  16: ['#5a461a', '#f2c94c'],
  32: ['#6f5517', '#fff6d8'],
  64: ['#866413', '#fff6d8'],
  128: ['#a37a10', '#fff6d8'],
  256: ['#bd8e0e', '#0e0e0d'],
  512: ['#d6a20f', '#0e0e0d'],
  1024: ['#e6b427', '#0e0e0d'],
  2048: ['#f2c94c', '#0e0e0d']
}

export function Game2048({ onExit }: { onExit: () => void }) {
  const [g, setG] = useState(() => new2048(readNum('2048-best')))

  const go = (d: Dir) =>
    setG((g) => {
      if (g.over) return g
      const s = shift(g.board, d)
      if (!s.moved) return g
      const n = spawn(s.board)
      const score = g.score + s.gained
      const best = Math.max(g.best, score)
      return {
        board: n.board,
        score,
        best,
        born: n.at,
        spawns: g.spawns + 1,
        won: g.won || n.board.includes(2048),
        over: stuck(n.board)
      }
    })

  useEffect(() => saveNum('2048-best', g.best), [g.best])

  const prev2048 = useRef(g)
  useEffect(() => {
    const p = prev2048.current
    prev2048.current = g
    if (p === g || !g.spawns) return
    if (g.over && !p.over) sfx.over()
    else if (g.won && !p.won) sfx.win()
    else if (g.score > p.score) sfx.merge(Math.max(...g.board))
    else sfx.move()
  }, [g])

  const restart = () => setG((g) => new2048(g.best))

  useKeys((e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
    if (key === 'Escape') return onExit()
    if (DIRS[key]) {
      e.preventDefault()
      return go(DIRS[key])
    }
    if (key === 'r' || ((key === 'Enter' || key === ' ') && g.over)) {
      e.preventDefault()
      restart()
    }
  })
  useSwipe(go)

  return (
    <Shell
      title='2048'
      status={` score ${g.score} · best ${g.best}`}
      hint='arrows / wasd / hjkl / swipe · r restarts'
      onExit={onExit}
      className='g2048'
    >
      <div className='tiles'>
        {g.board.map((v, i) => {
          const [bg, fg] = TILES[Math.min(v, 2048)] ?? TILES[2048]
          return v ? (
            <div
              key={i === g.born ? `${i}-${g.spawns}` : i}
              className={i === g.born ? 'tile born' : 'tile'}
              style={{ background: bg, color: fg }}
            >
              {v}
            </div>
          ) : (
            <div key={i} className='tile empty' />
          )
        })}
      </div>
      <p className={g.over || g.won ? 'game-msg b' : 'game-msg dim'}>
        {g.over ? (
          <>
            no moves left ·{' '}
            <button type='button' className='quit' onClick={restart}>
              again
            </button>
          </>
        ) : g.won ? (
          'you made 2048. keep going if you like.'
        ) : (
          'merge equal numbers. reach 2048.'
        )}
      </p>
    </Shell>
  )
}

/* ------------------------------------------------------------------ */
/* minesweeper                                                        */
/* ------------------------------------------------------------------ */

const MW = 9
const MH = 9
const MINES = 10

type Mines = {
  mines: boolean[] | null // laid after the first click, so it is never a mine
  open: boolean[]
  flag: boolean[]
  state: 'play' | 'won' | 'lost'
  boom: number
  cursor: number
  start: number
  end: number
  flagMode: boolean
}

const around = (i: number) => {
  const x = i % MW
  const y = Math.floor(i / MW)
  const out: number[] = []
  for (let dy = -1; dy <= 1; dy++)
    for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx
      const ny = y + dy
      if ((dx || dy) && nx >= 0 && ny >= 0 && nx < MW && ny < MH) out.push(ny * MW + nx)
    }
  return out
}

const newMines = (): Mines => ({
  mines: null,
  open: Array(MW * MH).fill(false),
  flag: Array(MW * MH).fill(false),
  state: 'play',
  boom: -1,
  cursor: Math.floor((MW * MH) / 2),
  start: 0,
  end: 0,
  flagMode: false
})

function lay(safe: number) {
  const keep = new Set([safe, ...around(safe)])
  const spots = Array.from({ length: MW * MH }, (_, i) => i).filter((i) => !keep.has(i))
  const mines = Array<boolean>(MW * MH).fill(false)
  for (let n = 0; n < MINES; n++) {
    const k = Math.floor(Math.random() * spots.length)
    mines[spots[k]] = true
    spots.splice(k, 1)
  }
  return mines
}

function reveal(m: Mines, i: number): Mines {
  if (m.state !== 'play' || m.flag[i] || m.open[i]) return m
  const mines = m.mines ?? lay(i)
  const start = m.start || Date.now()
  const open = [...m.open]
  if (mines[i]) {
    mines.forEach((x, k) => x && (open[k] = true))
    return { ...m, mines, open, start, state: 'lost', boom: i, end: Date.now() }
  }
  const queue = [i]
  while (queue.length) {
    const k = queue.pop()!
    if (open[k] || m.flag[k]) continue
    open[k] = true
    if (!around(k).some((n) => mines[n])) queue.push(...around(k).filter((n) => !open[n]))
  }
  const won = open.filter(Boolean).length === MW * MH - MINES
  return { ...m, mines, open, start, state: won ? 'won' : 'play', end: won ? Date.now() : 0 }
}

function toggleFlag(m: Mines, i: number): Mines {
  if (m.state !== 'play' || m.open[i]) return m
  const flag = [...m.flag]
  flag[i] = !flag[i]
  return { ...m, flag }
}

const NUM = [
  '',
  '#8ab4f8',
  '#81c995',
  '#f28b82',
  '#c58af9',
  '#fdd663',
  '#78d9ec',
  '#e6e1d6',
  '#7d786e'
]

export function Mines({ onExit }: { onExit: () => void }) {
  const [m, setM] = useState(newMines)
  const [now, setNow] = useState(0)
  const prevMines = useRef(m)

  useEffect(() => {
    const p = prevMines.current
    prevMines.current = m
    const count = (xs: boolean[]) => xs.filter(Boolean).length
    if (m.state === 'lost' && p.state !== 'lost') sfx.boom()
    else if (m.state === 'won' && p.state !== 'won') sfx.win()
    else if (count(m.open) > count(p.open)) sfx.dig()
    else if (count(m.flag) !== count(p.flag)) sfx.flag()
  }, [m])
  const press = useRef<{ timer: ReturnType<typeof setTimeout>; flagged: boolean } | null>(null)

  useEffect(() => {
    if (m.state !== 'play' || !m.start) return
    const id = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(id)
  }, [m.state, m.start])

  useKeys((e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
    if (key === 'Escape') return onExit()
    const d = DIRS[key]
    if (d) {
      e.preventDefault()
      return setM((m) => {
        const x = m.cursor % MW
        const y = Math.floor(m.cursor / MW)
        const nx = (x + (d === 'left' ? -1 : d === 'right' ? 1 : 0) + MW) % MW
        const ny = (y + (d === 'up' ? -1 : d === 'down' ? 1 : 0) + MH) % MH
        return { ...m, cursor: ny * MW + nx }
      })
    }
    if (key === ' ' || key === 'Enter') {
      e.preventDefault()
      return setM((m) => (m.state === 'play' ? reveal(m, m.cursor) : newMines()))
    }
    if (key === 'f') return setM((m) => toggleFlag(m, m.cursor))
    if (key === 'r') return setM(newMines())
  })

  const seconds = Math.floor(((m.end || (m.start ? Math.max(now, m.start) : 0)) - m.start) / 1000)
  const flags = m.flag.filter(Boolean).length

  return (
    <Shell
      title='mines'
      status={` ⚑ ${flags}/${MINES} · ${m.start ? seconds : 0}s`}
      hint='tap to dig · hold or right-click to flag'
      onExit={onExit}
      className='mines'
    >
      <div className='field' onContextMenu={(e) => e.preventDefault()}>
        {m.open.map((open, i) => {
          const count =
            m.mines && open && !m.mines[i] ? around(i).filter((n) => m.mines![n]).length : 0
          const mine = open && m.mines?.[i]
          return (
            <button
              key={i}
              type='button'
              aria-label={`cell ${(i % MW) + 1},${Math.floor(i / MW) + 1}`}
              className={[
                'cell',
                open ? 'open' : '',
                i === m.boom ? 'boom' : '',
                i === m.cursor ? 'cursor' : ''
              ].join(' ')}
              style={count ? { color: NUM[count] } : undefined}
              onPointerDown={(e) => {
                if (e.pointerType === 'mouse') return
                press.current = {
                  flagged: false,
                  timer: setTimeout(() => {
                    if (press.current) press.current.flagged = true
                    setM((m) => toggleFlag(m, i))
                  }, 380)
                }
              }}
              onPointerUp={() => press.current && clearTimeout(press.current.timer)}
              onPointerLeave={() => press.current && clearTimeout(press.current.timer)}
              onClick={() => {
                const held = press.current?.flagged
                press.current = null
                if (held) return
                setM((m) => {
                  const at = { ...m, cursor: i }
                  return m.flagMode ? toggleFlag(at, i) : reveal(at, i)
                })
              }}
              onContextMenu={(e) => {
                e.preventDefault()
                setM((m) => toggleFlag({ ...m, cursor: i }, i))
              }}
            >
              {mine ? '✱' : m.flag[i] ? '⚑' : count || ''}
            </button>
          )
        })}
      </div>
      <p className={m.state === 'play' ? 'game-msg dim' : 'game-msg b'}>
        {m.state === 'lost' ? (
          'boom. '
        ) : m.state === 'won' ? (
          `cleared in ${seconds}s. `
        ) : (
          <>
            <button
              type='button'
              className={m.flagMode ? 'quit on' : 'quit'}
              onClick={() => setM((m) => ({ ...m, flagMode: !m.flagMode }))}
            >
              flag mode {m.flagMode ? 'on' : 'off'}
            </button>
            {' · '}
          </>
        )}
        <button type='button' className='quit' onClick={() => setM(newMines())}>
          new game
        </button>
      </p>
    </Shell>
  )
}

/* ------------------------------------------------------------------ */
/* typing test, with the site's famous quotes                         */
/* ------------------------------------------------------------------ */

const PLAIN = quotes.map((q) => ({
  text: q.text
    .replace(/\*/g, '')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, '-')
    .replace(/…/g, '...')
    .replace(/\s+/g, ' ')
    .trim(),
  by: q.by
}))

type Typing = { pick: number; typed: string; start: number; end: number }

const newTyping = (last = -1): Typing => {
  let pick = Math.floor(Math.random() * PLAIN.length)
  if (pick === last) pick = (pick + 1) % PLAIN.length
  return { pick, typed: '', start: 0, end: 0 }
}

export function TypeTest({ onExit }: { onExit: () => void }) {
  const [t, setT] = useState(() => newTyping())
  const [best, setBest] = useState(() => readNum('type-best'))
  const [now, setNow] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const { text, by } = PLAIN[t.pick]

  useEffect(() => {
    const id = setTimeout(() => input.current?.focus({ preventScroll: true }), 0)
    return () => clearTimeout(id)
  }, [t.pick])

  useEffect(() => {
    if (!t.start || t.end) return
    const id = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(id)
  }, [t.start, t.end])

  const correct = [...t.typed].filter((c, i) => c === text[i]).length
  const minutes = ((t.end || Math.max(now, t.start)) - t.start) / 60000
  const wpm = t.start && minutes > 0 ? Math.round(correct / 5 / minutes) : 0
  const accuracy = t.typed.length ? Math.round((correct / t.typed.length) * 100) : 100

  const next = () => setT((t) => newTyping(t.pick))

  useKeys((e) => {
    if (e.key === 'Escape') return onExit()
    if (e.key === 'Tab' || (e.key === 'Enter' && t.end)) {
      e.preventDefault()
      next()
    }
  })

  return (
    <Shell
      title='type'
      status={` ${wpm} wpm · ${accuracy}% · best ${best} wpm`}
      hint='type the quote · tab for another'
      onExit={onExit}
      className='typing'
      mKey={false}
    >
      <div
        className='typing-text'
        onPointerDown={() => setTimeout(() => input.current?.focus(), 0)}
      >
        {[...text].map((c, i) => {
          const typed = t.typed[i]
          const cls =
            typed === undefined
              ? i === t.typed.length
                ? 'next'
                : 'todo'
              : typed === c
                ? 'ok'
                : 'bad'
          return (
            <span key={i} className={cls}>
              {c}
            </span>
          )
        })}
        <div className='dim'>— {by}</div>
      </div>
      <input
        ref={input}
        className='typing-input'
        aria-label='type the quote here'
        value={t.typed}
        maxLength={text.length}
        autoCapitalize='off'
        autoComplete='off'
        autoCorrect='off'
        spellCheck={false}
        disabled={!!t.end}
        onChange={(e) => {
          const typed = e.target.value.slice(0, text.length)
          const at = Date.now()
          const start = t.start || at
          const end = typed.length === text.length ? at : 0
          if (typed.length > t.typed.length) {
            const i = typed.length - 1
            if (typed[i] === text[i]) sfx.key()
            else sfx.typo()
          }
          if (end) {
            sfx.win()
            const ok = [...typed].filter((c, i) => c === text[i]).length
            const score = Math.round(ok / 5 / ((end - start) / 60000))
            if (score > best) {
              setBest(score)
              saveNum('type-best', score)
            }
          }
          setT({ ...t, typed, start, end })
        }}
      />
      <p className={t.end ? 'game-msg b' : 'game-msg dim'}>
        {t.end ? (
          <>
            {wpm} wpm at {accuracy}% ·{' '}
            <button type='button' className='quit' onClick={next}>
              another
            </button>{' '}
            (enter)
          </>
        ) : t.start ? (
          ' '
        ) : (
          'the clock starts on your first key'
        )}
      </p>
    </Shell>
  )
}

/* ------------------------------------------------------------------ */
/* flap: you are the terminal cursor. tap to fly through the walls    */
/* ------------------------------------------------------------------ */

const FW = 360
const FH = 540
const GROUND = FH - 36
const GAP = 150
const WALL = 54
const SPACING = 205
const PLAYER = { x: 90, w: 16, h: 24 }

type Wall = { x: number; gapY: number; passed: boolean }

export function Flap({ onExit }: { onExit: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [best, setBest] = useState(() => readNum('flap-best'))

  useEffect(() => {
    const cv = canvas.current!
    const ctx = cv.getContext('2d')!
    const font = getComputedStyle(document.body).fontFamily
    let scale = 1
    let raf = 0
    let last = 0
    let record = readNum('flap-best')

    let state: 'ready' | 'play' | 'over' = 'ready'
    let y = FH / 2 - 40
    let vy = 0
    let t = 0
    let score = 0
    let crashedAt = 0
    let walls: Wall[] = []
    let trail: number[] = []
    let scroll = 0

    const reset = () => {
      state = 'ready'
      y = FH / 2 - 40
      vy = 0
      score = 0
      walls = []
      trail = []
    }

    const newWall = (x: number): Wall => ({
      x,
      gapY: 70 + Math.random() * (GROUND - GAP - 140),
      passed: false
    })

    const flap = () => {
      if (state === 'over') {
        if (performance.now() - crashedAt < 450) return
        reset()
      }
      if (state === 'ready') {
        state = 'play'
        walls = [newWall(FW + 60), newWall(FW + 60 + SPACING)]
      }
      vy = -430
      sfx.flap()
    }

    const crash = () => {
      sfx.crash()
      state = 'over'
      crashedAt = performance.now()
      if (score > record) {
        record = score
        saveNum('flap-best', record)
        setBest(record)
      }
      cv.animate(
        [
          { transform: 'translate(0, 0)' },
          { transform: 'translate(-5px, 2px)' },
          { transform: 'translate(4px, -2px)' },
          { transform: 'translate(0, 0)' }
        ],
        { duration: 260 }
      )
    }

    const update = (dt: number) => {
      t += dt
      const speed = 150 + Math.min(score, 30) * 3
      if (state === 'ready') {
        y = FH / 2 - 40 + Math.sin(t * 4) * 8
        scroll += speed * dt
        return
      }
      if (state === 'over') {
        if (y + PLAYER.h < GROUND) {
          vy += 1500 * dt
          y = Math.min(GROUND - PLAYER.h, y + vy * dt)
        }
        return
      }
      scroll += speed * dt
      vy = Math.min(vy + 1500 * dt, 700)
      y += vy * dt
      if (y < 0) {
        y = 0
        vy = 0
      }
      for (const w of walls) {
        w.x -= speed * dt
        if (!w.passed && w.x + WALL < PLAYER.x) {
          w.passed = true
          score++
          sfx.point()
        }
        const inX = PLAYER.x + PLAYER.w > w.x + 2 && PLAYER.x < w.x + WALL - 2
        const inGap = y > w.gapY - 2 && y + PLAYER.h < w.gapY + GAP + 2
        if (inX && !inGap) crash()
      }
      if (walls[0] && walls[0].x < -WALL) {
        walls.shift()
        walls.push(newWall(walls[walls.length - 1].x + SPACING))
      }
      if (y + PLAYER.h >= GROUND) {
        y = GROUND - PLAYER.h
        crash()
      }
      trail.unshift(y)
      trail = trail.slice(0, 7)
    }

    const draw = () => {
      ctx.setTransform(scale * devicePixelRatio, 0, 0, scale * devicePixelRatio, 0, 0)
      ctx.fillStyle = '#0e0e0d'
      ctx.fillRect(0, 0, FW, FH)

      // walls: a column of code with a gap
      ctx.font = `13px ${font}`
      ctx.textBaseline = 'top'
      for (const w of walls) {
        for (const [top, bottom] of [
          [0, w.gapY],
          [w.gapY + GAP, GROUND]
        ]) {
          ctx.fillStyle = '#1b1a17'
          ctx.fillRect(w.x, top, WALL, bottom - top)
          ctx.strokeStyle = '#4a4740'
          ctx.strokeRect(w.x + 0.5, top + 0.5, WALL - 1, bottom - top - 1)
          ctx.fillStyle = '#3a3832'
          for (let row = top + 6; row < bottom - 14; row += 16) {
            const seed = Math.abs(Math.sin(w.gapY + row)) * 1e4
            ctx.fillText('#'.repeat(1 + (Math.floor(seed) % 5)), w.x + 7, row)
          }
          // the lip at the gap
          ctx.fillStyle = '#7d786e'
          ctx.fillRect(w.x - 3, top === 0 ? bottom - 6 : top, WALL + 6, 6)
        }
      }

      // ground
      ctx.fillStyle = '#262522'
      ctx.fillRect(0, GROUND, FW, 1)
      ctx.fillStyle = '#4a4740'
      for (let x = -(scroll % 24); x < FW; x += 24) ctx.fillRect(x, GROUND + 10, 12, 1)

      // the cursor, with a fading trail
      trail.forEach((ty, i) => {
        ctx.fillStyle = `rgba(242, 201, 76, ${0.18 - i * 0.025})`
        ctx.fillRect(PLAYER.x - (i + 1) * 7, ty + 4, PLAYER.w - 4, PLAYER.h - 8)
      })
      const blink = state !== 'play' && Math.floor(t * 2.5) % 2 === 1
      ctx.fillStyle = state === 'over' ? '#f2a0b2' : blink ? 'rgba(242, 201, 76, 0.45)' : '#f2c94c'
      ctx.fillRect(PLAYER.x, y, PLAYER.w, PLAYER.h)

      // text
      ctx.textAlign = 'center'
      ctx.fillStyle = '#e6e1d6'
      ctx.font = `700 40px ${font}`
      if (state !== 'ready') ctx.fillText(String(score), FW / 2, 34)
      ctx.font = `15px ${font}`
      ctx.fillStyle = '#7d786e'
      if (state === 'ready') ctx.fillText('space or tap to flap', FW / 2, FH / 2 + 30)
      if (state === 'over') {
        ctx.fillStyle = '#e6e1d6'
        ctx.fillText(`crashed · ${score} wall${score === 1 ? '' : 's'}`, FW / 2, FH / 2 - 20)
        ctx.fillStyle = '#7d786e'
        ctx.fillText('space or tap to retry', FW / 2, FH / 2 + 6)
      }
      ctx.textAlign = 'left'
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(1 / 30, (now - (last || now)) / 1000)
      last = now
      update(dt)
      draw()
    }

    const fit = () => {
      scale = Math.max(
        0.5,
        Math.min(1.4, (window.innerWidth - 32) / FW, (window.innerHeight - 130) / FH)
      )
      cv.width = Math.round(FW * scale * devicePixelRatio)
      cv.height = Math.round(FH * scale * devicePixelRatio)
      cv.style.width = `${FW * scale}px`
      cv.style.height = `${FH * scale}px`
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return onExit()
      if ([' ', 'ArrowUp', 'w', 'k', 'Enter'].includes(e.key)) {
        e.preventDefault()
        if (!e.repeat) flap()
      }
    }
    const onDown = (e: PointerEvent) => {
      if ((e.target as Element).closest('button')) return
      flap()
    }

    fit()
    raf = requestAnimationFrame(frame)
    window.addEventListener('resize', fit)
    // wait a tick, or the Enter that launched us flaps right away
    const arm = setTimeout(() => {
      window.addEventListener('keydown', onKey)
      window.addEventListener('pointerdown', onDown)
    }, 0)
    return () => {
      clearTimeout(arm)
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', fit)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [onExit])

  return (
    <Shell
      title='flap'
      status={` best ${best}`}
      hint='space / tap to flap'
      onExit={onExit}
      className='flap'
    >
      <canvas ref={canvas} aria-label='flap: a terminal cursor flying through walls' />
    </Shell>
  )
}

/* ------------------------------------------------------------------ */
/* stack: falling blocks. clear full rows                             */
/* ------------------------------------------------------------------ */

const BW = 10
const BH = 20

type Kind = 'I' | 'O' | 'T' | 'S' | 'Z' | 'J' | 'L'
const KINDS: Kind[] = ['I', 'O', 'T', 'S', 'Z', 'J', 'L']

// cells inside a 4×4 (I) or 3×3 box
const SHAPES: Record<Kind, Pt[]> = {
  I: [
    [0, 1],
    [1, 1],
    [2, 1],
    [3, 1]
  ],
  O: [
    [1, 0],
    [2, 0],
    [1, 1],
    [2, 1]
  ],
  T: [
    [1, 0],
    [0, 1],
    [1, 1],
    [2, 1]
  ],
  S: [
    [1, 0],
    [2, 0],
    [0, 1],
    [1, 1]
  ],
  Z: [
    [0, 0],
    [1, 0],
    [1, 1],
    [2, 1]
  ],
  J: [
    [0, 0],
    [0, 1],
    [1, 1],
    [2, 1]
  ],
  L: [
    [2, 0],
    [0, 1],
    [1, 1],
    [2, 1]
  ]
}

const BLOCK: Record<Kind, string> = {
  I: '#78d9ec',
  O: '#f2c94c',
  T: '#c58af9',
  S: '#81c995',
  Z: '#f28b82',
  J: '#8ab4f8',
  L: '#f6ad6b'
}

const KICKS: Pt[] = [
  [0, 0],
  [-1, 0],
  [1, 0],
  [0, -1],
  [-2, 0],
  [2, 0]
]

type Pt = [number, number]
type Piece = { k: Kind; cells: Pt[]; x: number; y: number }
type StackView = {
  board: (Kind | null)[][]
  piece: Piece
  ghostY: number
  next: Kind[]
  hold: Kind | null
  score: number
  lines: number
  level: number
  state: 'play' | 'pause' | 'over'
  best: number
}
type StackAction = 'left' | 'right' | 'down' | 'rotate' | 'drop' | 'hold'

function shuffle<T>(xs: T[]) {
  for (let i = xs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[xs[i], xs[j]] = [xs[j], xs[i]]
  }
  return xs
}

function Mini({ k }: { k: Kind | null }) {
  const cells = k ? SHAPES[k] : []
  const top = Math.min(...cells.map(([, y]) => y))
  return (
    <div className='mini'>
      {Array.from({ length: 8 }, (_, i) => {
        const on = cells.some(([x, y]) => x === i % 4 && y - top === Math.floor(i / 4))
        return <div key={i} style={on && k ? { background: BLOCK[k] } : undefined} />
      })}
    </div>
  )
}

export function Stack({ onExit }: { onExit: () => void }) {
  const [v, setV] = useState<StackView | null>(null)
  const act = useRef<Partial<Record<StackAction | 'restart', () => void>>>({})

  useEffect(() => {
    let board: (Kind | null)[][] = []
    let bag: Kind[] = []
    let queue: Kind[] = []
    let piece: Piece = { k: 'T', cells: SHAPES.T, x: 3, y: 0 }
    let hold: Kind | null = null
    let canHold = true
    let score = 0
    let lines = 0
    let state: StackView['state'] = 'play'
    let best = readNum('stack-best')
    let lastFall = 0
    let lockAt = 0
    let lockMoves = 0
    let raf = 0

    const level = () => Math.floor(lines / 10) + 1
    const fits = (cells: Pt[], x: number, y: number) =>
      cells.every(([cx, cy]) => {
        const ax = cx + x
        const ay = cy + y
        return ax >= 0 && ax < BW && ay < BH && (ay < 0 || !board[ay][ax])
      })
    const ghostY = () => {
      let y = piece.y
      while (fits(piece.cells, piece.x, y + 1)) y++
      return y
    }
    const draw = () =>
      setV({
        board: board.map((r) => [...r]),
        piece: { ...piece },
        ghostY: ghostY(),
        next: queue.slice(0, 3),
        hold,
        score,
        lines,
        level: level(),
        state,
        best: Math.max(best, score)
      })

    const gameOver = () => {
      state = 'over'
      stopMusic()
      sfx.over()
      if (score > best) {
        best = score
        saveNum('stack-best', best)
      }
    }

    const refill = () => {
      while (queue.length < 4) {
        if (!bag.length) bag = shuffle([...KINDS])
        queue.push(bag.pop()!)
      }
    }

    const spawn = (k?: Kind) => {
      refill()
      const kind = k ?? queue.shift()!
      refill()
      piece = { k: kind, cells: SHAPES[kind], x: 3, y: kind === 'I' ? -1 : 0 }
      lockAt = 0
      lockMoves = 0
      lastFall = performance.now()
      if (!fits(piece.cells, piece.x, piece.y)) gameOver()
    }

    const reset = () => {
      board = Array.from({ length: BH }, () => Array<Kind | null>(BW).fill(null))
      bag = []
      queue = []
      hold = null
      canHold = true
      score = 0
      lines = 0
      state = 'play'
      spawn()
      draw()
    }

    // moving or turning on the floor buys a little more time, up to 15 times
    const nudge = () => {
      if (lockAt && lockMoves < 15) {
        lockAt = performance.now()
        lockMoves++
      }
    }

    const lock = () => {
      for (const [cx, cy] of piece.cells) {
        const y = cy + piece.y
        if (y < 0) return gameOver()
        board[y][cx + piece.x] = piece.k
      }
      const full = board.flatMap((r, i) => (r.every(Boolean) ? [i] : []))
      if (full.length) {
        board = [
          ...Array.from({ length: full.length }, () => Array<Kind | null>(BW).fill(null)),
          ...board.filter((_, i) => !full.includes(i))
        ]
        lines += full.length
        score += [0, 100, 300, 500, 800][full.length] * level()
        setTempo(144 + level() * 6)
        sfx.clear(full.length)
      } else sfx.lock()
      canHold = true
      spawn()
    }

    const playing = () => state === 'play'

    act.current = {
      restart: () => reset(),
      left: () => {
        if (playing() && fits(piece.cells, piece.x - 1, piece.y)) {
          piece.x--
          sfx.move()
          nudge()
          draw()
        }
      },
      right: () => {
        if (playing() && fits(piece.cells, piece.x + 1, piece.y)) {
          piece.x++
          sfx.move()
          nudge()
          draw()
        }
      },
      down: () => {
        if (playing() && fits(piece.cells, piece.x, piece.y + 1)) {
          piece.y++
          score++
          lastFall = performance.now()
          draw()
        }
      },
      rotate: () => {
        if (!playing() || piece.k === 'O') return
        const n = piece.k === 'I' ? 4 : 3
        const cells = piece.cells.map(([x, y]) => [n - 1 - y, x] as Pt)
        for (const [dx, dy] of KICKS) {
          if (fits(cells, piece.x + dx, piece.y + dy)) {
            piece = { ...piece, cells, x: piece.x + dx, y: piece.y + dy }
            sfx.rotate()
            nudge()
            return draw()
          }
        }
      },
      drop: () => {
        if (!playing()) return
        const y = ghostY()
        score += 2 * (y - piece.y)
        piece.y = y
        sfx.drop()
        lock()
        draw()
      },
      hold: () => {
        if (!playing() || !canHold) return
        const h = hold
        hold = piece.k
        canHold = false
        spawn(h ?? undefined)
        sfx.blip()
        draw()
      }
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (state !== 'play') return
      if (soundOn()) startMusic()
      if (fits(piece.cells, piece.x, piece.y + 1)) {
        lockAt = 0
        if (now - lastFall > Math.max(70, 800 - (level() - 1) * 75)) {
          piece.y++
          lastFall = now
          draw()
        }
      } else {
        if (!lockAt) lockAt = now
        if (now - lockAt > 500) {
          lock()
          draw()
        }
      }
    }

    const pause = () => {
      if (state === 'over') return
      state = state === 'play' ? 'pause' : 'play'
      if (state === 'pause') stopMusic()
      lastFall = performance.now()
      draw()
    }

    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (key === 'Escape') return onExit()
      const map: Record<string, () => void> = {
        ArrowLeft: act.current.left!,
        a: act.current.left!,
        h: act.current.left!,
        ArrowRight: act.current.right!,
        d: act.current.right!,
        l: act.current.right!,
        ArrowDown: act.current.down!,
        s: act.current.down!,
        j: act.current.down!,
        ArrowUp: act.current.rotate!,
        w: act.current.rotate!,
        k: act.current.rotate!,
        x: act.current.rotate!,
        c: act.current.hold!,
        Shift: act.current.hold!,
        p: pause,
        r: reset
      }
      if (key === ' ' || key === 'Enter') {
        e.preventDefault()
        return state === 'over' ? reset() : key === ' ' ? act.current.drop!() : undefined
      }
      if (map[key]) {
        e.preventDefault()
        map[key]()
      }
    }

    // wait a tick, or the Enter that launched us does something
    const arm = setTimeout(() => {
      setTempo(150)
      reset()
      raf = requestAnimationFrame(frame)
      window.addEventListener('keydown', onKey)
    }, 0)
    return () => {
      clearTimeout(arm)
      cancelAnimationFrame(raf)
      stopMusic()
      window.removeEventListener('keydown', onKey)
    }
  }, [onExit])

  const cells: { bg?: string; ghost?: string }[] = Array.from({ length: BW * BH }, () => ({}))
  if (v) {
    v.board.forEach((row, y) => row.forEach((k, x) => k && (cells[y * BW + x].bg = BLOCK[k])))
    if (v.state !== 'over') {
      for (const [cx, cy] of v.piece.cells) {
        const gy = cy + v.ghostY
        if (gy >= 0) cells[gy * BW + cx + v.piece.x].ghost = BLOCK[v.piece.k]
      }
    }
    for (const [cx, cy] of v.piece.cells) {
      const y = cy + v.piece.y
      if (y >= 0) cells[y * BW + cx + v.piece.x].bg = BLOCK[v.piece.k]
    }
  }

  const press = (a: StackAction) => () => act.current[a]?.()

  return (
    <Shell
      title='stack'
      status={v ? ` level ${v.level}` : ''}
      hint='← → move · ↑ turn · ↓ soft · space drop · c hold · p pause'
      onExit={onExit}
      className='stack'
    >
      <div className='stack-wrap'>
        <div className='well'>
          {cells.map((c, i) => (
            <div
              key={i}
              className={c.bg ? 'blk' : c.ghost ? 'ghost' : undefined}
              style={c.bg ? { background: c.bg } : c.ghost ? { borderColor: c.ghost } : undefined}
            />
          ))}
          {v && v.state !== 'play' && (
            <div className='well-msg'>
              {v.state === 'pause' ? (
                'paused · p'
              ) : (
                <>
                  game over
                  <br />
                  <button type='button' className='quit' onClick={() => act.current.restart?.()}>
                    again
                  </button>
                </>
              )}
            </div>
          )}
        </div>
        <div className='side'>
          <span className='dim'>next</span>
          {(v?.next ?? []).map((k, i) => (
            <Mini key={i} k={k} />
          ))}
          <span className='dim'>hold</span>
          <Mini k={v?.hold ?? null} />
          <span className='dim'>score</span>
          <span className='b'>{v?.score ?? 0}</span>
          <span className='dim'>lines</span>
          <span>{v?.lines ?? 0}</span>
          <span className='dim'>best</span>
          <span>{v?.best ?? 0}</span>
        </div>
      </div>
      <div className='pad'>
        {(
          [
            ['hold', 'hold'],
            ['left', '◀'],
            ['rotate', '⟳'],
            ['right', '▶'],
            ['down', '▼'],
            ['drop', '⤓']
          ] as [StackAction, string][]
        ).map(([a, label]) => (
          <button key={a} type='button' aria-label={a} onPointerDown={press(a)}>
            {label}
          </button>
        ))}
      </div>
    </Shell>
  )
}
