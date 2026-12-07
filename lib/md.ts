// A deliberately small markdown reader for the articles: headings, paragraphs, lists,
// quotes, code, rules, and ```figure blocks (ASCII illustrations with a caption).
// It returns plain data so the same article can render on its own page and in the terminal.

export type Block =
  | { t: 'h2' | 'h3'; text: string; id: string }
  | { t: 'p' | 'quote'; text: string }
  | { t: 'ul' | 'ol'; items: string[] }
  | { t: 'figure'; art: string; caption: string }
  | { t: 'code'; code: string }
  | { t: 'hr' }

export function parseMd(src: string): Block[] {
  const lines = src.replace(/\r\n/g, '\n').split('\n')
  const blocks: Block[] = []
  const ids = new Set<string>()
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    if (!line.trim()) {
      i++
      continue
    }

    const fence = /^```(\w*)\s*(.*)$/.exec(line)
    if (fence) {
      const body: string[] = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) body.push(lines[i++])
      i++
      blocks.push(
        fence[1] === 'figure'
          ? { t: 'figure', art: body.join('\n'), caption: fence[2].trim() }
          : { t: 'code', code: body.join('\n') }
      )
      continue
    }

    if (/^---+\s*$/.test(line)) {
      blocks.push({ t: 'hr' })
      i++
      continue
    }

    const heading = /^(#{2,3})\s+(.*)$/.exec(line)
    if (heading) {
      const text = heading[2].trim()
      let id = slugify(plain(text))
      for (let n = 2; ids.has(id); n++) id = `${slugify(plain(text))}-${n}`
      ids.add(id)
      blocks.push({ t: heading[1].length === 2 ? 'h2' : 'h3', text, id })
      i++
      continue
    }

    if (/^>\s?/.test(line)) {
      const body: string[] = []
      while (i < lines.length && /^>\s?/.test(lines[i])) body.push(lines[i++].replace(/^>\s?/, ''))
      blocks.push({ t: 'quote', text: body.join(' ').trim() })
      continue
    }

    const bullet = /^\s*([-*]|\d+\.)\s+/
    if (bullet.test(line)) {
      const ordered = /^\s*\d+\./.test(line)
      const items: string[] = []
      while (i < lines.length && bullet.test(lines[i])) {
        let item = lines[i++].replace(bullet, '')
        // continuation lines, indented
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !bullet.test(lines[i]))
          item += ' ' + lines[i++].trim()
        items.push(item.trim())
      }
      blocks.push({ t: ordered ? 'ol' : 'ul', items })
      continue
    }

    const body: string[] = []
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(```|#{2,3}\s|>|---+\s*$)/.test(lines[i]) &&
      !bullet.test(lines[i])
    )
      body.push(lines[i++].trim())
    blocks.push({ t: 'p', text: body.join(' ') })
  }

  return blocks
}

export type Inline =
  { t: 'text' | 'b' | 'i' | 'code'; text: string } | { t: 'link'; text: string; href: string }

// **bold**, *italic*, `code`, [label](https://…)
export function parseInline(text: string): Inline[] {
  const out: Inline[] = []
  const re = /(\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\))/g
  let last = 0
  for (const m of text.matchAll(re)) {
    if (m.index > last) out.push({ t: 'text', text: text.slice(last, m.index) })
    if (m[2]) out.push({ t: 'b', text: m[2] })
    else if (m[3]) out.push({ t: 'i', text: m[3] })
    else if (m[4]) out.push({ t: 'code', text: m[4] })
    else out.push({ t: 'link', text: m[5], href: m[6] })
    last = m.index + m[0].length
  }
  if (last < text.length) out.push({ t: 'text', text: text.slice(last) })
  return out
}

const slugify = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'section'

export type TocItem = { id: string; text: string; level: 2 | 3 }

// headings, for the article's table of contents
export const toc = (blocks: Block[]): TocItem[] =>
  blocks.flatMap((b) =>
    b.t === 'h2' || b.t === 'h3'
      ? [{ id: b.id, text: plain(b.text), level: b.t === 'h2' ? 2 : 3 } as TocItem]
      : []
  )

export const plain = (text: string) =>
  parseInline(text)
    .map((x) => x.text)
    .join('')

// Vietnamese is counted per syllable, so it gets its own pace
const WPM = { en: 220, vi: 250 } as const

export const readingMinutes = (blocks: Block[], lang: keyof typeof WPM = 'en') => {
  const words = blocks
    .map((b) =>
      'text' in b ? b.text : 'items' in b ? b.items.join(' ') : 'caption' in b ? b.caption : ''
    )
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length
  return Math.max(1, Math.round(words / WPM[lang]))
}
