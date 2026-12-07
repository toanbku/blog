import type { Metadata } from 'next'
import Link from 'next/link'
import { ThemeToggle } from '@/components/ThemeToggle'
import { getArticles } from '@/lib/articles'

export const metadata: Metadata = {
  title: 'Articles — Toan Ho',
  description: 'Long-form thinking from Toan Ho.',
  alternates: { canonical: '/articles' }
}

const fmt = (d: string) =>
  new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })

export default function Articles() {
  const articles = getArticles()
  return (
    <main className='page'>
      <nav className='bar'>
        <Link href='/'>~/blog</Link>
        <span className='bar-end'>
          <span className='dim'>articles/</span>
          <ThemeToggle />
        </span>
      </nav>
      <p className='dim crumb'>$ ls -t articles/</p>
      <h1 className='page-title'>Articles</h1>
      <ul className='article-list'>
        {articles.map((a) => (
          <li key={a.slug}>
            <Link href={`/articles/${a.slug}`}>{a.title}</Link>
            <span className='dim'>
              {fmt(a.date)} · {a.minutes} min read
              {a.langs.includes('vi') && (
                <>
                  {' · '}
                  <Link href={`/articles/${a.slug}/vi`} hrefLang='vi'>
                    tiếng Việt
                  </Link>
                </>
              )}
            </span>
            <span>{a.summary}</span>
          </li>
        ))}
      </ul>
      {articles.length === 0 && <p className='dim'>Nothing here yet.</p>}
    </main>
  )
}
