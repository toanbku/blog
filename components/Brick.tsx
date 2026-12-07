'use client'

import { useEffect, useRef, useState } from 'react'
import { GAMES, H, W, blank, drawMenu, type Btn, type Game } from '@/lib/brick'
import { setSound, sfx, soundOn } from '@/lib/sfx'

// The 4-button handheld: a yellow brick game with an LCD, a d-pad and one big button.
// Games A–E live in lib/brick.ts; this file is the case, the screen and the timing.

type View = {
  px: string // W*H of '0'/'1'
  preview: string // 16 of '0'/'1'
  score: number
  hi: number
  level: number
  letter: string
  paused: boolean
  sound: boolean
}

type Ctl = {
  press: (b: Btn) => void
  start: () => void
  reset: () => void
  sound: () => void
}

const readHi = (id: string) => {
  try {
    return Number(localStorage.getItem('brick-hi-' + id)) || 0
  } catch {
    return 0
  }
}

const pad6 = (n: number) => String(Math.min(n, 999999)).padStart(6, '0')

export function Brick({ onExit }: { onExit: () => void }) {
  const [v, setV] = useState<View | null>(null)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    type Mode = 'boot' | 'menu' | 'play' | 'pause' | 'dying'
    let mode: Mode = 'boot'
    let since = performance.now()
    let pick = 0
    let level = 1
    let game: Game | null = null
    let lastStep = 0
    let last = ''
    let raf = 0
    const his: Record<string, number> = {}
    const hiOf = (id: string) => (his[id] ??= readHi(id))

    const to = (m: Mode) => {
      mode = m
      since = performance.now()
    }

    const start = () => {
      if (mode === 'menu') {
        game = GAMES[pick].make(level)
        lastStep = performance.now()
        sfx.power()
        to('play')
      } else if (mode === 'play') to('pause')
      else if (mode === 'pause') {
        lastStep = performance.now()
        to('play')
      }
    }

    const press = (b: Btn) => {
      if (mode === 'menu') {
        if (b === 'left' || b === 'right') {
          pick = (pick + (b === 'left' ? GAMES.length - 1 : 1)) % GAMES.length
          sfx.move()
        } else if (b === 'up' || b === 'down') {
          level = Math.max(1, Math.min(9, level + (b === 'up' ? 1 : -1)))
          sfx.blip()
        } else start()
      } else if (mode === 'play' && game) {
        game.press(b)
        if (game.over) die()
      }
    }

    const keepHi = () => {
      if (!game) return
      const id = GAMES[pick].id
      if (game.score > hiOf(id)) {
        his[id] = game.score
        try {
          localStorage.setItem('brick-hi-' + id, String(game.score))
        } catch {}
      }
    }

    const die = () => {
      if (!game) return
      sfx.over()
      keepHi()
      to('dying')
    }

    const ctl: Ctl = {
      press,
      start,
      reset: () => {
        keepHi()
        game = null
        sfx.blip()
        to('menu')
      },
      sound: () => {
        setSound(!soundOn())
        if (soundOn()) sfx.blip()
        last = ''
      }
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const px = blank()
      const age = now - since

      if (mode === 'boot') {
        // fill from the bottom, then wipe from the top
        const rows = Math.floor(age / 22)
        if (rows < H) for (let y = H - rows; y < H; y++) px.fill(1, y * W, y * W + W)
        else if (rows < H * 2) px.fill(1, (rows - H) * W)
        else to('menu')
      } else if (mode === 'menu') {
        drawMenu(px, pick, now)
      } else if (game) {
        if (mode === 'play' && now - lastStep >= game.interval()) {
          lastStep = now
          game.step()
          if (game.over) die()
        }
        game.draw(px, now)
        if (mode === 'dying') {
          // curtain up, then down, then back to the menu
          const rows = Math.floor(Math.max(0, age - 500) / 30)
          if (rows < H) for (let y = H - rows; y < H; y++) px.fill(1, y * W, y * W + W)
          else if (rows < H * 2) {
            px.fill(0)
            px.fill(1, (rows - H) * W)
          } else {
            game = null
            to('menu')
          }
        }
      }

      const id = GAMES[pick].id
      const view: View = {
        px: px.join(''),
        preview: game?.preview?.().join('') ?? '0'.repeat(16),
        score: game?.score ?? 0,
        hi: Math.max(hiOf(id), game?.score ?? 0),
        level,
        letter: id,
        paused: mode === 'pause' && Math.floor(now / 400) % 2 === 0,
        sound: soundOn()
      }
      const key = JSON.stringify(view)
      if (key !== last) {
        last = key
        setV(view)
      }
    }

    const KEYS: Record<string, Btn> = {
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
      j: 'down',
      ' ': 'act',
      x: 'act',
      z: 'act'
    }
    const onKey = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      if (key === 'Escape') return onExit()
      if (key === 'Enter' || key === 'p') {
        e.preventDefault()
        return start()
      }
      if (key === 'r') return ctl.reset()
      if (key === 'm') return ctl.sound()
      if (KEYS[key]) {
        e.preventDefault()
        press(KEYS[key])
      }
    }

    // touch and mouse: buttons carry data-btn; moves repeat while held
    let repeat: ReturnType<typeof setTimeout> | undefined
    const stop = () => clearTimeout(repeat)
    const onDown = (e: PointerEvent) => {
      const el = (e.target as Element).closest<HTMLElement>('[data-btn]')
      if (!el) return
      e.preventDefault()
      const b = el.dataset.btn!
      if (b === 'start') return ctl.start()
      if (b === 'sound') return ctl.sound()
      if (b === 'reset') return ctl.reset()
      press(b as Btn)
      if (b === 'act' || b === 'up') return
      const again = (delay: number) => {
        repeat = setTimeout(() => {
          press(b as Btn)
          again(80)
        }, delay)
      }
      again(200)
    }
    const box = root.current!
    box.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', stop)
    window.addEventListener('pointercancel', stop)

    // wait a tick, or the Enter that launched us starts a game
    const arm = setTimeout(() => {
      sfx.power()
      to('boot')
      raf = requestAnimationFrame(frame)
      window.addEventListener('keydown', onKey)
    }, 0)
    return () => {
      clearTimeout(arm)
      cancelAnimationFrame(raf)
      window.removeEventListener('keydown', onKey)
      box.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', stop)
      window.removeEventListener('pointercancel', stop)
      stop()
    }
  }, [onExit])

  const px = v?.px ?? '0'.repeat(W * H)
  const preview = v?.preview ?? '0'.repeat(16)

  return (
    <div className='overlay brick' ref={root} onContextMenu={(e) => e.preventDefault()}>
      <div className='device'>
        <div className='bezel'>
          <div className='lcd' aria-label='brick game screen' role='img'>
            <div className='lcd-grid'>
              {[...px].map((c, i) => (
                <i key={i} className={c === '1' ? 'on' : undefined} />
              ))}
            </div>
            <div className='lcd-side'>
              <span className='lbl'>SCORE</span>
              <span className='num'>{pad6(v?.score ?? 0)}</span>
              <span className='lbl'>HI-SCORE</span>
              <span className='num'>{pad6(v?.hi ?? 0)}</span>
              <div className='lcd-mini'>
                {[...preview].map((c, i) => (
                  <i key={i} className={c === '1' ? 'on' : undefined} />
                ))}
              </div>
              <span className='lbl'>LEVEL</span>
              <span className='num'>{v?.level ?? 1}</span>
              <span className='lbl'>GAME</span>
              <span className='num'>{v?.letter ?? 'A'}</span>
              <span className={v?.paused ? 'flag on' : 'flag'}>PAUSE</span>
              <span className={v?.sound ? 'flag on' : 'flag'}>♪ SOUND</span>
            </div>
          </div>
          <div className='brand'>
            BRICK GAME <span>9999 in 1</span>
          </div>
        </div>

        <div className='small-keys'>
          {['start', 'sound', 'reset'].map((label) => (
            <label key={label}>
              <button type='button' aria-label={label} data-btn={label} />
              {label}
            </label>
          ))}
        </div>

        <div className='keys'>
          <div className='dpad'>
            <button type='button' className='k-up' aria-label='up' data-btn='up' />
            <button type='button' className='k-left' aria-label='left' data-btn='left' />
            <button type='button' className='k-right' aria-label='right' data-btn='right' />
            <button type='button' className='k-down' aria-label='down' data-btn='down' />
          </div>
          <label className='big'>
            <button type='button' aria-label='rotate / fire' data-btn='act' />
            rotate
          </label>
        </div>
      </div>
      <p className='overlay-hint'>
        <span className='kbd'>
          ← → pick · ↑ ↓ level · enter start · space big button · m sound · r reset · esc ·{' '}
        </span>
        <button type='button' className='quit' onClick={onExit}>
          quit
        </button>
      </p>
    </div>
  )
}
