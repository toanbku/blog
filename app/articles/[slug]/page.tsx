import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticleView, articleMetadata } from '@/components/ArticleView'
import { getArticle, getArticles } from '@/lib/articles'

export const dynamicParams = false

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({
  params
}: PageProps<'/articles/[slug]'>): Promise<Metadata> {
  const a = getArticle((await params).slug)
  return a ? articleMetadata(a) : {}
}

export default async function ArticlePage({ params }: PageProps<'/articles/[slug]'>) {
  const a = getArticle((await params).slug)
  if (!a) notFound()
  return <ArticleView a={a} />
}
