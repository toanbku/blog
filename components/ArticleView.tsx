import type { Metadata } from 'next'
import Link from 'next/link'
import { Prose } from '@/components/Prose'
import { Radio } from '@/components/Radio'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Toc } from '@/components/Toc'
import type { Article, Lang } from '@/lib/articles'
import { toc } from '@/lib/md'

// One article page, in either language. English lives at /articles/<slug>,
// a translation at /articles/<slug>/<lang>.

export const articlePath = (slug: string, lang: Lang) =>
  lang === 'en' ? `/articles/${slug}` : `/articles/${slug}/${lang}`

const T = {
  en: {
    locale: 'en-US',
    read: 'min read',
    all: '← all articles',
    curl: 'or try',
    switch: 'Language',
    toc: { contents: 'contents', intro: 'intro', sections: 'sections' }
  },
  vi: {
    locale: 'vi-VN',
    read: 'phút đọc',
    all: '← tất cả bài viết',
    curl: 'hoặc thử',
    switch: 'Ngôn ngữ',
    toc: { contents: 'mục lục', intro: 'mở đầu', sections: 'phần' }
  }
} as const

const NAME: Record<Lang, string> = { en: 'English', vi: 'Tiếng Việt' }

// small hand-drawn flags, so they look the same on every OS (emoji flags don't on Windows)
function Flag({ lang }: { lang: Lang }) {
  if (lang === 'vi')
    return (
      <svg className='flag' viewBox='0 0 30 20' aria-hidden>
        <rect width='30' height='20' fill='#da251d' />
        <polygon
          fill='#ffcd00'
          points='15,4 16.76,9.57 22.6,9.53 17.85,12.93 19.7,18.47 15,15 10.3,18.47 12.15,12.93 7.4,9.53 13.24,9.57'
        />
      </svg>
    )
  return (
    <svg className='flag' viewBox='0 0 30 20' aria-hidden>
      <rect width='30' height='20' fill='#fff' />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={(i * 20) / 13} width='30' height={20 / 13} fill='#b22234' />
      ))}
      <rect width='13' height={(20 / 13) * 7} fill='#3c3b6e' />
    </svg>
  )
}

export function articleMetadata(a: Article): Metadata {
  const url = articlePath(a.slug, a.lang)
  return {
    title: `${a.title} — Toan Ho`,
    description: a.summary,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(a.langs.map((l) => [l, articlePath(a.slug, l)]))
    },
    openGraph: {
      title: a.title,
      description: a.summary,
      url,
      type: 'article',
      locale: a.lang === 'vi' ? 'vi_VN' : 'en_US',
      publishedTime: a.date,
      authors: ['Toan Ho']
    }
  }
}

export function ArticleView({ a }: { a: Article }) {
  const t = T[a.lang]
  const date = new Date(a.date).toLocaleDateString(t.locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <main className='page' lang={a.lang}>
      <nav className='bar'>
        <Link href='/'>~/blog</Link>
        <span className='bar-end'>
          <Link href='/articles' className='dim'>
            articles/
          </Link>
          <ThemeToggle />
        </span>
      </nav>
      <article id='top' className='article'>
        <p className='dim crumb'>
          $ cat articles/{a.slug}
          {a.lang === 'en' ? '' : `.${a.lang}`}.md
        </p>
        <h1 className='page-title'>{a.title}</h1>
        <p className='dim meta'>
          Toan Ho · <time dateTime={a.date}>{date}</time> · {a.minutes} {t.read}
        </p>
        {a.langs.length > 1 && (
          <nav className='langs' aria-label={t.switch}>
            {a.langs.map((l) => {
              const inner = (
                <>
                  <Flag lang={l} />
                  <span>{NAME[l]}</span>
                </>
              )
              return l === a.lang ? (
                <span key={l} className='on' aria-current='page' lang={l}>
                  {inner}
                </span>
              ) : (
                <Link key={l} href={articlePath(a.slug, l)} hrefLang={l} lang={l}>
                  {inner}
                </Link>
              )
            })}
          </nav>
        )}
        <div className='toc-wrap'>
          <Toc items={toc(a.blocks)} labels={t.toc} />
        </div>
        <div className='radio-wrap'>
          <Radio />
        </div>
        <Prose blocks={a.blocks} />
      </article>
      <footer className='page-foot dim'>
        <Link href='/articles'>{t.all}</Link>
        <span>
          {t.curl} <code>curl -L toanbku.com</code>
        </span>
      </footer>
    </main>
  )
}
