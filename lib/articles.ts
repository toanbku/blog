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
//
// A translation sits next to it as <slug>.<lang>.md (e.g. the-post.vi.md) and is served at
// /articles/<slug>/<lang>. Only English posts show up in lists, the terminal and curl.

export type Lang = 'en' | 'vi'
export const LANGS: Lang[] = ['en', 'vi']

export type Article = {
  slug: string
  title: string
  date: string
  summary: string
  minutes: number
  blocks: Block[]
  lang: Lang
  // other languages this post is available in
  langs: Lang[]
}

// what the home page terminal needs: everything but the body
export type ArticleMeta = Omit<Article, 'blocks'>

export const articleMeta = (): ArticleMeta[] =>
  getArticles().map((a) => ({ ...a, blocks: undefined }))

const DIR = join(process.cwd(), 'content/articles')

const isTranslation = (f: string) => /\.[a-z]{2}\.md$/.test(f)

function read(file: string): Article {
  const raw = readFileSync(join(DIR, file), 'utf8')
  const fm = /^---\n([\s\S]*?)\n---\n?/.exec(raw)
  const meta: Record<string, string> = {}
  for (const line of (fm?.[1] ?? '').split('\n')) {
    const m = /^(\w+):\s*(.*)$/.exec(line)
    if (m) meta[m[1]] = m[2].trim()
  }
  const blocks = parseMd(raw.slice(fm?.[0].length ?? 0))
  const m = /^(.*?)(?:\.([a-z]{2}))?\.md$/.exec(file)
  const slug = m?.[1] ?? file
  const lang = (m?.[2] ?? 'en') as Lang
  return {
    slug,
    lang,
    langs: LANGS.filter((l) => exists(slug, l)),
    title: meta.title ?? file,
    date: meta.date ?? '',
    summary: meta.summary ?? '',
    minutes: readingMinutes(blocks, lang),
    blocks
  }
}

const fileOf = (slug: string, lang: Lang) => (lang === 'en' ? `${slug}.md` : `${slug}.${lang}.md`)

function listFiles(): string[] {
  try {
    return readdirSync(DIR).filter((f) => f.endsWith('.md') && !f.startsWith('_'))
  } catch {
    return []
  }
}

const exists = (slug: string, lang: Lang) => listFiles().includes(fileOf(slug, lang))

// English posts, newest first
export function getArticles(): Article[] {
  return listFiles()
    .filter((f) => !isTranslation(f))
    .map(read)
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function getArticle(slug: string, lang: Lang = 'en'): Article | undefined {
  return exists(slug, lang) ? read(fileOf(slug, lang)) : undefined
}

export const translated = (lang: Lang) => getArticles().filter((a) => a.langs.includes(lang))
