import Terminal from '@/components/Terminal'
import { articleMeta } from '@/lib/articles'

export default function Home() {
  return <Terminal articles={articleMeta()} />
}
