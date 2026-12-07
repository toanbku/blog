import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { type Block, parseMd, readingMinutes } from './md'

// Articles are markdown files in content/articles, with a small front matter:
//
//   ---
//   title: Why I stopped believing in licenses
//   date: 2026-12-07
//   summary: One line for the list and for link previews.
//   ---

export type Article = {
  slug: string
  title: string
  date: string
  summary: string
  minutes: number
  blocks: Block[]
}

// what the home page terminal needs: everything but the body
export type ArticleMeta = Omit<Article, 'blocks'>

export const articleMeta = (): ArticleMeta[] =>
  getArticles().map((a) => ({ ...a, blocks: undefined }))

const DIR = join(process.cwd(), 'content/articles')

function read(file: string): Article {
  const raw = readFileSync(join(DIR, file), 'utf8')
  const fm = /^---\n([\s\S]*?)\n---\n?/.exec(raw)
  const meta: Record<string, string> = {}
  for (const line of (fm?.[1] ?? '').split('\n')) {
    const m = /^(\w+):\s*(.*)$/.exec(line)
    if (m) meta[m[1]] = m[2].trim()
  }
  const blocks = parseMd(raw.slice(fm?.[0].length ?? 0))
  return {
    slug: file.replace(/\.md$/, ''),
    title: meta.title ?? file,
    date: meta.date ?? '',
    summary: meta.summary ?? '',
    minutes: readingMinutes(blocks),
    blocks
  }
}

export function getArticles(): Article[] {
  let files: string[] = []
  try {
    files = readdirSync(DIR).filter((f) => f.endsWith('.md') && !f.startsWith('_'))
  } catch {
    return []
  }
  return files.map(read).sort((a, b) => b.date.localeCompare(a.date))
}

export function getArticle(slug: string): Article | undefined {
  return getArticles().find((a) => a.slug === slug)
}
