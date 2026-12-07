import { execSync } from 'node:child_process'

// The site's own commit history for `git log` in the terminal, read at build time.
// Local git first; if the build has a shallow clone, the public GitHub API.

export type Commit = { hash: string; date: string; subject: string }

const REPO = 'toanbku/blog'

export async function recentCommits(n = 20): Promise<Commit[]> {
  try {
    const out = execSync(`git log -${n} --format=%h%x09%ad%x09%s --date=short`, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore']
    })
    const commits = out
      .trim()
      .split('\n')
      .map((l) => l.split('\t'))
      .filter((p) => p.length === 3)
      .map(([hash, date, subject]) => ({ hash, date, subject }))
    if (commits.length >= Math.min(n, 10)) return commits
  } catch {}

  try {
    const r = await fetch(`https://api.github.com/repos/${REPO}/commits?per_page=${n}`, {
      headers: { accept: 'application/vnd.github+json' },
      cache: 'force-cache'
    })
    if (r.ok) {
      const j = (await r.json()) as {
        sha: string
        commit: { message: string; author: { date: string } }
      }[]
      return j.map((c) => ({
        hash: c.sha.slice(0, 7),
        date: c.commit.author.date.slice(0, 10),
        subject: c.commit.message.split('\n')[0]
      }))
    }
  } catch {}

  return []
}
