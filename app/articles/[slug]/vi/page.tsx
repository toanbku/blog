import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticleView, articleMetadata } from '@/components/ArticleView'
import { getArticle, translated } from '@/lib/articles'

export const dynamicParams = false

export function generateStaticParams() {
  return translated('vi').map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({
  params
}: PageProps<'/articles/[slug]/vi'>): Promise<Metadata> {
  const a = getArticle((await params).slug, 'vi')
  return a ? articleMetadata(a) : {}
}

export default async function ArticleVi({ params }: PageProps<'/articles/[slug]/vi'>) {
  const a = getArticle((await params).slug, 'vi')
  if (!a) notFound()
  return <ArticleView a={a} />
}
