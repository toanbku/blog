// Tiny 8-bit sound kit on the Web Audio API: square/triangle beeps, a noise burst, and one
// original chiptune loop for `stack`. Nothing is loaded from the network. The audio context
// is created lazily on the first sound, which always follows a key press or tap.

const KEY = 'sound'

type Osc = 'square' | 'triangle' | 'sawtooth' | 'sine'

let ctx: AudioContext | null = null
let master: GainNode | null = null

export function soundOn() {
  try {
    return localStorage.getItem(KEY) !== 'off'
  } catch {
    return true
  }
}

export function setSound(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off')
  } catch {}
  if (!on) stopMusic()
}

function audio() {
  if (typeof window === 'undefined' || !soundOn()) return null
  if (!ctx) {
    const AC =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AC) return null
    ctx = new AC()
    master = ctx.createGain()
    master.gain.value = 0.16
    master.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') void ctx.resume()
  return ctx
}

function tone(
  freq: number,
  dur: number,
  {
    type = 'square',
    at = 0,
    vol = 1,
    slide
  }: { type?: Osc; at?: number; vol?: number; slide?: number } = {}
) {
  const c = audio()
  if (!c || !master) return
  const t = c.currentTime + at
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, t)
  if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + 0.006)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(master)
  o.start(t)
  o.stop(t + dur + 0.02)
}

function noise(dur: number, { at = 0, vol = 1, from = 3000, to = 120 } = {}) {
  const c = audio()
  if (!c || !master) return
  const t = c.currentTime + at
  const buf = c.createBuffer(1, Math.ceil(c.sampleRate * dur), c.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  const src = c.createBufferSource()
  src.buffer = buf
  const lp = c.createBiquadFilter()
  lp.type = 'lowpass'
  lp.frequency.setValueAtTime(from, t)
  lp.frequency.exponentialRampToValueAtTime(to, t + dur)
  const g = c.createGain()
  g.gain.setValueAtTime(vol, t)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  src.connect(lp).connect(g).connect(master)
  src.start(t)
}

const notes = (list: number[], step: number, opts: { type?: Osc; vol?: number } = {}) =>
  list.forEach((f, i) => tone(f, step * 1.4, { ...opts, at: i * step }))

export const sfx = {
  shoot: () => tone(900, 0.06, { slide: 240, vol: 0.35 }),
  hit: () => {
    noise(0.18, { vol: 0.6, from: 4000, to: 300 })
    tone(160, 0.12, { type: 'square', slide: 60, vol: 0.3 })
  },
  power: () => notes([262, 330, 392, 523, 659, 784], 0.05, { vol: 0.35 }),
  blip: () => tone(330, 0.03, { vol: 0.25 }),
  move: () => tone(196, 0.025, { vol: 0.25, type: 'triangle' }),
  rotate: () => tone(440, 0.05, { vol: 0.3, slide: 700 }),
  drop: () => tone(180, 0.09, { type: 'triangle', slide: 55, vol: 0.9 }),
  lock: () => tone(110, 0.05, { type: 'triangle', vol: 0.6 }),
  eat: () => notes([660, 990], 0.05, { vol: 0.45 }),
  flap: () => tone(320, 0.09, { slide: 640, vol: 0.4 }),
  point: () => notes([988, 1319], 0.05, { vol: 0.35 }),
  merge: (value: number) =>
    tone(130 * Math.log2(value), 0.07, { vol: 0.4, slide: 160 * Math.log2(value) }),
  clear: (lines: number) =>
    notes([523, 659, 784, 1047, 1319].slice(0, lines + 1), 0.06, { vol: 0.45 }),
  dig: () => tone(260, 0.04, { type: 'triangle', slide: 180, vol: 0.5 }),
  flag: () => notes([740, 988], 0.04, { type: 'triangle', vol: 0.5 }),
  key: () => tone(1600, 0.012, { vol: 0.1 }),
  typo: () => tone(110, 0.07, { type: 'sawtooth', vol: 0.25 }),
  crash: () => {
    noise(0.3, { vol: 0.7 })
    tone(220, 0.28, { type: 'sawtooth', slide: 55, vol: 0.35 })
  },
  boom: () => noise(0.9, { vol: 1, from: 2000, to: 60 }),
  over: () => notes([523, 392, 330, 262], 0.12, { vol: 0.4 }),
  win: () => notes([523, 659, 784, 1047, 784, 1047], 0.08, { vol: 0.4 }),
  charge: (step: number) =>
    tone(220 * 2 ** (step / 4), 0.3, { vol: 0.3, slide: 240 * 2 ** (step / 4) }),
  blast: () => {
    noise(1.1, { vol: 0.9, from: 5000, to: 200 })
    tone(880, 0.9, { type: 'sawtooth', slide: 110, vol: 0.3 })
  }
}

/* ------------------------------------------------------------------ */
/* an original chiptune loop, A minor, for stack                      */
/* ------------------------------------------------------------------ */

const hz = (n: string) => {
  const m = /^([A-G])(#?)(\d)$/.exec(n)!
  const semis = { C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 }[m[1]]! + (m[2] ? 1 : 0)
  return 440 * 2 ** (Number(m[3]) - 4 + semis / 12)
}

// eighth notes, '.' holds or rests
const LEAD = (
  'A4 . C5 E5 . D5 C5 B4 ' +
  'C5 . E5 A5 . G5 E5 D5 ' +
  'F5 . E5 D5 . C5 B4 C5 ' +
  'D5 . B4 G4 . A4 . . ' +
  'E5 . A5 G5 . E5 D5 C5 ' +
  'D5 . F5 E5 . D5 C5 B4 ' +
  'C5 . A4 B4 . C5 D5 E5 ' +
  'C5 . B4 . A4 . . .'
).split(' ')
const BASS = (
  'A2 A3 A2 A3 A2 A3 A2 A3 ' +
  'A2 A3 A2 A3 E2 E3 E2 E3 ' +
  'F2 F3 F2 F3 F2 F3 F2 F3 ' +
  'G2 G3 G2 G3 E2 E3 E2 E3 ' +
  'C3 C4 C3 C4 C3 C4 C3 C4 ' +
  'D3 D4 D3 D4 D3 D4 D3 D4 ' +
  'F2 F3 F2 F3 G2 G3 G2 G3 ' +
  'E2 E3 E2 E3 A2 A3 A2 A3'
).split(' ')

let music: ReturnType<typeof setInterval> | null = null
let step = 0
let nextAt = 0
let tempo = 150

export function setTempo(bpm: number) {
  tempo = bpm
}

export function startMusic() {
  const c = audio()
  if (!c || music) return
  step = 0
  nextAt = c.currentTime + 0.05
  // schedule a little ahead so timers jitter doesn't make the beat wobble
  music = setInterval(() => {
    const c = audio()
    if (!c) return stopMusic()
    const eighth = 30 / tempo
    while (nextAt < c.currentTime + 0.2) {
      const at = nextAt - c.currentTime
      const lead = LEAD[step % LEAD.length]
      if (lead !== '.') {
        let len = 1
        while (LEAD[(step + len) % LEAD.length] === '.' && len < 3) len++
        tone(hz(lead), eighth * len * 0.9, { at, vol: 0.18 })
      }
      tone(hz(BASS[step % BASS.length]), eighth * 0.8, { at, type: 'triangle', vol: 0.5 })
      nextAt += eighth
      step++
    }
  }, 50)
}

export function stopMusic() {
  if (music) clearInterval(music)
  music = null
}
