import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Prose } from '@/components/Prose'
import { Radio } from '@/components/Radio'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Toc } from '@/components/Toc'
import { getArticle, getArticles } from '@/lib/articles'
import { toc } from '@/lib/md'

export const dynamicParams = false

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({
  params
}: PageProps<'/articles/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const a = getArticle(slug)
  if (!a) return {}
  return {
    title: `${a.title} — Toan Ho`,
    description: a.summary,
    alternates: { canonical: `/articles/${a.slug}` },
    openGraph: {
      title: a.title,
      description: a.summary,
      url: `/articles/${a.slug}`,
      type: 'article',
      publishedTime: a.date,
      authors: ['Toan Ho']
    }
  }
}

const fmt = (d: string) =>
  new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

export default async function ArticlePage({ params }: PageProps<'/articles/[slug]'>) {
  const { slug } = await params
  const a = getArticle(slug)
  if (!a) notFound()

  return (
    <main className='page'>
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
        <p className='dim crumb'>$ cat articles/{a.slug}.md</p>
        <h1 className='page-title'>{a.title}</h1>
        <p className='dim meta'>
          Toan Ho · <time dateTime={a.date}>{fmt(a.date)}</time> · {a.minutes} min read
        </p>
        <div className='toc-wrap'>
          <Toc items={toc(a.blocks)} />
        </div>
        <div className='radio-wrap'>
          <Radio />
        </div>
        <Prose blocks={a.blocks} />
      </article>
      <footer className='page-foot dim'>
        <Link href='/articles'>← all articles</Link>
        <span>
          or try <code>curl -L toanbku.com</code>
        </span>
      </footer>
    </main>
  )
}
