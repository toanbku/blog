'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Cmd } from '@/components/Cmd'
import type { ArticleMeta } from '@/lib/articles'
import { BORN, projects, quotes, socials } from '@/lib/content'
import type { Commit } from '@/lib/gitlog'
import { getTheme } from '@/lib/theme'

// The "more" commands: network, system and dev jokes. Terminal.tsx keeps the core
// ones (ls, cat, games…) and asks runExtra() about anything it doesn't know.

export type FsNode =
  { kind: 'file'; read: () => ReactNode } | { kind: 'dir'; children: Record<string, FsNode> }

export type ShellCtx = {
  name: string
  args: string[]
  arg: string
  cwd: string
  fs: FsNode & { kind: 'dir' }
  articles: ArticleMeta[]
  commits: Commit[]
  commands: string[]
  docs: [string, string][]
  read: (path: string) => { node: ReactNode } | { err: string }
  dirAt: (path: string) => (FsNode & { kind: 'dir' }) | undefined
  resolve: (path: string) => string
}

export const EXTRA_COMMANDS = [
  'mkdir',
  'touch',
  'rmdir',
  'ping',
  'dig',
  'whois',
  'uname',
  'uptime',
  'top',
  'htop',
  'df',
  'free',
  'env',
  'which',
  'man',
  'tree',
  'grep',
  'head',
  'tail',
  'wc',
  'git',
  'cowsay',
  'sl',
  'figlet',
  'vim',
  'nano',
  'emacs',
  'make',
  '42'
]

export const EXTRA_DOCS: [string, string][] = [
  ['mkdir <dir>', 'make a folder. it lives in this tab only'],
  ['touch <file>', 'make an empty file. echo hi > file writes one'],
  ['rm <file>', 'delete a file you made. mine are safe'],
  ['ping [host]', 'measure the round trip from your browser to toanbku.com'],
  ['dig toanbku.com', 'look up the TXT records (the fun ones)'],
  ['whois toanbku', 'who owns this'],
  ['uname [-a]', 'what system this is'],
  ['uptime', 'how long this tab, and I, have been up'],
  ['top', 'what is eating the CPU right now'],
  ['df -h', 'disk usage'],
  ['free -h', 'memory usage'],
  ['env', 'environment variables'],
  ['which <cmd>', 'where a command lives'],
  ['man <cmd>', 'the manual for a command'],
  ['tree [dir]', 'every file, as a tree'],
  ['grep <word>', 'search the articles and projects'],
  ['head [-n N] <file>', 'the first lines of a file'],
  ['tail [-n N] <file>', 'the last lines of a file'],
  ['wc <file>', 'count lines, words and characters'],
  ['git log', "this site's real commit history"],
  ['cowsay [text]', 'a cow says it'],
  ['sl', 'what happens when you mistype ls'],
  ['figlet <text>', 'big letters'],
  ['vim [file]', 'open the editor. leaving is your problem'],
  ['make coffee', 'build target: coffee'],
  ['42', 'the answer']
]

const BUILTINS = ['cd', 'echo', 'pwd', 'history', 'exit', 'which', 'clear']

/** Returns the output for a command it knows, or undefined to fall through. */
export function runExtra(c: ShellCtx): { out: ReactNode } | undefined {
  const out = (node: ReactNode) => ({ out: node })
  const { name, args, arg } = c

  switch (name) {
    case 'ping':
      return out(<Ping target={args[0] ?? 'toanbku.com'} />)
    case 'dig':
    case 'nslookup':
    case 'host':
      return out(dig(args.find((a) => !a.startsWith('-') && a !== 'TXT') ?? '', c.articles))
    case 'whois':
      return out(whois())
    case 'uname':
      return out(
        args.includes('-a')
          ? 'toanbkuOS 6.0 toanbku.com next-16 react-19 your-browser-tab zsh(fake)'
          : 'toanbkuOS'
      )
    case 'uptime':
      return out(uptime())
    case 'top':
    case 'htop':
      return out(<Top />)
    case 'df':
      return out(DF)
    case 'free':
      return out(FREE)
    case 'env':
    case 'printenv':
      return out(env(c.cwd))
    case 'which':
    case 'type':
      if (name === 'type' && !arg) return undefined
      if (!arg) return out('usage: which <command>')
      return out(
        args
          .map((a) =>
            BUILTINS.includes(a)
              ? `${a}: shell built-in command`
              : c.commands.includes(a)
                ? `/usr/local/bin/${a}`
                : `${a} not found`
          )
          .join('\n')
      )
    case 'man':
      return out(man(args[0], c.docs))
    case 'tree': {
      const path = c.resolve(args[0] ?? '.')
      const dir = c.dirAt(path)
      if (!dir) return out(`tree: ${args[0]}: not a directory`)
      return out(<Tree dir={dir} base={path === '/' ? '' : path.replace(/\/$/, '')} />)
    }
    case 'grep':
      return out(grep(args.filter((a) => !a.startsWith('-')).join(' '), c.articles))
    case 'head':
    case 'tail': {
      let n = 10
      const rest: string[] = []
      for (let i = 0; i < args.length; i++) {
        const m = args[i].match(/^-n?(\d+)$/)
        if (args[i] === '-n' && args[i + 1]) n = parseInt(args[++i], 10) || 10
        else if (m) n = parseInt(m[1], 10)
        else rest.push(args[i])
      }
      if (!rest[0]) return out(`usage: ${name} [-n lines] <file>`)
      const r = c.read(rest[0])
      if ('err' in r) return out(`${name}: ${r.err}`)
      return out(
        <span
          className={name === 'head' ? 'clip clip-head' : 'clip clip-tail'}
          style={{ '--n': n } as React.CSSProperties}
        >
          <span>{r.node}</span>
        </span>
      )
    }
    case 'wc': {
      if (!args[0]) return out('usage: wc <file>')
      const r = c.read(args[0])
      if ('err' in r) return out(`wc: ${r.err}`)
      return out(<Wc name={args[0]}>{r.node}</Wc>)
    }
    case 'git':
      return out(git(args, c.commits))
    case 'cowsay':
      return out(cowsay(arg || plainQuote()))
    case 'sl':
      return out(<Train />)
    case 'figlet':
    case 'banner':
      return out(arg ? <pre className='figlet'>{figlet(arg)}</pre> : `usage: ${name} <text>`)
    case 'make':
      return out(make(arg))
    case '42':
      return out(
        <>
          The answer to the ultimate question of life, the universe and everything.
          {'\n'}
          <span className='dim'>— Douglas Adams. Now you just need the question.</span>
        </>
      )
  }
  return undefined
}

/* ------------------------------------------------------------------ */
/* network                                                            */
/* ------------------------------------------------------------------ */

const SELF = /^(https?:\/\/)?(www\.)?toanbku\.com\/?$|^localhost$|^127\.0\.0\.1$/

// A browser can't send ICMP, so this times a tiny HTTPS request to this site instead.
function Ping({ target }: { target: string }) {
  const self = SELF.test(target)
  const [lines, setLines] = useState<string[]>([])
  const [summary, setSummary] = useState<string | null>(null)

  useEffect(() => {
    let alive = true
    const times: number[] = []
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
    ;(async () => {
      for (let seq = 0; seq < 4 && alive; seq++) {
        const t0 = performance.now()
        try {
          await fetch(`/icon.png?ping=${Date.now()}`, { method: 'HEAD', cache: 'no-store' })
          const ms = performance.now() - t0
          times.push(ms)
          if (alive)
            setLines((l) => [...l, `reply from toanbku.com: seq=${seq} time=${ms.toFixed(1)} ms`])
        } catch {
          if (alive) setLines((l) => [...l, `request timeout for seq ${seq}`])
        }
        if (seq < 3) await sleep(1000)
      }
      if (!alive) return
      const lost = Math.round(((4 - times.length) / 4) * 100)
      const min = Math.min(...times)
      const max = Math.max(...times)
      const avg = times.reduce((a, b) => a + b, 0) / (times.length || 1)
      setSummary(
        `4 sent, ${times.length} received, ${lost}% loss` +
          (times.length
            ? `\nround-trip min/avg/max = ${min.toFixed(1)}/${avg.toFixed(1)}/${max.toFixed(1)} ms`
            : '')
      )
    })()
    return () => {
      alive = false
    }
  }, [])

  return (
    <>
      {!self && (
        <span className='dim'>
          ping: a browser tab can&apos;t ping {target} (no ICMP from JavaScript).{'\n'}
          Timing your connection to this site instead:{'\n'}
        </span>
      )}
      PING toanbku.com <span className='dim'>(over HTTPS, from your browser)</span>
      {'\n'}
      {lines.join('\n')}
      {lines.length < 4 && !summary && <span className='dim'>{lines.length ? '\n' : ''}…</span>}
      {summary && (
        <>
          {'\n\n'}
          <span className='dim'>--- toanbku.com ping statistics ---</span>
          {'\n'}
          {summary}
        </>
      )}
    </>
  )
}

function dig(domain: string, articles: ArticleMeta[]) {
  const d = domain.replace(/^https?:\/\//, '').replace(/\/$/, '') || 'toanbku.com'
  if (!/^(www\.)?toanbku\.com$/.test(d))
    return `dig: this shell only knows one domain. try: dig toanbku.com`
  const txt = [
    'a personal site that is also a terminal',
    articles[0] ? `latest article: ${articles[0].title}` : 'no articles yet',
    'try: curl -L toanbku.com'
  ]
  return (
    <>
      <span className='dim'>
        ; &lt;&lt;&gt;&gt; DiG (this one is pretend) &lt;&lt;&gt;&gt; {d} TXT
      </span>
      {'\n'}
      <span className='dim'>;; ANSWER SECTION:</span>
      {'\n'}
      {txt.map((t) => `${d}.\t300\tIN\tTXT\t"${t}"`).join('\n')}
      {'\n\n'}
      <span className='dim'>;; Query time: 0 msec (it was in my head)</span>
    </>
  )
}

function whois() {
  const rows: [string, ReactNode][] = [
    ['handle', 'toanbku'],
    ['name', 'Toan Ho'],
    ['since', String(BORN)],
    ['shipped', projects.map((p) => p.name).join(', ')],
    ['web', 'https://toanbku.com'],
    ...socials.map((s): [string, ReactNode] => [
      s.label.toLowerCase(),
      <a key={s.label} href={s.href} target='_blank' rel='noopener noreferrer'>
        {s.href.replace(/^https?:\/\/(www\.)?/, '')}
      </a>
    ])
  ]
  return rows.map(([k, v]) => (
    <span key={k}>
      <span className='key'>{(k + ':').padEnd(10)}</span>
      {v}
      {'\n'}
    </span>
  ))
}

/* ------------------------------------------------------------------ */
/* system                                                             */
/* ------------------------------------------------------------------ */

const clock = () => new Date().toTimeString().slice(0, 8)
const tabMinutes = () => Math.max(1, Math.floor(performance.now() / 60000))

function uptime() {
  const mins = Math.floor(performance.now() / 60000)
  const tab = mins < 1 ? 'less than a minute' : mins === 1 ? '1 min' : `${mins} mins`
  const years = new Date().getFullYear() - BORN
  return `${clock()}  up ${tab} (this tab), ${years} years (me), 1 user, load averages: 0.42 0.37 0.31`
}

// [pid, name, base cpu %, mem]
const PROCS: [number, string, number, string][] = [
  [1998, 'writing-next-article', 96, '1.2G'],
  [1337, 'side-project-#14', 38, '640M'],
  [3000, 'next-server', 7, '210M'],
  [777, 'coffee', 12, '40M'],
  [2026, 'radio.jazz', 3, '80M'],
  [42, 'zsh (fake)', 1, '4M'],
  [8080, 'imposter-syndrome', 0.4, '12M'],
  [404, 'sleep', 0, '0B']
]

// deterministic jitter, so the table moves without Math.random in render
const wobble = (tick: number, pid: number) => {
  const x = Math.sin(tick * 12.9898 + pid * 78.233) * 43758.5453
  return x - Math.floor(x)
}

const TOP_TICKS = 10

function Top() {
  const [tick, setTick] = useState(0)
  const [time, setTime] = useState({ at: '', up: 1 })

  useEffect(() => {
    let raf = requestAnimationFrame(() => setTime({ at: clock(), up: tabMinutes() }))
    const id = setInterval(() => {
      setTime({ at: clock(), up: tabMinutes() })
      setTick((t) => {
        if (t + 1 >= TOP_TICKS) clearInterval(id)
        return Math.min(t + 1, TOP_TICKS)
      })
    }, 1000)
    return () => {
      cancelAnimationFrame(raf)
      raf = 0
      clearInterval(id)
    }
  }, [])

  const rows = PROCS.map(([pid, name, cpu, mem]) => {
    const now =
      cpu === 0 ? 0 : Math.max(0.1, cpu + (wobble(tick, pid) - 0.5) * Math.max(2, cpu * 0.1))
    return { pid, name, cpu: Math.min(99.9, now), mem }
  }).sort((a, b) => b.cpu - a.cpu)
  const load = (1.2 + wobble(tick, 7) * 0.6).toFixed(2)

  return (
    <>
      top - {time.at} up {time.up} min, 1 user, load average: {load}
      {'\n'}
      <span className='dim'>Tasks: {PROCS.length} total, 2 running, 1 sleeping (the last one)</span>
      {'\n\n'}
      <span className='b'>{'  PID  %CPU   MEM  COMMAND'}</span>
      {'\n'}
      {rows
        .map(
          (r) =>
            `${String(r.pid).padStart(5)}  ${r.cpu.toFixed(1).padStart(4)}  ${r.mem.padStart(4)}  ${r.name}`
        )
        .join('\n')}
      {tick >= TOP_TICKS && (
        <>
          {'\n\n'}
          <span className='dim'>top: stopped after {TOP_TICKS} refreshes</span>
        </>
      )}
    </>
  )
}

const DF = `Filesystem            Size   Used  Avail  Use%  Mounted on
/dev/brain            1.0T   998G   2.0G   99%  /
/dev/side-projects    100G   100G     0B  100%  /unfinished
/dev/ideas            lots     12   lots    0%  /ideas
/dev/coffee           500M   480M    20M   96%  /mnt/mug
/dev/sleep              8G   5.5G   2.5G   69%  /night`

const FREE = `               total    used    free  shared  buff/cache
Mem:            16Gi    15Gi   200Mi   1.0Gi   chrome tabs
Swap:          coffee  coffee      0B       -           -`

function env(cwd: string) {
  return [
    'USER=guest',
    'HOME=/home/guest',
    `PWD=/home/guest${cwd === '/' ? '' : cwd}`,
    'SHELL=/bin/zsh (fake)',
    'TERM=xterm-256color',
    'LANG=en_US.UTF-8',
    `THEME=${getTheme()}`,
    'EDITOR=vim (good luck leaving)',
    'COFFEE=required'
  ].join('\n')
}

function man(cmd: string | undefined, docs: [string, string][]) {
  if (!cmd)
    return (
      <>
        What manual page do you want?{'\n'}
        <span className='dim'>For example, try </span>
        <Cmd run='man ls' />
      </>
    )
  if (cmd === 'man') return 'man - an interface to the manuals. You are reading it. Meta.'
  const hit = docs.find(([usage]) => usage.split(' ')[0] === cmd)
  if (!hit) return `No manual entry for ${cmd}`
  const [usage, desc] = hit
  const title = `${cmd.toUpperCase()}(1)`
  return (
    <>
      <span className='dim'>
        {title}
        {'  toanbku.com manual  '}
        {title}
      </span>
      {'\n\n'}
      <span className='b'>NAME</span>
      {'\n'}
      {'     '}
      {cmd} - {desc}
      {'\n\n'}
      <span className='b'>SYNOPSIS</span>
      {'\n'}
      {'     '}
      {usage}
      {'\n\n'}
      <span className='b'>SEE ALSO</span>
      {'\n'}
      {'     '}
      <Cmd run='help' />
    </>
  )
}

function Tree({ dir, base }: { dir: FsNode & { kind: 'dir' }; base: string }) {
  let dirs = 0
  let files = 0
  const walk = (d: FsNode & { kind: 'dir' }, path: string, prefix: string): ReactNode[] =>
    Object.entries(d.children).flatMap(([name, n], i, all) => {
      const last = i === all.length - 1
      const branch = prefix + (last ? '└── ' : '├── ')
      const full = `${path}/${name}`
      if (n.kind === 'dir') {
        dirs++
        return [
          <span key={full}>
            <span className='dim'>{branch}</span>
            <Cmd run={`ls ${full}`}>{name}/</Cmd>
            {'\n'}
          </span>,
          ...walk(n, full, prefix + (last ? '    ' : '│   '))
        ]
      }
      files++
      return [
        <span key={full}>
          <span className='dim'>{branch}</span>
          <Cmd run={`cat ${full}`}>{name}</Cmd>
          {'\n'}
        </span>
      ]
    })
  const body = walk(dir, base, '')
  return (
    <>
      {base ? `~${base}` : '~'}
      {'\n'}
      {body}
      {'\n'}
      <span className='dim'>
        {dirs} directories, {files} files
      </span>
    </>
  )
}

function grep(word: string, articles: ArticleMeta[]) {
  if (!word) return 'usage: grep <word>'
  const re = new RegExp(`(${word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'i')
  const corpus: [string, string][] = [
    ...articles.flatMap((a): [string, string][] => [
      [`articles/${a.slug}.md`, a.title],
      [`articles/${a.slug}.md`, a.summary]
    ]),
    ...projects.flatMap((p): [string, string][] => [
      [`projects/${p.file}`, `${p.name}: ${p.tagline}`],
      [`projects/${p.file}`, p.about]
    ])
  ]
  const hits = corpus.filter(([, text]) => re.test(text))
  if (!hits.length) return <span className='dim'>grep: no matches for &quot;{word}&quot;</span>
  return hits.map(([file, text], i) => {
    const parts = text.split(re)
    return (
      <span key={i}>
        <Cmd run={`cat ${file}`}>{file}</Cmd>
        <span className='dim'>:</span>{' '}
        {parts.map((p, j) =>
          j % 2 ? (
            <span key={j} className='hit'>
              {p}
            </span>
          ) : (
            p
          )
        )}
        {'\n'}
      </span>
    )
  })
}

// counts what `cat` would print, once it has rendered
function Wc({ name, children }: { name: string; children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [counts, setCounts] = useState<string | null>(null)

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const t = ref.current?.textContent ?? ''
      const lines = t.split('\n').length - (t.endsWith('\n') ? 1 : 0)
      const words = t.split(/\s+/).filter(Boolean).length
      setCounts(
        `${String(lines).padStart(8)}${String(words).padStart(8)}${String(t.length).padStart(8)} ${name}`
      )
    })
    return () => cancelAnimationFrame(raf)
  }, [name])

  return (
    <>
      <span ref={ref} hidden>
        {children}
      </span>
      {counts ?? '…'}
    </>
  )
}

/* ------------------------------------------------------------------ */
/* dev jokes                                                          */
/* ------------------------------------------------------------------ */

function git(args: string[], commits: Commit[]) {
  const sub = args[0]
  if (sub === 'log') {
    if (!commits.length) return 'git log: history not available in this build'
    const oneline = args.includes('--oneline')
    return (
      <>
        {commits.map((c) => (
          <span key={c.hash}>
            <a
              className='hash'
              href={`https://github.com/toanbku/blog/commit/${c.hash}`}
              target='_blank'
              rel='noopener noreferrer'
            >
              {c.hash}
            </a>{' '}
            {!oneline && <span className='dim'>{c.date} </span>}
            {c.subject}
            {'\n'}
          </span>
        ))}
        <span className='dim'>(the {commits.length} latest commits of this site)</span>
      </>
    )
  }
  if (sub === 'status')
    return 'On branch main\nnothing to commit, working tree clean (it is a website)'
  if (sub === 'blame') return 'it was me. it is always me.'
  if (sub === 'push') return 'remote: Permission to toanbku/blog denied to guest.\nfatal: nice try'
  if (sub === 'pull' || sub === 'clone')
    return (
      <>
        go ahead, it&apos;s open source:{'\n'}
        <a href='https://github.com/toanbku/blog' target='_blank' rel='noopener noreferrer'>
          github.com/toanbku/blog
        </a>
      </>
    )
  return (
    <>
      usage: git &lt;log|status|blame|push|clone&gt; · try <Cmd run='git log' />
    </>
  )
}

const plainQuote = () => {
  const q = quotes[Math.floor(Math.random() * quotes.length)]
  return `${q.text.replace(/\*/g, '')} (${q.by})`
}

function wrap(text: string, width: number) {
  const lines: string[] = []
  let cur = ''
  for (const w of text.split(/\s+/)) {
    if ((cur + ' ' + w).trim().length > width && cur) {
      lines.push(cur)
      cur = w
    } else cur = (cur + ' ' + w).trim()
  }
  if (cur) lines.push(cur)
  return lines.flatMap((l) => l.match(new RegExp(`.{1,${width}}`, 'g')) ?? [''])
}

function cowsay(text: string) {
  const lines = wrap(text, 36)
  const w = Math.max(...lines.map((l) => l.length))
  const pad = (l: string) => l.padEnd(w)
  const body =
    lines.length === 1
      ? [`< ${pad(lines[0])} >`]
      : lines.map((l, i) => {
          const [a, b] = i === 0 ? ['/', '\\'] : i === lines.length - 1 ? ['\\', '/'] : ['|', '|']
          return `${a} ${pad(l)} ${b}`
        })
  return [
    ' ' + '_'.repeat(w + 2),
    ...body,
    ' ' + '-'.repeat(w + 2),
    '        \\   ^__^',
    '         \\  (oo)\\_______',
    '            (__)\\       )\\/\\',
    '                ||----w |',
    '                ||     ||'
  ].join('\n')
}

const TRAIN = String.raw`      ____
  ___|[__]|___  _____________   _____________
 | ~/blog  ++ ||  articles/  | |  projects/  |
 |_____________||_____________|_|_____________|
   (O)    (O)    (O)     (O)     (O)     (O)`

function Train() {
  return (
    <span className='sl'>
      <span className='sl-track'>
        <span className='sl-train'>{TRAIN}</span>
      </span>
      <span className='dim sl-note'>sl: you probably meant ls</span>
    </span>
  )
}

function make(target: string) {
  if (!target) return 'make: *** No targets specified and no makefile found.  Stop.'
  if (/^coffee$/i.test(target))
    return (
      <>
        <span className='dim'>
          grinding beans … ok{'\n'}heating water to 93°C … ok{'\n'}brewing … ok{'\n'}
        </span>
        {String.raw`
     ( (
      ) )
   .______.
   |      |]
   \      /
    '----'`}
        {'\n\n'}coffee: built in 4m 2s
      </>
    )
  if (/sandwich/i.test(target)) return 'What? Make it yourself.'
  return `make: *** No rule to make target '${target}'.  Stop.`
}

// 3×5 pixel font, drawn with full blocks; each pixel is two columns so it comes out square
const FONT: Record<string, string> = {
  A: '.#. #.# ### #.# #.#',
  B: '##. #.# ##. #.# ##.',
  C: '.## #.. #.. #.. .##',
  D: '##. #.# #.# #.# ##.',
  E: '### #.. ##. #.. ###',
  F: '### #.. ##. #.. #..',
  G: '.## #.. #.# #.# .##',
  H: '#.# #.# ### #.# #.#',
  I: '### .#. .#. .#. ###',
  J: '..# ..# ..# #.# .#.',
  K: '#.# #.# ##. #.# #.#',
  L: '#.. #.. #.. #.. ###',
  M: '#.# ### ### #.# #.#',
  N: '##. #.# #.# #.# #.#',
  O: '.#. #.# #.# #.# .#.',
  P: '##. #.# ##. #.. #..',
  Q: '.#. #.# #.# ##. .##',
  R: '##. #.# ##. #.# #.#',
  S: '.## #.. .#. ..# ##.',
  T: '### .#. .#. .#. .#.',
  U: '#.# #.# #.# #.# ###',
  V: '#.# #.# #.# #.# .#.',
  W: '#.# #.# ### ### #.#',
  X: '#.# #.# .#. #.# #.#',
  Y: '#.# #.# .#. .#. .#.',
  Z: '### ..# .#. #.. ###',
  '0': '### #.# #.# #.# ###',
  '1': '.#. ##. .#. .#. ###',
  '2': '##. ..# .#. #.. ###',
  '3': '##. ..# .#. ..# ##.',
  '4': '#.# #.# ### ..# ..#',
  '5': '### #.. ##. ..# ##.',
  '6': '.## #.. ### #.# ###',
  '7': '### ..# .#. .#. .#.',
  '8': '### #.# ### #.# ###',
  '9': '### #.# ### ..# ##.',
  ' ': '... ... ... ... ...',
  '!': '.#. .#. .#. ... .#.',
  '?': '##. ..# .#. ... .#.',
  '.': '... ... ... ... .#.',
  '-': '... ... ### ... ...',
  '/': '..# ..# .#. #.. #..'
}

const glyph = (ch: string) => (FONT[ch] ?? FONT['?']).split(' ')

export function figlet(text: string) {
  const words = text.toUpperCase().slice(0, 40).split(/\s+/)
  const lines: string[] = []
  let cur = ''
  for (const w of words) {
    if (cur && (cur + ' ' + w).length > 8) {
      lines.push(cur)
      cur = w
    } else cur = cur ? cur + ' ' + w : w
  }
  if (cur) lines.push(cur)
  return lines
    .map((line) =>
      [0, 1, 2, 3, 4]
        .map((r) =>
          [...line]
            .map((ch) => glyph(ch)[r].replace(/#/g, '██').replace(/\./g, '  '))
            .join('  ')
            .trimEnd()
        )
        .join('\n')
    )
    .join('\n\n')
}

/* ------------------------------------------------------------------ */
/* curl: the real thing, for this site                                */
/* ------------------------------------------------------------------ */

const SITE = /^(https?:\/\/)?(www\.)?toanbku\.com(\/.*)?$/

// turns the ANSI colours of the curl version into spans
function Ansi({ text }: { text: string }) {
  const out: ReactNode[] = []
  let color: string | undefined
  let bold = false
  text.split(/\x1b\[([\d;]*)m/).forEach((part, i) => {
    if (i % 2) {
      const codes = part.split(';').map(Number)
      if (!part || codes[0] === 0) {
        color = undefined
        bold = false
      } else if (codes[0] === 1) bold = true
      else if (codes[0] === 38 && codes[1] === 2)
        color = `rgb(${codes[2]}, ${codes[3]}, ${codes[4]})`
    } else if (part) {
      out.push(
        color || bold ? (
          <span key={i} style={{ color, fontWeight: bold ? 700 : undefined }}>
            {part}
          </span>
        ) : (
          part
        )
      )
    }
  })
  return <span className='ansi'>{out}</span>
}

function CurlFetch() {
  const [text, setText] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let alive = true
    fetch('/cli')
      .then((r) => (r.ok ? r.text() : Promise.reject()))
      .then((t) => alive && setText(t.replace(/^\n+|\n+$/g, '')))
      .catch(() => alive && setFailed(true))
    return () => {
      alive = false
    }
  }, [])
  if (failed) return 'curl: (7) failed to connect to toanbku.com'
  if (text === null) return <span className='dim'> % Total % Received …</span>
  return <Ansi text={text} />
}

export function Curl({ name, args }: { name: string; args: string[] }) {
  const url = args.find((a) => !a.startsWith('-'))
  const follow =
    name === 'wget' ||
    args.includes('-L') ||
    args.includes('--location') ||
    /^https:\/\/www\./.test(url ?? '')
  if (!url)
    return (
      <>
        {name}: no URL specified · try <Cmd run='curl -L toanbku.com' />
      </>
    )
  const m = url.match(SITE)
  if (!m) return <CurlRemote name={name} url={url} />
  const path = m[3] ?? '/'
  if (path !== '/')
    return (
      <>
        {name}: only the home page has a text version · try <Cmd run='curl -L toanbku.com' />
      </>
    )
  if (!follow)
    return (
      <>
        <span className='dim'>
          HTTP/2 308{'\n'}location: https://www.toanbku.com/{'\n\n'}
        </span>
        Redirecting… curl stops here unless you pass -L:{'\n'}
        <Cmd run='curl -L toanbku.com' />
      </>
    )
  return <CurlFetch />
}

// Any other site: really fetch it from the reader's browser. It works when that site
// allows cross-origin requests (CORS), like ip.me or most JSON APIs.
const MAX_LINES = 60

function CurlRemote({ name, url }: { name: string; url: string }) {
  const full = /^https?:\/\//.test(url) ? url.replace(/^http:/, 'https:') : `https://${url}`
  const [res, setRes] = useState<{ status?: number; body?: string; err?: string } | null>(null)

  useEffect(() => {
    const ctl = new AbortController()
    const timer = setTimeout(() => ctl.abort(), 8000)
    fetch(full, { signal: ctl.signal })
      .then(async (r) => {
        const type = r.headers.get('content-type') ?? ''
        if (type && !/text|json|xml|javascript/.test(type))
          return setRes({
            status: r.status,
            err: 'Warning: Binary output can mess up your terminal. Skipped.'
          })
        setRes({ status: r.status, body: await r.text() })
      })
      .catch(() => {
        const host = full.replace(/^https?:\/\//, '').split('/')[0]
        setRes({
          err: ctl.signal.aborted
            ? `${name}: (28) ${host} took longer than 8 seconds`
            : `${name}: (7) couldn't reach ${host} from this tab. It is down, or it doesn't allow other sites to read it (CORS).`
        })
      })
      .finally(() => clearTimeout(timer))
    return () => {
      clearTimeout(timer)
      ctl.abort()
    }
  }, [full, name])

  if (!res) return <span className='dim'> % Total % Received …</span>
  if (res.err)
    return (
      <>
        {res.err}
        {res.status === undefined && (
          <>
            {'\n'}
            <span className='dim'>these allow it: </span>
            <Cmd run='curl -L toanbku.com' />
            <span className='dim'> · </span>
            <Cmd run='curl icanhazip.com' />
            <span className='dim'> · </span>
            <Cmd run='curl api.github.com/zen' />
          </>
        )}
      </>
    )
  const lines = (res.body ?? '').replace(/\n+$/, '').split('\n')
  return (
    <>
      {res.status && res.status >= 400 && (
        <span className='dim'>
          HTTP {res.status}
          {'\n'}
        </span>
      )}
      {lines.slice(0, MAX_LINES).join('\n')}
      {lines.length > MAX_LINES && (
        <span className='dim'>
          {'\n'}… {lines.length - MAX_LINES} more lines
        </span>
      )}
    </>
  )
}
