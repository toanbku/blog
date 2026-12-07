'use client'

import { useState, useSyncExternalStore } from 'react'

// Background music for reading: a few 24/7 YouTube radio streams, embedded with the
// channels' own players. Nothing plays until the reader presses play.

type Station = { id: string; label: string; video: string; title: string; by: string }

const STATIONS: Station[] = [
  {
    id: 'jazz',
    label: 'jazz',
    video: 'Dx5qFachd3A',
    title: 'Relaxing Jazz Piano Radio',
    by: 'Cafe Music BGM channel'
  },
  {
    id: 'classical',
    label: 'classical',
    video: 'jXAEIWcGXwE',
    title: 'classical music radio',
    by: 'Lofi Girl'
  },
  {
    id: 'lofi',
    label: 'lofi',
    video: 'rFZHOHl-L8A',
    title: 'lofi hip hop radio',
    by: 'Lofi Girl'
  },
  {
    id: 'chillhop',
    label: 'chillhop',
    video: '5yx6BWlEVcY',
    title: 'Chillhop Radio',
    by: 'Chillhop Music'
  },
  {
    id: 'rain',
    label: 'rainy jazz',
    video: 'DSGyEsJ17cI',
    title: 'Rainy Jazz & Bossa Nova Radio',
    by: 'Cafe Music BGM channel'
  }
]

// remember the last station, per reader
const KEY = 'radio-station'
const listeners = new Set<() => void>()
const readStation = () => {
  try {
    return localStorage.getItem(KEY) ?? STATIONS[0].id
  } catch {
    return STATIONS[0].id
  }
}
const writeStation = (id: string) => {
  try {
    localStorage.setItem(KEY, id)
  } catch {}
  listeners.forEach((l) => l())
}
const subscribe = (l: () => void) => {
  listeners.add(l)
  window.addEventListener('storage', l)
  return () => {
    listeners.delete(l)
    window.removeEventListener('storage', l)
  }
}

function Eq() {
  return (
    <span className='eq' aria-hidden>
      <i />
      <i />
      <i />
      <i />
    </span>
  )
}

export function Radio() {
  const stationId = useSyncExternalStore(subscribe, readStation, () => STATIONS[0].id)
  const station = STATIONS.find((s) => s.id === stationId) ?? STATIONS[0]
  const [playing, setPlaying] = useState(false)
  const [open, setOpen] = useState(false)

  return (
    <aside className={['radio', open ? 'open' : '', playing ? 'playing' : ''].join(' ')}>
      <button
        type='button'
        className='radio-pill'
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        {playing ? <Eq /> : <span className='note'>~</span>}
        {playing ? station.label : 'radio'}
      </button>

      <div className='radio-panel'>
        <p className='radio-head'>
          <span>## radio</span>
          {playing ? <Eq /> : <span className='dim'>off</span>}
        </p>

        <div className='radio-stations' role='radiogroup' aria-label='Station'>
          {STATIONS.map((s) => (
            <button
              key={s.id}
              type='button'
              role='radio'
              aria-checked={s.id === station.id}
              className={s.id === station.id ? 'on' : undefined}
              onClick={() => {
                writeStation(s.id)
                setPlaying(true)
              }}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className='radio-screen'>
          {playing ? (
            <iframe
              key={station.video}
              src={`https://www.youtube-nocookie.com/embed/${station.video}?autoplay=1&rel=0&playsinline=1`}
              title={`${station.title} by ${station.by}`}
              allow='autoplay; encrypted-media; picture-in-picture'
              allowFullScreen
            />
          ) : (
            <button type='button' className='radio-start' onClick={() => setPlaying(true)}>
              <span className='b'>[ play {station.label} ]</span>
              <span className='dim'>soft music while you read</span>
            </button>
          )}
        </div>

        <p className='radio-foot'>
          <span className='dim'>
            now:{' '}
            <a
              href={`https://www.youtube.com/watch?v=${station.video}`}
              target='_blank'
              rel='noopener noreferrer'
            >
              {station.title}
            </a>{' '}
            · {station.by}
          </span>
          {playing && (
            <button type='button' className='radio-stop' onClick={() => setPlaying(false)}>
              stop
            </button>
          )}
        </p>
      </div>
    </aside>
  )
}
