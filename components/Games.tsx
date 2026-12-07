'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { quotes } from '@/lib/content'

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

function Shell({
  title,
  status,
  hint,
  onExit,
  className,
  children
}: {
  title: string
  status: ReactNode
  hint: string
  onExit: () => void
  className: string
  children: ReactNode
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
        {hint} · esc ·{' '}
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
          if (end) {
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
