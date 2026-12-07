'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { Cmd, RunCtx } from '@/components/Cmd'
import { Curl, EXTRA_COMMANDS, EXTRA_DOCS, runExtra } from '@/components/Shell'
import type { Commit } from '@/lib/gitlog'
import { Kamehameha, Matrix, Nuke, Snake, Video, greetConsole } from '@/components/Fun'
import { Brick } from '@/components/Brick'
import { Flap, Game2048, Mines, Stack, TypeTest } from '@/components/Games'
import { setSound, sfx, soundOn } from '@/lib/sfx'
import { getTheme, setTheme } from '@/lib/theme'
import { ThemeToggle } from '@/components/ThemeToggle'
import type { ArticleMeta } from '@/lib/articles'
import { AVATAR } from '@/lib/avatar'
import { type Track, BORN, music, projects, quotes, socials, travel } from '@/lib/content'

/* ------------------------------------------------------------------ */
/* tiny fake filesystem, built from the public content                */
/* ------------------------------------------------------------------ */

// `mine` marks what the visitor made with mkdir / touch / echo >: theirs to delete, gone on reload
type File = { kind: 'file'; read: () => ReactNode; mine?: boolean; text?: string }
type Dir = { kind: 'dir'; children: Record<string, Node>; mine?: boolean }
type Node = File | Dir

/** Copy-on-write: a new root with `node` at `path` (or removed, when node is null). */
function put(root: Dir, path: string, node: Node | null): Dir {
  const parts = path.split('/').filter(Boolean)
  const rec = (d: Dir, i: number): Dir => {
    const name = parts[i]
    const children = { ...d.children }
    if (i === parts.length - 1) {
      if (node) children[name] = node
      else delete children[name]
    } else children[name] = rec(children[name] as Dir, i + 1)
    return { ...d, children }
  }
  return rec(root, 0)
}

const userFile = (text: string): File => ({ kind: 'file', mine: true, text, read: () => text })

const slug = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'untitled'

const pick = <T,>(xs: readonly T[]) => xs[Math.floor(Math.random() * xs.length)]

const LINKS: Record<string, string> = {
  ...Object.fromEntries(socials.map((s) => [s.label.toLowerCase(), s.href])),
  ...Object.fromEntries(projects.map((p) => [slug(p.name), p.url]))
}

const allPress = projects.flatMap((p) => p.press.map((x) => ({ ...x, project: p.name })))

function buildFs(articles: ArticleMeta[]): Dir {
  return {
    kind: 'dir',
    children: {
      README: { kind: 'file', read: () => readme(articles[0]) },
      articles: {
        kind: 'dir',
        children: Object.fromEntries(
          articles.map((a) => [
            `${a.slug}.md`,
            { kind: 'file', read: () => articleCard(a) } as Node
          ])
        )
      },
      projects: {
        kind: 'dir',
        children: Object.fromEntries(
          projects.map((p) => [p.file, { kind: 'file', read: () => projectCard(p) } as Node])
        )
      },
      'travel.log': { kind: 'file', read: traceroute },
      videos: {
        kind: 'dir',
        children: {
          'dance.ascii': {
            kind: 'file',
            read: () => (
              <>
                <span className='dim'>binary-ish file. </span>
                <Cmd run='watch dance' />
              </>
            )
          }
        }
      },
      'links.txt': { kind: 'file', read: linkList }
    }
  }
}

/* ------------------------------------------------------------------ */
/* clickable command, so the whole thing works without a keyboard    */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* command output                                                     */
/* ------------------------------------------------------------------ */

const winner = projects.find((p) => p.award)

function traceroute() {
  const hops = [
    { ...travel.home, note: 'home', ms: '0.4 ms' },
    ...travel.visited.map((v) => ({ ...v, note: v.place, ms: '38.2 ms' })),
    ...travel.next.map((n) => ({ ...n, note: 'next stop', ms: '* * *' }))
  ]
  return (
    <>
      <span className='dim'>traceroute to the world, {hops.length} hops so far</span>
      {'\n'}
      {hops.map((h, i) => (
        <span key={h.code}>
          <span className='dim'>{String(i + 1).padStart(2)}</span>
          {'  '}
          <span className='hash'>{h.code}</span>
          {'  '}
          {h.country.padEnd(9)} <span className='dim'>{h.note.padEnd(10)}</span>{' '}
          {h.ms === '* * *' ? (
            <span className='hash'>{h.ms}</span>
          ) : (
            <span className='dim'>{h.ms}</span>
          )}
          {'\n'}
        </span>
      ))}
      {'\n'}
      <span className='dim'>
        {1 + travel.visited.length} countries so far, {travel.next.map((n) => n.country).join(', ')}{' '}
        loading…
      </span>
    </>
  )
}

const articleUrl = (a: ArticleMeta) => `/articles/${a.slug}`

function articleCard(a: ArticleMeta) {
  return (
    <>
      <span className='b'># {a.title}</span>
      {'\n'}
      <span className='dim'>
        {a.date} · {a.minutes} min read
      </span>
      {'\n'}
      {a.summary}
      {'\n\n'}
      <a href={articleUrl(a)}>read it →</a>
    </>
  )
}

function articleList(articles: ArticleMeta[]) {
  if (!articles.length) return <span className='dim'>no articles yet.</span>
  return (
    <>
      {articles.map((a) => (
        <span key={a.slug}>
          <span className='dim'>{a.date}</span> <a href={articleUrl(a)}>{a.title}</a>
          {'\n'}
          <span className='dim'>
            {'           '}
            {a.minutes} min ·{' '}
          </span>
          <Cmd run={`read ${a.slug}`}>read {a.slug}</Cmd>
          {'\n'}
        </span>
      ))}
    </>
  )
}

function readme(latest?: ArticleMeta) {
  return (
    <>
      <span className='b'>toanbku.com</span>
      {latest && (
        <>
          {'\n\n'}
          <span className='dim'>latest article:</span>{' '}
          <a href={articleUrl(latest)}>{latest.title}</a>
        </>
      )}
      {projects.length > 0 && (
        <>
          {'\n\n'}
          <span className='dim'>latest ship:</span>{' '}
          <Cmd run={`cat projects/${projects[0].file}`}>{projects[0].name}</Cmd>
          {' · '}
          {projects[0].tagline}
          {'\n'}
          <span className='dim'>featured in:</span>{' '}
          {projects[0].press.map((x) => x.outlet).join(', ')}
        </>
      )}
      {winner && (
        <>
          {'\n'}
          <span className='dim'>latest win:</span>{' '}
          <Cmd run={`cat projects/${winner.file}`}>{winner.name}</Cmd>
          {' · '}
          {winner.award}
        </>
      )}
      {'\n\n'}Start with <Cmd run='whoami' />, <Cmd run='projects' />, <Cmd run='articles' /> or{' '}
      <Cmd run='help' />.
    </>
  )
}

function Stars({ repo }: { repo: string }) {
  const [n, setN] = useState<number | null>(null)
  useEffect(() => {
    let live = true
    fetch(`https://api.github.com/repos/${repo}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => live && typeof d?.stargazers_count === 'number' && setN(d.stargazers_count))
      .catch(() => {})
    return () => {
      live = false
    }
  }, [repo])
  return n === null ? null : <span className='hash'> ★ {n.toLocaleString('en-US')}</span>
}

function projectList() {
  return (
    <span className='rows'>
      {projects.map((p) => (
        <span key={p.name} className='row'>
          <Cmd run={`cat projects/${p.file}`}>{p.name}</Cmd>
          <span>
            {p.tagline}
            {'\n'}
            <span className='dim'>
              {p.platforms}
              {p.press.length > 0 &&
                ` · featured in ${p.press.length} outlet${p.press.length > 1 ? 's' : ''}`}
            </span>
            {p.award && (
              <>
                {'\n'}
                <span className='hash'>{p.award}</span>
              </>
            )}
          </span>
        </span>
      ))}
    </span>
  )
}

function projectCard(p: (typeof projects)[number]) {
  return (
    <>
      <span className='b'># {p.name}</span>
      {p.ghRepo && <Stars repo={p.ghRepo} />}
      {'\n'}
      {p.tagline}
      {'\n\n'}
      {p.about}
      {'\n\n'}
      <span className='rows'>
        <span className='row'>
          <span className='key'>site</span>
          <a href={p.url} target='_blank' rel='noreferrer'>
            {p.url.replace(/^https?:\/\//, '')}
          </a>
        </span>
        {p.repo && (
          <span className='row'>
            <span className='key'>code</span>
            <a href={p.repo} target='_blank' rel='noreferrer'>
              {p.repo.replace(/^https?:\/\//, '')}
            </a>
          </span>
        )}
        {p.award && (
          <span className='row'>
            <span className='key'>award</span>
            <span className='hash'>{p.award}</span>
          </span>
        )}
        <span className='row'>
          <span className='key'>runs on</span>
          <span>{p.platforms}</span>
        </span>
        {p.install && (
          <span className='row'>
            <span className='key'>install</span>
            <code className='copy'>{p.install}</code>
          </span>
        )}
        {p.press.length > 0 && (
          <span className='row'>
            <span className='key'>press</span>
            <span className='ls'>
              {p.press.map((x) => (
                <a key={x.outlet} href={x.href} target='_blank' rel='noreferrer'>
                  {x.outlet}
                </a>
              ))}
            </span>
          </span>
        )}
      </span>
    </>
  )
}

function pressList() {
  return (
    <span className='rows'>
      {allPress.map((x) => (
        <span key={x.href} className='row'>
          <a href={x.href} target='_blank' rel='noreferrer'>
            {x.outlet}
          </a>
          <span className='dim'>wrote about {x.project}</span>
        </span>
      ))}
    </span>
  )
}

function linkList() {
  return (
    <>
      {Object.entries(LINKS).map(([k, href]) => (
        <span key={k}>
          {k.padEnd(9)}
          <a href={href} target='_blank' rel='noreferrer'>
            {href.replace(/^https?:\/\//, '')}
          </a>
          {'\n'}
        </span>
      ))}
      {'\n'}
      <span className='dim'>tip: </span>
      <Cmd run='open github' />
    </>
  )
}

function Avatar() {
  return (
    <span className='avatar' aria-hidden>
      {AVATAR.map((row, i) => (
        <span key={i}>
          {row.map(([text, color], j) =>
            color ? (
              <span key={j} style={{ color }}>
                {text}
              </span>
            ) : (
              text
            )
          )}
          {'\n'}
        </span>
      ))}
    </span>
  )
}

function whoami() {
  return (
    <span className='fetch'>
      <Avatar />
      <span className='about'>
        <span className='b'>Toan Ho.</span> Born {BORN}.{'\n\n'}I believe in DeFi. I think it can
        make finance better.{'\n'}
        That&apos;s what <Cmd run='cat projects/lp-agent.md'>LP Agent</Cmd> is for.{'\n\n'}
        <span className='dim'>The rest is in </span>
        <Cmd run='projects'>~/projects</Cmd>
      </span>
    </span>
  )
}

function neofetch(articles: ArticleMeta[]) {
  const rows: [string, ReactNode][] = [
    ['host', 'toanbku.com'],
    ['uptime', `since ${BORN}`],
    ['believes in', 'DeFi'],
    ['shipped', projects.map((p) => p.name).join(', ')],
    ...(winner ? ([['won', `1st · ${winner.name}`]] as [string, ReactNode][]) : []),
    ['countries', `${1 + travel.visited.length} (+${travel.next.length} soon)`],
    ['on repeat', `${music.tracks[0].title} · ${music.artist}`],
    ['articles', `${articles.length}`],
    ['shell', 'zsh (fake)'],
    ['font', 'Iosevka Charon Mono']
  ]
  return (
    <span className='fetch'>
      <Avatar />
      <span className='about'>
        <span className='b'>guest</span>@<span className='b'>toanbku</span>
        {'\n'}
        <span className='dim'>{'-'.repeat(13)}</span>
        {'\n'}
        {rows.map(([k, v]) => (
          <span key={k}>
            <span className='key'>{k}</span>: {v}
            {'\n'}
          </span>
        ))}
      </span>
    </span>
  )
}

const HELP: [string, string][] = [
  ['whoami', 'who runs this'],
  ['projects', 'things I shipped'],
  ['articles', 'long-form thinking'],
  ['press', 'where they got written up'],
  ['travel', 'where I have been'],
  ['music', 'what I have on repeat'],
  ['ls [dir]', 'list files'],
  ['cd <dir>', 'change directory'],
  ['cat <file>', 'read a file'],
  ['neofetch', 'system info'],
  ['quote', 'a random famous quote'],
  ['open <name>', 'github, x, linkedin'],
  ['clear', 'clear the screen (or Ctrl+L)'],
  ['curl', 'try curl -L toanbku.com in your real terminal']
]

const FUN: [string, string][] = [
  ['kamehameha', 'charge… and fire'],
  ['matrix', 'wake up, guest'],
  ['video', 'two kittens dancing (ascii)'],
  ['games', 'snake, flap, stack, 2048, mines, typing test'],
  ['brick', 'the 4-button handheld from your childhood'],
  ['theme', 'light or dark, paper or night'],
  ['sound', 'on or off, 8-bit sound effects']
]

const GAMES: [string, string][] = [
  ['brick', 'the 4-button handheld: race, tank, snake, bricks, ball'],
  ['snake', "eat, grow, don't bite yourself"],
  ['flap', 'you are the cursor. tap through the walls'],
  ['stack', 'falling blocks. clear full rows'],
  ['2048', 'slide and merge to 2048'],
  ['mines', 'minesweeper, 9×9, 10 mines'],
  ['type', 'how fast can you type a famous quote']
]

function helpRows(rows: [string, string][]) {
  return rows.map(([c, d]) => (
    <span key={c}>
      <Cmd run={c.split(' ')[0]}>{c.padEnd(12)}</Cmd>
      <span className='dim'>{d}</span>
      {'\n'}
    </span>
  ))
}

function help() {
  return (
    <>
      {helpRows(HELP)}
      {'\n'}
      <span className='dim'>for fun</span>
      {'\n'}
      {helpRows(FUN)}
      {'\n'}
      <span className='dim'>more (try man &lt;cmd&gt;)</span>
      {'\n'}
      <span className='ls'>
        {EXTRA_DOCS.map(([c]) => {
          const run = c.replace(/\s*[[<].*$/, '').replace(/ -h$/, ' -h')
          return <Cmd key={c} run={run} />
        })}
      </span>
      {'\n\n'}
      <span className='dim'>
        Tab completes, ↑/↓ walks history. One more is hidden. Try breaking something.
      </span>
    </>
  )
}

function quote() {
  const q = pick(quotes)
  return (
    <>
      “{q.text.replace(/\*/g, '')}”{'\n'}
      <span className='dim'>
        {'  '}— {q.by}
        {q.source ? `, ${q.source}` : ''}
      </span>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* shell                                                              */
/* ------------------------------------------------------------------ */

type Entry = { id: number; cwd?: string; cmd?: string; out: ReactNode }

const COMMANDS: string[] = [
  'help',
  'projects',
  'articles',
  'read',
  'press',
  'ls',
  'cd',
  'cat',
  'pwd',
  'neofetch',
  'quote',
  'fortune',
  'open',
  'clear',
  'history',
  'whoami',
  'date',
  'echo',
  'sudo',
  'rm',
  'exit',
  'curl',
  'matrix',
  'kamehameha',
  'music',
  'play',
  'stop',
  'travel',
  'traceroute',
  'video',
  'watch',
  'dance',
  'games',
  'snake',
  'flap',
  'stack',
  'brick',
  'sound',
  'theme',
  '2048',
  'mines',
  'minesweeper',
  'type',
  'typing',
  ...EXTRA_COMMANDS
]

const norm = (s: string) => slug(s).replace(/-/g, '')

function findTrack(q: string): Track | undefined {
  if (!q) return music.tracks[0]
  const n = Number(q)
  if (Number.isInteger(n) && n >= 1) return music.tracks[n - 1]
  return music.tracks.find((t) => norm(t.title).startsWith(norm(q)))
}

function musicList() {
  return (
    <>
      <span className='dim'>on repeat · {music.artist}</span>
      {'\n'}
      {music.tracks.map((t, i) => (
        <span key={t.spotify}>
          <span className='dim'>{String(i + 1).padStart(2)} </span>
          <Cmd run={`play ${i + 1}`}>{t.title}</Cmd>
          {i === 0 && <span className='hash'> ★ favourite</span>}
          {'\n'}
        </span>
      ))}
      {'\n'}
      <span className='dim'>play a number or a name, e.g. </span>
      <Cmd run='play idk' />
      <span className='dim'> · stop to close the player</span>
    </>
  )
}

const prettyCwd = (cwd: string) => (cwd === '/' ? '~' : `~${cwd}`)

function resolve(cwd: string, arg = ''): string {
  const parts = arg.startsWith('/') || arg.startsWith('~') ? [] : cwd.split('/').filter(Boolean)
  for (const p of arg.replace(/^~/, '').split('/')) {
    if (!p || p === '.') continue
    if (p === '..') parts.pop()
    else parts.push(p)
  }
  return '/' + parts.join('/')
}

function lookup(root: Dir, path: string): Node | undefined {
  let node: Node = root
  for (const p of path.split('/').filter(Boolean)) {
    if (node.kind !== 'dir') return undefined
    node = node.children[p]
    if (!node) return undefined
  }
  return node
}

function allFiles(dir: Dir, base = ''): string[] {
  return Object.entries(dir.children).flatMap(([name, n]) =>
    n.kind === 'dir' ? allFiles(n, `${base}/${name}`) : [`${base}/${name}`]
  )
}

const NUKE = /^(sudo\s+)?rm\s+-\w*r\w*(\s+-\w+)*\s+(\/|~|\*|\/\*|\.)(\s+--no-preserve-root)?$/

function listing(dir: Dir) {
  return (
    <span className='ls'>
      {Object.entries(dir.children).map(([name, n]) =>
        n.kind === 'dir' ? (
          <Cmd key={name} run={`ls ${name}`}>
            {name}/
          </Cmd>
        ) : (
          <Cmd key={name} run={`cat ${name}`}>
            {name}
          </Cmd>
        )
      )}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* autocomplete: what could come next for the word being typed        */
/* ------------------------------------------------------------------ */

const ALL_DOCS = [...HELP, ...FUN, ...GAMES, ...EXTRA_DOCS]
// commands that are useless without an argument: picking one fills it in instead of running
const NEEDS_ARG = new Set(ALL_DOCS.filter(([u]) => u.includes('<')).map(([u]) => u.split(' ')[0]))

const ARG_HINTS: Record<string, string[] | 'files' | 'dirs' | 'cmds'> = {
  cd: 'dirs',
  ls: 'dirs',
  tree: 'dirs',
  cat: 'files',
  rm: 'files',
  touch: 'files',
  mkdir: 'dirs',
  rmdir: 'dirs',
  less: 'files',
  more: 'files',
  head: 'files',
  tail: 'files',
  wc: 'files',
  vim: 'files',
  vi: 'files',
  nano: 'files',
  man: 'cmds',
  which: 'cmds',
  theme: ['light', 'dark'],
  sound: ['on', 'off'],
  git: ['log', 'status', 'blame', 'push', 'clone'],
  open: Object.keys(LINKS),
  ping: ['toanbku.com', '8.8.8.8'],
  dig: ['toanbku.com'],
  whois: ['toanbku'],
  make: ['coffee'],
  curl: [
    '-L toanbku.com',
    'toanbku.com',
    'toanbku.com/dance',
    'icanhazip.com',
    'api.github.com/zen'
  ],
  wget: ['toanbku.com', 'toanbku.com/dance'],
  watch: ['dance'],
  uname: ['-a'],
  df: ['-h'],
  free: ['-h']
}

/** Full lines the current input could become, best first. */
function suggestions(line: string, fs: Dir, cwd: string, articles: ArticleMeta[]): string[] {
  if (!line.trim() || line !== line.trimStart()) return []
  const space = line.indexOf(' ')
  if (space === -1) return COMMANDS.filter((c) => c.startsWith(line) && c !== line)

  const cmd = line.slice(0, space)
  const rest = line.slice(space + 1)
  const hint = cmd === 'read' ? articles.map((a) => a.slug) : ARG_HINTS[cmd]
  if (!hint) return []
  if (Array.isArray(hint) || hint === 'cmds') {
    const pool = hint === 'cmds' ? COMMANDS : hint
    return pool.filter((o) => o.startsWith(rest) && o !== rest).map((o) => `${cmd} ${o}`)
  }
  // paths: complete the last word against the fake filesystem
  const lastSpace = line.lastIndexOf(' ')
  const word = line.slice(lastSpace + 1)
  const slash = word.lastIndexOf('/')
  const prefix = word.slice(0, slash + 1)
  const dir = lookup(fs, resolve(cwd, prefix || '.'))
  if (!dir || dir.kind !== 'dir') return []
  return Object.entries(dir.children)
    .filter(
      ([n, node]) =>
        n.startsWith(word.slice(slash + 1)) && (hint === 'files' || node.kind === 'dir')
    )
    .map(
      ([n, node]) => line.slice(0, lastSpace + 1) + prefix + n + (node.kind === 'dir' ? '/' : '')
    )
    .filter((o) => o !== line)
}

const CHIPS = [
  'whoami',
  'projects',
  'articles',
  'travel',
  'music',
  'video',
  'games',
  'brick',
  'kamehameha',
  'press',
  'help',
  'neofetch'
]

export default function Terminal({
  articles,
  commits
}: {
  articles: ArticleMeta[]
  commits: Commit[]
}) {
  const [fs, setFs] = useState(() => buildFs(articles))
  const toldTabOnly = useRef(false)
  const [overlay, setOverlay] = useState<
    | 'matrix'
    | 'nuke'
    | 'video'
    | 'snake'
    | 'flap'
    | 'stack'
    | 'brick'
    | '2048'
    | 'mines'
    | 'type'
    | null
  >(null)
  // the Spotify player takes the theme of the moment you press play, so a switch doesn't cut the song
  const [playing, setPlaying] = useState<(Track & { dark: boolean }) | null>(null)
  const [entries, setEntries] = useState<Entry[]>([])
  const [input, setInput] = useState('')
  const [caret, setCaret] = useState(0)
  const [cwd, setCwd] = useState('/')
  const [past, setPast] = useState<string[]>([])
  const [histIdx, setHistIdx] = useState<number | null>(null)
  const [now, setNow] = useState<string | null>(null)
  const [vim, setVim] = useState<{ file: string; tries: number } | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const bootTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const nextId = useRef(0)

  const print = useCallback((out: ReactNode, cmd?: string, at?: string) => {
    setEntries((es) => [...es, { id: nextId.current++, cmd, cwd: at, out }])
  }, [])

  const run = useCallback(
    (raw: string) => {
      const line = raw.trim()
      if (bootTimer.current) {
        clearTimeout(bootTimer.current)
        bootTimer.current = null
      }
      setInput('')
      setCaret(0)
      setHistIdx(null)
      if (!line) return print(null, '', cwd)
      setPast((p) => (p[p.length - 1] === line ? p : [...p, line]))

      const [name, ...args] = line.split(/\s+/)
      const arg = args.join(' ')
      const say = (out: ReactNode) => print(out, line, cwd)
      // the first time someone makes a file, tell them it won't survive a reload
      const tabOnly = () => {
        if (toldTabOnly.current) return null
        toldTabOnly.current = true
        return <span className='dim'>(saved in this tab only. a reload wipes it)</span>
      }

      // inside the fake vim, only the classic exits work
      if (vim) {
        if (/^(:q!?|:wq!?|:x|ZZ)$/.test(line)) {
          setVim(null)
          return say(
            <span className='dim'>
              {line.startsWith(':q') ? '' : `"${vim.file}" written. (not really)\n`}
              You escaped vim. Most people never do.
            </span>
          )
        }
        setVim({ ...vim, tries: vim.tries + 1 })
        return say(
          <>
            E492: Not an editor command: {line}
            {vim.tries >= 2 && (
              <span className='dim'>
                {'\n'}psst: type <Cmd run=':q' />
              </span>
            )}
          </>
        )
      }

      if (NUKE.test(line)) {
        say(null)
        return setOverlay('nuke')
      }

      switch (name) {
        case 'help':
        case '?':
          return say(help())
        case 'clear':
          return setEntries([])
        case 'pwd':
          return say(`/home/guest${cwd === '/' ? '' : cwd}`)
        case 'whoami':
          return say(whoami())
        case 'ls': {
          const n = lookup(fs, resolve(cwd, args[0]))
          if (!n) return say(`ls: ${args[0]}: No such file or directory`)
          if (n.kind === 'file') return say(args[0])
          return say(listing(n))
        }
        case 'cd': {
          const path = resolve(cwd, args[0] ?? '~')
          const n = lookup(fs, path)
          if (!n) return say(`cd: no such file or directory: ${args[0]}`)
          if (n.kind !== 'dir') return say(`cd: not a directory: ${args[0]}`)
          say(null)
          return setCwd(path)
        }
        case 'cat':
        case 'less':
        case 'more': {
          if (!args[0])
            return say(
              <span className='dim'>
                usage: cat &lt;file&gt; · try <Cmd run='ls' />
              </span>
            )
          const n = lookup(fs, resolve(cwd, args[0]))
          if (!n) return say(`${name}: ${args[0]}: No such file or directory`)
          if (n.kind === 'dir') return say(`${name}: ${args[0]}: Is a directory`)
          return say(n.read())
        }
        case 'projects':
          return say(projectList())
        case 'press':
          return say(pressList())
        case 'neofetch':
        case 'fastfetch':
          return say(neofetch(articles))
        case 'quote':
        case 'fortune':
          return say(quote())
        case 'open': {
          const href = LINKS[args[0]?.toLowerCase()]
          if (!href) return say(<>usage: open &lt;{Object.keys(LINKS).join('|')}&gt;</>)
          window.open(href, '_blank', 'noopener,noreferrer')
          return say(<span className='dim'>opening {href.replace(/^https?:\/\//, '')} …</span>)
        }
        case 'history':
          return say([...past, line].map((h, i) => `${String(i + 1).padStart(4)}  ${h}`).join('\n'))
        case 'date':
          return say(new Date().toString())
        case 'echo': {
          // echo text > file, echo text >> file
          const m = arg.match(/^(.*?)\s*(>>?)\s*(\S+)$/)
          if (!m) return say(arg)
          const text = m[1].replace(/^(["'])(.*)\1$/, '$2')
          const path = resolve(cwd, m[3])
          const n = lookup(fs, path)
          if (n?.kind === 'dir') return say(`zsh: is a directory: ${m[3]}`)
          if (n && !n.mine) return say(`zsh: permission denied: ${m[3]}`)
          const parent = lookup(fs, path.replace(/\/[^/]+$/, '') || '/')
          if (!parent || parent.kind !== 'dir')
            return say(`zsh: no such file or directory: ${m[3]}`)
          const before = m[2] === '>>' && n?.kind === 'file' ? (n.text ?? '') : ''
          setFs(put(fs, path, userFile(before + text + '\n')))
          return say(tabOnly())
        }
        case 'mkdir': {
          const parents = args.includes('-p')
          const names = args.filter((a) => !a.startsWith('-'))
          if (!names.length) return say('usage: mkdir [-p] <directory>')
          let next = fs
          const errs: string[] = []
          for (const a of names) {
            const path = resolve(cwd, a)
            if (lookup(next, path)) {
              if (!parents) errs.push(`mkdir: ${a}: File exists`)
              continue
            }
            const parts = path.split('/').filter(Boolean)
            for (let i = 1; i <= parts.length; i++) {
              const sub = '/' + parts.slice(0, i).join('/')
              const at = lookup(next, sub)
              if (at?.kind === 'dir') continue
              if (at || (i < parts.length && !parents)) {
                errs.push(`mkdir: ${a}: ${at ? 'Not a directory' : 'No such file or directory'}`)
                break
              }
              next = put(next, sub, { kind: 'dir', mine: true, children: {} })
            }
          }
          setFs(next)
          return say(errs.length ? errs.join('\n') : tabOnly())
        }
        case 'touch': {
          if (!args.length) return say('usage: touch <file>')
          let next = fs
          const errs: string[] = []
          for (const a of args) {
            const path = resolve(cwd, a)
            if (lookup(next, path)) continue
            const parent = lookup(next, path.replace(/\/[^/]+$/, '') || '/')
            if (!parent || parent.kind !== 'dir') {
              errs.push(`touch: ${a}: No such file or directory`)
              continue
            }
            next = put(next, path, userFile(''))
          }
          setFs(next)
          return say(errs.length ? errs.join('\n') : tabOnly())
        }
        case 'rmdir': {
          if (!args[0]) return say('usage: rmdir <directory>')
          const path = resolve(cwd, args[0])
          const n = lookup(fs, path)
          if (!n) return say(`rmdir: ${args[0]}: No such file or directory`)
          if (n.kind !== 'dir') return say(`rmdir: ${args[0]}: Not a directory`)
          if (!n.mine) return say(`rmdir: ${args[0]}: Permission denied`)
          if (Object.keys(n.children).length) return say(`rmdir: ${args[0]}: Directory not empty`)
          setFs(put(fs, path, null))
          return say(null)
        }
        case 'sudo':
          return say('guest is not in the sudoers file. This incident will be reported.')
        case 'rm': {
          const flags = args.filter((a) => a.startsWith('-')).join('')
          const recursive = /r/i.test(flags)
          const force = flags.includes('f')
          const names = args.filter((a) => !a.startsWith('-'))
          if (!names.length) return say('usage: rm [-rf] <file>')
          let next = fs
          const errs: string[] = []
          for (const a of names) {
            const path = resolve(cwd, a)
            const n = lookup(next, path)
            if (!n) {
              if (!force) errs.push(`rm: ${a}: No such file or directory`)
              continue
            }
            if (!n.mine) {
              errs.push(recursive && force ? 'Nice try.' : `rm: ${a}: Permission denied`)
              continue
            }
            if (n.kind === 'dir' && !recursive) {
              errs.push(`rm: ${a}: is a directory`)
              continue
            }
            next = put(next, path, null)
          }
          setFs(next)
          if (lookup(next, cwd)?.kind !== 'dir') setCwd('/')
          return say(errs.length ? [...new Set(errs)].join('\n') : null)
        }
        case 'articles':
        case 'blog':
          return say(articleList(articles))
        case 'read': {
          const a =
            articles.find((x) => x.slug === args[0]?.replace(/\.md$/, '')) ??
            (args[0] ? undefined : articles[0])
          if (!a)
            return say(
              <>
                read: {args[0]}: no such article · try <Cmd run='articles' />
              </>
            )
          say(<span className='dim'>opening {articleUrl(a)} …</span>)
          window.location.assign(articleUrl(a))
          return
        }
        case 'games':
          return say(
            <>
              <span className='dim'>~/games</span>
              {'\n'}
              {helpRows(GAMES)}
            </>
          )
        case 'theme': {
          const want =
            arg === 'light' || arg === 'dark' ? arg : getTheme() === 'dark' ? 'light' : 'dark'
          setTheme(want)
          return say(
            <>
              theme is <span className='b'>{want}</span>
              <span className='dim'> · </span>
              <Cmd run={want === 'dark' ? 'theme light' : 'theme dark'} />
            </>
          )
        }
        case 'sound': {
          if (arg === 'on' || arg === 'off') {
            setSound(arg === 'on')
            if (arg === 'on') sfx.win()
          }
          return say(
            <>
              sound is <span className='b'>{soundOn() ? 'on' : 'off'}</span>
              <span className='dim'> · </span>
              <Cmd run={soundOn() ? 'sound off' : 'sound on'} />
            </>
          )
        }
        case 'brick':
        case 'handheld':
        case '4nut':
          say(null)
          return setOverlay('brick')
        case 'snake':
        case 'flap':
        case 'stack':
        case '2048':
          say(null)
          return setOverlay(name)
        case 'mines':
        case 'minesweeper':
          say(null)
          return setOverlay('mines')
        case 'type':
        case 'typing':
          say(null)
          return setOverlay('type')
        case 'matrix':
        case 'cmatrix':
          say(null)
          return setOverlay('matrix')
        case 'video':
        case 'videos':
          if (!arg)
            return say(
              <>
                <span className='dim'>~/videos</span>
                {'\n'}
                <Cmd run='watch dance'>dance.ascii</Cmd>
                <span className='dim'> 0:16 · two kittens · {'15'}fps · loops</span>
                {'\n\n'}
                <span className='dim'>in your real terminal: </span>
                <code className='copy'>curl -L toanbku.com/dance</code>
              </>
            )
          say(null)
          return setOverlay('video')
        case 'watch':
        case 'dance':
          if (name === 'watch' && arg && !/^dance/.test(arg))
            return say(
              <>
                watch: no video called &quot;{arg}&quot; · try <Cmd run='video' />
              </>
            )
          say(null)
          return setOverlay('video')
        case 'travel':
        case 'traceroute':
          return say(traceroute())
        case 'music':
        case 'spotify':
          return say(musicList())
        case 'play': {
          const t = findTrack(arg)
          if (!t)
            return say(
              <>
                play: no track called &quot;{arg}&quot; · try <Cmd run='music' />
              </>
            )
          setPlaying({ ...t, dark: getTheme() === 'dark' })
          return say(
            <>
              <span className='hash'>▶</span> now playing: <span className='b'>{t.title}</span>
              <span className='dim'> · {music.artist}</span>
            </>
          )
        }
        case 'stop':
        case 'pause':
          setPlaying(null)
          return say(<span className='dim'>player closed</span>)
        case 'kamehameha':
          return say(<Kamehameha />)
        case 'curl':
        case 'wget':
          if (args.some((a) => /toanbku\.com\/dance\/?$/.test(a))) {
            say(null)
            return setOverlay('video')
          }
          return say(<Curl name={name} args={args} />)
        case 'vim':
        case 'vi':
        case 'nvim':
        case 'nano':
        case 'emacs': {
          const file = args[0] ?? '[No Name]'
          setVim({ file, tries: 0 })
          return say(
            <>
              {name === 'nano' && (
                <span className='dim'>nano: real ones use vim. opening vim…{'\n'}</span>
              )}
              {name === 'emacs' && (
                <span className='dim'>
                  emacs: great OS, lacks a good editor. opening vim…{'\n'}
                </span>
              )}
              <span className='vim'>
                {
                  '~\n~\n~          VIM - Vi IMproved (well, pretend)\n~\n~   you are in vim now. every command is an editor command.\n~\n'
                }
              </span>
              <span className='dim'>&quot;{file}&quot; [readonly]</span>
            </>
          )
        }
        case 'exit':
        case 'logout':
          return say('There is no exit. Close the tab like everyone else.')
        default: {
          const extra = runExtra({
            name,
            args,
            arg,
            cwd,
            fs,
            articles,
            commits,
            commands: COMMANDS,
            docs: [...HELP, ...FUN, ...GAMES, ...EXTRA_DOCS],
            read: (path) => {
              const n = lookup(fs, resolve(cwd, path))
              if (!n) return { err: `${path}: No such file or directory` }
              if (n.kind === 'dir') return { err: `${path}: Is a directory` }
              return { node: n.read() }
            },
            resolve: (path) => resolve(cwd, path),
            dirAt: (path) => {
              const n = lookup(fs, resolve(cwd, path))
              return n?.kind === 'dir' ? n : undefined
            }
          })
          if (extra) return say(extra.out)
          return say(
            <>
              zsh: command not found: {name}
              {'\n'}
              <span className='dim'>type </span>
              <Cmd run='help' />
            </>
          )
        }
      }
    },
    [articles, commits, cwd, fs, past, print, vim]
  )

  const runRef = useRef(run)
  useEffect(() => {
    runRef.current = run
  }, [run])

  // boot: fake login line, then auto-type the first command
  const boot = useCallback(() => {
    const login = setTimeout(() => {
      const d = new Date()
      setNow(d.toDateString().slice(0, 10) + ' ' + d.toTimeString().slice(0, 8))
    }, 0)
    const first = 'cat README'
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let i = 0
    const tick = () => {
      i++
      setInput(first.slice(0, i))
      setCaret(i)
      bootTimer.current =
        i < first.length
          ? setTimeout(tick, 55 + Math.random() * 60)
          : setTimeout(() => runRef.current(first), 300)
    }
    if (window.location.hash === '#dance') {
      bootTimer.current = setTimeout(() => runRef.current('video dance'), 300)
    } else {
      bootTimer.current = reduce
        ? setTimeout(() => runRef.current(first), 50)
        : setTimeout(tick, 600)
    }
    return () => {
      clearTimeout(login)
      if (bootTimer.current) clearTimeout(bootTimer.current)
    }
  }, [])

  useEffect(() => boot(), [boot])

  // say hi in devtools, and miss the visitor when they switch tabs
  useEffect(() => {
    greetConsole()
    const title = document.title
    const onVis = () => {
      document.title = document.hidden ? 'come back ~ $' : title
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  // overlays own the keyboard; keep keys out of the prompt while they run
  useEffect(() => {
    if (overlay) inputRef.current?.blur()
  }, [overlay])

  const closeOverlay = useCallback(() => {
    setOverlay(null)
    requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }))
  }, [])

  const reboot = useCallback(() => {
    setOverlay(null)
    setEntries([])
    setFs(buildFs(articles)) // rm -rf / takes the visitor's own files with it
    setCwd('/')
    setNow(null)
    setInput('')
    setCaret(0)
    boot()
    requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }))
  }, [articles, boot])

  // keep the prompt in view
  useEffect(() => {
    window.scrollTo({ top: document.documentElement.scrollHeight })
  }, [entries])

  function complete() {
    const words = input.slice(0, caret).split(/\s+/)
    const last = words[words.length - 1]
    let options: string[]
    let prefix = ''
    if (words.length === 1) {
      options = COMMANDS.filter((c) => c.startsWith(last))
    } else {
      const slash = last.lastIndexOf('/')
      prefix = last.slice(0, slash + 1)
      const dir = lookup(fs, resolve(cwd, prefix || '.'))
      if (!dir || dir.kind !== 'dir') return
      options = Object.entries(dir.children)
        .filter(([n]) => n.startsWith(last.slice(slash + 1)))
        .map(([n, node]) => prefix + n + (node.kind === 'dir' ? '/' : ''))
    }
    if (!options.length) return
    let common = options[0]
    for (const o of options) while (!o.startsWith(common)) common = common.slice(0, -1)
    if (options.length > 1 && common === last) {
      print(
        <span className='ls'>
          {options.map((o) => (
            <span key={o}>{o.slice(prefix.length)}</span>
          ))}
        </span>,
        input,
        cwd
      )
      return
    }
    const done = options.length === 1 && !common.endsWith('/') ? common + ' ' : common
    const head = input.slice(0, caret - last.length)
    const next = head + done + input.slice(caret)
    setInput(next)
    setCaret(head.length + done.length)
    requestAnimationFrame(() =>
      inputRef.current?.setSelectionRange(head.length + done.length, head.length + done.length)
    )
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (overlay) {
      e.preventDefault()
      return
    }
    if (bootTimer.current) {
      clearTimeout(bootTimer.current)
      bootTimer.current = null
      setInput('')
      setCaret(0)
      if (e.key.length === 1) return
    }
    if (e.key === 'Enter') {
      e.preventDefault()
      run(input)
    } else if (e.key === 'Tab') {
      e.preventDefault()
      if (ghost) accept(input + ghost)
      else complete()
    } else if ((e.key === 'ArrowRight' || e.key === 'End') && ghost) {
      e.preventDefault()
      accept(input + ghost)
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault()
      if (!past.length) return
      const i =
        e.key === 'ArrowUp'
          ? Math.max(0, (histIdx ?? past.length) - 1)
          : histIdx === null
            ? null
            : histIdx + 1 >= past.length
              ? null
              : histIdx + 1
      const v = i === null ? '' : past[i]
      setHistIdx(i)
      setInput(v)
      setCaret(v.length)
      requestAnimationFrame(() => inputRef.current?.setSelectionRange(v.length, v.length))
    } else if (e.ctrlKey && e.key === 'l') {
      e.preventDefault()
      setEntries([])
    } else if (e.ctrlKey && e.key === 'c') {
      e.preventDefault()
      print(null, input + '^C', cwd)
      setInput('')
      setCaret(0)
    }
  }

  function focusInput() {
    if (window.getSelection()?.toString()) return
    inputRef.current?.focus({ preventScroll: true })
  }

  const before = input.slice(0, caret)
  const under = input[caret] ?? ' '
  const after = input.slice(caret + 1)

  // fish-style: the dimmed rest of the best guess, from history first, then commands and files
  const options = suggestions(input, fs, cwd, articles)
  const fromHistory = input.trim()
    ? [...past].reverse().find((p) => p.startsWith(input) && p !== input)
    : undefined
  const best = fromHistory ?? options[0]
  const ghost = best && caret === input.length && !overlay ? best.slice(input.length) : ''

  function accept(line: string) {
    setInput(line)
    setCaret(line.length)
    requestAnimationFrame(() => {
      inputRef.current?.focus({ preventScroll: true })
      inputRef.current?.setSelectionRange(line.length, line.length)
    })
  }

  return (
    <RunCtx.Provider value={run}>
      <main className='term' onClick={focusInput}>
        <header className='bar'>
          <span>guest@toanbku: {prettyCwd(cwd)}</span>
          <span className='bar-end'>
            <Link href='/articles' className='bar-link' onClick={(e) => e.stopPropagation()}>
              articles/
            </Link>
            <span className='dim'>zsh</span>
            <ThemeToggle />
          </span>
        </header>

        <div className='screen' aria-live='polite'>
          <p className='dim line'>{now ? `Last login: ${now} on ttys001` : ' '}</p>
          {entries.map((e) => (
            <div key={e.id} className='entry'>
              {e.cmd !== undefined && (
                <p className='line'>
                  <Prompt cwd={e.cwd ?? '/'} /> {e.cmd}
                </p>
              )}
              {e.out !== null && e.out !== undefined && <pre className='out'>{e.out}</pre>}
            </div>
          ))}

          <label className='line input'>
            <Prompt cwd={cwd} />{' '}
            <span className='typed' aria-hidden>
              {before}
              {ghost ? (
                <>
                  <span className='cursor ghost-cursor'>{ghost[0]}</span>
                  <span className='ghost'>{ghost.slice(1)}</span>
                </>
              ) : (
                <>
                  <span className='cursor'>{under}</span>
                  {after}
                </>
              )}
            </span>
            <input
              ref={inputRef}
              aria-label='Type a command'
              autoFocus
              autoCapitalize='off'
              autoComplete='off'
              autoCorrect='off'
              spellCheck={false}
              value={input}
              onChange={(e) => {
                setInput(e.target.value)
                setCaret(e.target.selectionStart ?? e.target.value.length)
              }}
              onSelect={(e) => setCaret(e.currentTarget.selectionStart ?? 0)}
              onKeyDown={onKeyDown}
            />
          </label>
        </div>

        <div className='dock'>
          {playing && (
            <div className='player'>
              <iframe
                key={playing.spotify}
                title={`${playing.title} by ${music.artist} on Spotify`}
                src={`https://open.spotify.com/embed/track/${playing.spotify}?utm_source=generator${playing.dark ? '&theme=0' : ''}`}
                allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture'
                loading='lazy'
              />
              <button type='button' aria-label='Close player' onClick={() => setPlaying(null)}>
                ×
              </button>
            </div>
          )}
          {options.length > 0 && !overlay ? (
            <nav className='chips suggest' aria-label='Suggestions'>
              {options.slice(0, 12).map((o) => (
                <button
                  key={o}
                  type='button'
                  onClick={(e) => {
                    e.stopPropagation()
                    if (o.endsWith('/') || (!o.includes(' ') && NEEDS_ARG.has(o)))
                      accept(o.endsWith('/') ? o : o + ' ')
                    else run(o)
                  }}
                >
                  <b>{o.slice(0, input.length)}</b>
                  {o.slice(input.length)}
                </button>
              ))}
            </nav>
          ) : (
            <nav className='chips' aria-label='Quick commands'>
              {CHIPS.map((c) => (
                <button
                  key={c}
                  type='button'
                  onClick={(e) => {
                    e.stopPropagation()
                    run(c)
                  }}
                >
                  {c}
                </button>
              ))}
            </nav>
          )}
        </div>
      </main>
      {overlay === 'matrix' && <Matrix onExit={closeOverlay} />}
      {overlay === 'nuke' && <Nuke files={allFiles(fs)} onDone={reboot} />}
      {overlay === 'video' && <Video onExit={closeOverlay} />}
      {overlay === 'snake' && <Snake onExit={closeOverlay} />}
      {overlay === 'flap' && <Flap onExit={closeOverlay} />}
      {overlay === 'stack' && <Stack onExit={closeOverlay} />}
      {overlay === 'brick' && <Brick onExit={closeOverlay} />}
      {overlay === '2048' && <Game2048 onExit={closeOverlay} />}
      {overlay === 'mines' && <Mines onExit={closeOverlay} />}
      {overlay === 'type' && <TypeTest onExit={closeOverlay} />}
    </RunCtx.Provider>
  )
}

function Prompt({ cwd }: { cwd: string }) {
  return (
    <span className='prompt'>
      guest@toanbku <span className='path'>{prettyCwd(cwd)}</span> $
    </span>
  )
}
