import { articleImage } from '../opengraph-image'

export const alt = 'Bài viết của Toan Ho trên toanbku.com'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return articleImage((await params).slug, 'vi')
}
