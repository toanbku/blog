'use client'

import { useEffect, useRef, useState } from 'react'
import { AVATAR } from '@/lib/avatar'
import { BORN, projects } from '@/lib/content'
import { COLS, FPS, ROWS, danceFrames } from '@/lib/dance'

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
    at(500, () =>
      add({
        text: 'Kernel panic - not syncing: VFS: unable to mount root fs on unknown-block(0,0)',
        tone: 'panic'
      })
    )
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
      if (step === CHARGE.length - 1) {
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
  const [frames] = useState(danceFrames)
  const [i, setI] = useState(0)
  const [size, setSize] = useState(12)

  useEffect(() => {
    // Iosevka is narrow: a cell is ~0.5em wide and 1.1em tall
    const fit = () =>
      setSize(
        Math.max(
          6,
          Math.min(22, window.innerWidth / (COLS * 0.52), (window.innerHeight - 60) / (ROWS * 1.12))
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

  const frame = frames[i % frames.length]
  return (
    <div className='overlay video' role='img' aria-label='ASCII avatar dancing'>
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
