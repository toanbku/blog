import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { type Lang, getArticle } from '@/lib/articles'

export const alt = 'An article by Toan Ho on toanbku.com'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const BG = '#0e0e0d'
const FG = '#e6e1d6'
const DIM = '#7d786e'
const ACCENT = '#f2c94c'
const LINE = '#262522'

const fmt = (d: string, lang: Lang) =>
  new Date(d).toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return articleImage((await params).slug, 'en')
}

export async function articleImage(slug: string, lang: Lang) {
  const a = getArticle(slug, lang)
  const [mono, avatar] = await Promise.all([
    readFile(join(process.cwd(), 'public/fonts/geist-mono-500.ttf')),
    readFile(join(process.cwd(), 'public/avatar.png'))
  ])
  const title = a?.title ?? slug
  const big = title.length < 48

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '56px 80px',
        background: BG,
        color: FG,
        fontFamily: 'Mono'
      }}
    >
      <div style={{ display: 'flex', fontSize: 26, color: DIM }}>
        <span style={{ color: ACCENT }}>~/</span>articles
        {a && (
          <span>
            &nbsp;· {a.minutes} {lang === 'vi' ? 'phút đọc' : 'min read'}
          </span>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          fontSize: big ? 76 : 60,
          lineHeight: 1.12,
          letterSpacing: -1,
          maxWidth: 1040
        }}
      >
        {title}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 32,
          paddingTop: 28,
          borderTop: `2px solid ${LINE}`
        }}
      >
        <img
          src={`data:image/png;base64,${avatar.toString('base64')}`}
          width={140}
          height={140}
          style={{ borderRadius: 70, background: '#fff', border: `3px solid ${ACCENT}` }}
          alt=''
        />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', fontSize: 42, color: FG }}>Toan Ho</div>
          <div style={{ display: 'flex', fontSize: 24, color: DIM }}>
            toanbku.com{a?.date ? ` · ${fmt(a.date, lang)}` : ''}
          </div>
        </div>
      </div>
    </div>,
    { ...size, fonts: [{ name: 'Mono', data: mono, style: 'normal', weight: 500 }] }
  )
}
