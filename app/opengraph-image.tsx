import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { AVATAR } from '@/lib/avatar'
import { BORN, projects } from '@/lib/content'

export const alt = 'Toan Ho, a terminal at toanbku.com'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const BG = '#0e0e0d'
const FG = '#e6e1d6'
const DIM = '#7d786e'
const ACCENT = '#f2c94c'

export default async function Image() {
  const mono = await readFile(join(process.cwd(), 'public/fonts/geist-mono-500.ttf'))
  const ship = projects[0]

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: 64,
        padding: '0 80px',
        background: BG,
        color: FG,
        fontFamily: 'Mono'
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', fontSize: 11.5, lineHeight: 1 }}>
        {AVATAR.map((row, i) => (
          <div key={i} style={{ display: 'flex', whiteSpace: 'pre', height: 12.5 }}>
            {row.map(([text, color], j) => (
              <span key={j} style={{ color: color || BG }}>
                {text}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', fontSize: 34, gap: 18 }}>
        <div style={{ display: 'flex', color: DIM }}>
          guest@toanbku&nbsp;<span style={{ color: ACCENT }}>~</span>&nbsp;$ whoami
        </div>
        <div style={{ display: 'flex', fontSize: 64, color: FG }}>Toan Ho.</div>
        <div style={{ display: 'flex', color: DIM }}>Born {BORN}.</div>
        {ship && (
          <div style={{ display: 'flex', marginTop: 24 }}>
            <span style={{ color: DIM }}>latest ship:&nbsp;</span>
            <span style={{ color: ACCENT }}>{ship.name}</span>
          </div>
        )}
      </div>
    </div>,
    { ...size, fonts: [{ name: 'Mono', data: mono, style: 'normal', weight: 500 }] }
  )
}
