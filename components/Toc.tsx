'use client'

import { useEffect, useState } from 'react'
import type { TocItem } from '@/lib/md'

// The article's agenda: a sticky column on wide screens, a fold-out list on phones.
// It lights up the section you're reading and shows how far down you are.

function useReading(items: TocItem[]) {
  const [active, setActive] = useState<string>('')
  const [pct, setPct] = useState(0)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const line = window.innerHeight * 0.3
      let current = ''
      for (const it of items) {
        const el = document.getElementById(it.id)
        if (el && el.getBoundingClientRect().top <= line) current = it.id
      }
      setActive(current)
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      setPct(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [items])

  return { active, pct }
}

type Labels = { contents: string; intro: string; sections: string }
const EN: Labels = { contents: 'contents', intro: 'intro', sections: 'sections' }

function List({ items, active, intro }: { items: TocItem[]; active: string; intro: string }) {
  let n = 0
  return (
    <ol>
      <li className={active === '' ? 'on' : undefined}>
        <a href='#top'>
          <span className='num'>00</span>
          {intro}
        </a>
      </li>
      {items.map((it) => {
        const num = it.level === 2 ? String(++n).padStart(2, '0') : ''
        return (
          <li
            key={it.id}
            className={[it.level === 3 ? 'sub' : '', active === it.id ? 'on' : '']
              .filter(Boolean)
              .join(' ')}
          >
            <a href={`#${it.id}`}>
              <span className='num'>{num || '··'}</span>
              {it.text}
            </a>
          </li>
        )
      })}
    </ol>
  )
}

export function Toc({ items, labels = EN }: { items: TocItem[]; labels?: Labels }) {
  const { active, pct } = useReading(items)
  const bar = Math.round(pct / 10)

  return (
    <>
      <nav className='toc-side' aria-label='Contents'>
        <p className='toc-head'>
          <span>## {labels.contents}</span>
          <span className='dim'>{pct}%</span>
        </p>
        <p className='toc-bar' aria-hidden>
          [{'#'.repeat(bar)}
          <span className='dim'>{'.'.repeat(10 - bar)}</span>]
        </p>
        <List items={items} active={active} intro={labels.intro} />
      </nav>
      <details className='toc-fold'>
        <summary>
          <span>{labels.contents}</span>
          <span className='dim'>
            {items.filter((i) => i.level === 2).length} {labels.sections}
          </span>
        </summary>
        <List items={items} active={active} intro={labels.intro} />
      </details>
    </>
  )
}
