import Terminal from '@/components/Terminal'
import { articleMeta } from '@/lib/articles'
import { recentCommits } from '@/lib/gitlog'

export default async function Home() {
  return <Terminal articles={articleMeta()} commits={await recentCommits()} />
}
