'use client'

import { useEffect, useRef, useState } from 'react'
import { AVATAR } from '@/lib/avatar'
import { BORN, projects } from '@/lib/content'
import { COLS, FPS, ROWS, danceFrame } from '@/lib/dance'
import { sfx } from '@/lib/sfx'
import { SoundToggle } from '@/components/Games'

const ACCENT = '#f2c94c'

/* ------------------------------------------------------------------ */
/* matrix rain, in the site's one colour. any key / tap exits         */
/* ------------------------------------------------------------------ */

const GLYPHS = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ0123456789fMess'

export function Matrix({ onExit }: { onExit: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const size = 16
    const font = getComputedStyle(document.body).fontFamily
    let drops: number[] = []
    let raf = 0
    let last = 0

    const fit = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      drops = Array.from({ length: Math.ceil(canvas.width / size) }, () => Math.random() * -50)
      ctx.fillStyle = '#0e0e0d'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame)
      if (t - last < 40) return
      last = t
      ctx.fillStyle = 'rgba(14, 14, 13, 0.09)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.font = `${size}px ${font}`
      drops.forEach((y, i) => {
        const ch = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        ctx.fillStyle = Math.random() < 0.06 ? '#fff6d8' : ACCENT
        ctx.fillText(ch, i * size, y * size)
        drops[i] = y * size > canvas.height && Math.random() > 0.975 ? 0 : y + 1
      })
    }

    const exit = (e: Event) => {
      e.preventDefault()
      onExit()
    }

    fit()
    raf = requestAnimationFrame(frame)
    window.addEventListener('resize', fit)
    // wait a tick, or the Enter that launched us closes us right away
    const arm = setTimeout(() => {
      window.addEventListener('keydown', exit)
      canvas.addEventListener('pointerdown', exit)
    }, 0)
    return () => {
      clearTimeout(arm)
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', fit)
      window.removeEventListener('keydown', exit)
      canvas.removeEventListener('pointerdown', exit)
    }
  }, [onExit])

  return (
    <div className='overlay'>
      <canvas ref={ref} aria-hidden />
      <p className='overlay-hint'>wake up, guest… (any key to exit)</p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* rm -rf /: delete everything, panic, reboot                         */
/* ------------------------------------------------------------------ */

const SYSTEM = [
  '/bin/zsh',
  '/usr/bin/vim',
  '/usr/bin/git',
  '/usr/local/bin/node',
  '/etc/hosts',
  '/etc/passwd',
  '/var/log/syslog',
  '/home/guest/.zshrc',
  '/home/guest/.ssh/known_hosts',
  '/lib/libc.so.6',
  '/boot/vmlinuz'
]

type Line = { text: string; tone?: 'ok' | 'panic' | 'dim' }

export function Nuke({ files, onDone }: { files: string[]; onDone: () => void }) {
  const [lines, setLines] = useState<Line[]>([])
  const [dark, setDark] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const paths = [...files.map((f) => '/home/guest' + f), ...SYSTEM]
    const script: [number, () => void][] = []
    let t = 0
    const at = (delay: number, fn: () => void) => script.push([(t += delay), fn])
    const add = (l: Line) => setLines((ls) => [...ls, l])

    for (let i = 0; i < 46; i++)
      at(28, () => add({ text: `removed '${paths[i % paths.length]}'`, tone: 'dim' }))
    at(300, () => add({ text: "rm: it's gone. all of it." }))
    at(500, () => {
      sfx.boom()
      add({
        text: 'Kernel panic - not syncing: VFS: unable to mount root fs on unknown-block(0,0)',
        tone: 'panic'
      })
    })
    at(1400, () => {
      setDark(true)
      setLines([])
    })
    at(900, () => {
      setDark(false)
      add({ text: `toanbku BIOS v${BORN}.0 · memory test 640K OK`, tone: 'dim' })
    })
    at(350, () => add({ text: 'booting from /dev/heart …', tone: 'dim' }))
    at(300, () => add({ text: 'Mounted /home/guest.', tone: 'ok' }))
    for (const p of projects)
      at(180, () =>
        add({ text: `Started ${p.name.toLowerCase()}.service: ${p.tagline}`, tone: 'ok' })
      )
    at(180, () => add({ text: 'Started feelings.service.', tone: 'ok' }))
    at(180, () => add({ text: 'Reached target toanbku.com.', tone: 'ok' }))
    at(700, onDone)

    const timers = script.map(([ms, fn]) => setTimeout(fn, ms))
    const skip = (e: Event) => {
      e.preventDefault()
      onDone()
    }
    const arm = setTimeout(() => window.addEventListener('keydown', skip), 0)
    return () => {
      clearTimeout(arm)
      timers.forEach(clearTimeout)
      window.removeEventListener('keydown', skip)
    }
  }, [files, onDone])

  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight })
  }, [lines])

  return (
    <div className={`overlay nuke${dark ? ' off' : ''}`} ref={box} onPointerDown={onDone}>
      <pre>
        {lines.map((l, i) => (
          <span key={i} className={l.tone}>
            {l.tone === 'ok' && <span className='okbadge'>[ OK ] </span>}
            {l.text}
            {'\n'}
          </span>
        ))}
      </pre>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* kamehameha: charge, then fire across the screen                    */
/* ------------------------------------------------------------------ */

const CHARGE = ['ka…', 'ka… me…', 'ka… me… ha…', 'ka… me… ha… me…', 'ka… me… ha… me… HAAAAAA!']

export function Kamehameha() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (step >= CHARGE.length) return
    const id = setTimeout(() => {
      setStep((s) => s + 1)
      if (step < CHARGE.length - 1) sfx.charge(step)
      if (step === CHARGE.length - 1) {
        sfx.blast()
        document
          .querySelector('.term')
          ?.animate(
            [
              { transform: 'translate(0, 0)' },
              { transform: 'translate(-4px, 2px)' },
              { transform: 'translate(4px, -2px)' },
              { transform: 'translate(-3px, -1px)' },
              { transform: 'translate(0, 0)' }
            ],
            { duration: 380, iterations: 2 }
          )
      }
    }, 420)
    return () => clearTimeout(id)
  }, [step])

  return (
    <>
      <span className='b'>{CHARGE[Math.min(step, CHARGE.length - 1)]}</span>
      {step >= CHARGE.length && (
        <>
          {'\n'}
          <span className='beam' aria-hidden>
            {'≡'.repeat(400)}
          </span>
        </>
      )}
    </>
  )
}

/* ------------------------------------------------------------------ */
/* hello to whoever opens devtools                                    */
/* ------------------------------------------------------------------ */

export function greetConsole() {
  const fmt: string[] = []
  const styles: string[] = []
  for (const row of AVATAR) {
    for (const [text, color] of row) {
      fmt.push('%c' + text.replace(/%/g, '%%'))
      styles.push(
        `color:${color || 'transparent'};font-family:monospace;font-weight:700;line-height:1.1`
      )
    }
    fmt.push('\n')
  }
  console.log(fmt.join(''), ...styles)
  console.log(
    '%cHi, fellow dev.%c\nSource: https://github.com/toanbku/blog\nTry `curl -L toanbku.com` in your real terminal.',
    `color:${ACCENT};font-size:14px;font-weight:700`,
    'color:inherit'
  )
}

/* ------------------------------------------------------------------ */
/* the dance video, played full screen. any key / tap exits           */
/* ------------------------------------------------------------------ */

export function Video({ onExit }: { onExit: () => void }) {
  const [i, setI] = useState(0)
  const [size, setSize] = useState(12)

  useEffect(() => {
    // Iosevka is narrow: a cell is ~0.5em wide; rows are 1em so braille dots stay square
    const fit = () =>
      setSize(
        Math.max(
          6,
          Math.min(22, window.innerWidth / (COLS * 0.52), (window.innerHeight - 60) / ROWS)
        )
      )
    const tick = setInterval(() => setI((n) => n + 1), 1000 / FPS)
    const exit = (e: Event) => {
      e.preventDefault()
      onExit()
    }
    const arm = setTimeout(() => {
      fit()
      window.addEventListener('keydown', exit)
      window.addEventListener('pointerdown', exit)
    }, 0)
    window.addEventListener('resize', fit)
    return () => {
      clearInterval(tick)
      clearTimeout(arm)
      window.removeEventListener('resize', fit)
      window.removeEventListener('keydown', exit)
      window.removeEventListener('pointerdown', exit)
    }
  }, [onExit])

  const frame = danceFrame(i)
  return (
    <div className='overlay video' role='img' aria-label='Two ASCII kittens dancing'>
      <pre style={{ fontSize: size }}>
        {frame.map((row, y) => (
          <span key={y}>
            {row.map(([text, color], x) =>
              color ? (
                <span key={x} style={{ color }}>
                  {text}
                </span>
              ) : (
                text
              )
            )}
            {'\n'}
          </span>
        ))}
      </pre>
      <p className='overlay-hint'>
        dance.ascii · {String(Math.floor(i / FPS / 60)).padStart(2, '0')}:
        {String(Math.floor(i / FPS) % 60).padStart(2, '0')} · any key to exit
      </p>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* snake: arrows / wasd / hjkl, swipe on phones, esc quits            */
/* ------------------------------------------------------------------ */

const SW = 24
const SH = 16
const PINK = '#f2a0b2'

type Pt = [number, number]
type Game = {
  snake: Pt[]
  dir: Pt
  queue: Pt[]
  food: Pt | null
  score: number
  best: number
  state: 'ready' | 'play' | 'over'
}

const TURNS: Record<string, Pt> = {
  ArrowUp: [0, -1],
  w: [0, -1],
  k: [0, -1],
  ArrowDown: [0, 1],
  s: [0, 1],
  j: [0, 1],
  ArrowLeft: [-1, 0],
  a: [-1, 0],
  h: [-1, 0],
  ArrowRight: [1, 0],
  d: [1, 0],
  l: [1, 0]
}

const BODY = ['#e6e1d6', '#c9c3b6', '#aaa499', '#8f897e']

function placeFood(snake: Pt[]): Pt | null {
  const free: Pt[] = []
  for (let y = 0; y < SH; y++)
    for (let x = 0; x < SW; x++)
      if (!snake.some(([sx, sy]) => sx === x && sy === y)) free.push([x, y])
  return free.length ? free[Math.floor(Math.random() * free.length)] : null
}

function newGame(best: number): Game {
  const snake: Pt[] = [
    [6, 8],
    [5, 8],
    [4, 8]
  ]
  return { snake, dir: [1, 0], queue: [], food: placeFood(snake), score: 0, best, state: 'ready' }
}

function readBest() {
  try {
    return Number(localStorage.getItem('snake-best')) || 0
  } catch {
    return 0
  }
}

export function Snake({ onExit }: { onExit: () => void }) {
  const [view, setView] = useState<Game | null>(null)
  const [size, setSize] = useState(14)

  useEffect(() => {
    let g = newGame(0)
    const draw = () => setView({ ...g, snake: [...g.snake] })
    let timer: ReturnType<typeof setTimeout> | undefined

    const step = () => {
      if (g.state === 'play') {
        g.dir = g.queue.shift() ?? g.dir
        const [hx, hy] = g.snake[0]
        const nx = hx + g.dir[0]
        const ny = hy + g.dir[1]
        const ate = !!g.food && nx === g.food[0] && ny === g.food[1]
        const body = ate ? g.snake : g.snake.slice(0, -1)
        if (
          nx < 0 ||
          ny < 0 ||
          nx >= SW ||
          ny >= SH ||
          body.some(([x, y]) => x === nx && y === ny)
        ) {
          g.state = 'over'
          sfx.crash()
          if (g.score > g.best) {
            g.best = g.score
            try {
              localStorage.setItem('snake-best', String(g.best))
            } catch {}
          }
        } else {
          g.snake = [[nx, ny], ...body]
          if (ate) {
            sfx.eat()
            g.score++
            g.food = placeFood(g.snake)
            if (!g.food) g.state = 'over'
          }
        }
        draw()
      }
      timer = setTimeout(step, Math.max(55, 130 - g.score * 3))
    }

    const start = () => {
      if (g.state === 'over') g = newGame(g.best)
      g.state = 'play'
      draw()
    }

    const turn = (d: Pt) => {
      if (g.state === 'over') return
      const last = g.queue[g.queue.length - 1] ?? g.dir
      if (d[0] === -last[0] && d[1] === -last[1]) return // no reversing into yourself
      if (d[0] !== last[0] || d[1] !== last[1]) {
        if (g.queue.length < 3) g.queue.push(d)
      }
      if (g.state === 'ready') start()
    }

    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (key === 'Escape' || key === 'q') {
        e.preventDefault()
        return onExit()
      }
      if (TURNS[key]) {
        e.preventDefault()
        return turn(TURNS[key])
      }
      if (key === ' ' || key === 'Enter') {
        e.preventDefault()
        if (g.state !== 'play') start()
      }
    }

    let from: Pt | null = null
    const onDown = (e: PointerEvent) => {
      if ((e.target as Element).closest('button')) return
      from = [e.clientX, e.clientY]
    }
    const onUp = (e: PointerEvent) => {
      if (!from) return
      const dx = e.clientX - from[0]
      const dy = e.clientY - from[1]
      from = null
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) {
        if (g.state !== 'play') start()
        return
      }
      turn(Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)])
    }

    // board is (SW*2 + 2) chars wide; Iosevka cells are ~0.52em
    const fit = () =>
      setSize(
        Math.max(
          8,
          Math.min(
            24,
            (window.innerWidth - 24) / ((SW * 2 + 2) * 0.52),
            (window.innerHeight - 120) / (SH + 4)
          )
        )
      )

    // wait a tick, or the Enter that launched us starts the game right away
    const arm = setTimeout(() => {
      g = newGame(readBest())
      fit()
      draw()
      window.addEventListener('keydown', onKey)
      window.addEventListener('pointerdown', onDown)
      window.addEventListener('pointerup', onUp)
      timer = setTimeout(step, 130)
    }, 0)
    window.addEventListener('resize', fit)
    return () => {
      clearTimeout(arm)
      clearTimeout(timer)
      window.removeEventListener('resize', fit)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [onExit])

  const g = view
  if (!g) return <div className='overlay snake' />

  const cells = new Map<string, [string, string]>()
  g.snake.forEach(([x, y], i) =>
    cells.set(`${x},${y}`, [
      '██',
      i === 0 ? ACCENT : BODY[Math.min(BODY.length - 1, Math.floor((i / g.snake.length) * 4))]
    ])
  )
  if (g.food) cells.set(`${g.food[0]},${g.food[1]}`, ['██', PINK])

  const message =
    g.state === 'ready'
      ? 'arrow keys, wasd or hjkl to start · swipe on a phone'
      : g.state === 'over'
        ? g.food
          ? `game over · ${g.score} eaten · space or tap to retry`
          : 'you filled the board. respect.'
        : ' '

  return (
    <div className='overlay snake'>
      <div>
        <pre style={{ fontSize: size }}>
          <span className='dim'>snake </span>
          <span className='b'>{g.score}</span>
          <span className='dim'> · best {Math.max(g.best, g.score)}</span>
          {'\n'}
          <span className='dim'>{'┌' + '─'.repeat(SW * 2) + '┐'}</span>
          {'\n'}
          {Array.from({ length: SH }, (_, y) => (
            <span key={y}>
              <span className='dim'>│</span>
              {Array.from({ length: SW }, (_, x) => {
                const c = cells.get(`${x},${y}`)
                return c ? (
                  <span
                    key={x}
                    style={{ color: c[1] }}
                    className={c[1] === PINK ? 'food' : undefined}
                  >
                    {c[0]}
                  </span>
                ) : (
                  '  '
                )
              })}
              <span className='dim'>│</span>
              {'\n'}
            </span>
          ))}
          <span className='dim'>{'└' + '─'.repeat(SW * 2) + '┘'}</span>
          {'\n'}
          <span className={g.state === 'over' ? 'b' : 'dim'}>{message}</span>
        </pre>
      </div>
      <p className='overlay-hint'>
        <SoundToggle /> · esc to quit ·{' '}
        <button type='button' className='quit' onClick={onExit}>
          quit
        </button>
      </p>
    </div>
  )
}
