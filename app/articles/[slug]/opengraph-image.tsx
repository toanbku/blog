import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { getArticle } from '@/lib/articles'

export const alt = 'An article on toanbku.com'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const BG = '#0e0e0d'
const FG = '#e6e1d6'
const DIM = '#7d786e'
const ACCENT = '#f2c94c'

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const a = getArticle(slug)
  const mono = await readFile(join(process.cwd(), 'public/fonts/geist-mono-500.ttf'))

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        background: BG,
        color: FG,
        fontFamily: 'Mono'
      }}
    >
      <div style={{ display: 'flex', fontSize: 30, color: DIM }}>
        guest@toanbku&nbsp;<span style={{ color: ACCENT }}>~</span>&nbsp;$ cat articles/
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div style={{ display: 'flex', fontSize: 68, lineHeight: 1.15 }}>{a?.title ?? slug}</div>
        {a?.summary && (
          <div style={{ display: 'flex', fontSize: 28, lineHeight: 1.4, color: DIM }}>
            {a.summary}
          </div>
        )}
      </div>
      <div style={{ display: 'flex', fontSize: 28 }}>
        <span style={{ color: ACCENT }}>Toan Ho</span>
        <span style={{ color: DIM }}>&nbsp;· toanbku.com</span>
      </div>
    </div>,
    { ...size, fonts: [{ name: 'Mono', data: mono, style: 'normal', weight: 500 }] }
  )
}
