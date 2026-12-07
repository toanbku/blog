import { accent, bold, dim, runsToAnsi } from './ansi'
import { getArticles } from './articles'
import { AVATAR } from './avatar'
import { BORN, projects, socials, travel } from './content'

// Plain-text version of the site for `curl -L toanbku.com`, with 24-bit ANSI colours.

export function cliText() {
  const avatar = AVATAR.map((row) => '  ' + runsToAnsi(row))
  const ship = projects[0]
  const pad = (k: string) => dim(k.padEnd(13))

  const lines = [
    '',
    ...avatar,
    '',
    `  ${bold('Toan Ho.')} Born ${BORN}.`,
    '',
    '  I believe in DeFi. I think it can make finance better.',
    `  That's what ${accent('LP Agent')} is for.`,
    '',
    '  I live by feelings, and for my family and friends.',
    ''
  ]
  if (ship) {
    lines.push(
      `  ${pad('latest ship')}${accent(ship.name)} · ${ship.tagline}`,
      `  ${pad('')}${ship.url}`,
      `  ${pad('featured in')}${ship.press.map((p) => p.outlet).join(', ')}`,
      ''
    )
  }
  const winner = projects.find((p) => p.award)
  if (winner)
    lines.push(
      `  ${pad('latest win')}${accent(winner.name)} · ${winner.award}`,
      `  ${pad('')}${winner.url}`,
      ''
    )
  lines.push(
    `  ${pad('been to')}${[travel.home, ...travel.visited].map((c) => c.country).join(', ')}`,
    `  ${pad('next stop')}${travel.next.map((c) => c.country).join(', ')}`,
    ''
  )
  const latest = getArticles()[0]
  if (latest)
    lines.push(
      `  ${pad('latest post')}${accent(latest.title)}`,
      `  ${pad('')}https://toanbku.com/articles/${latest.slug}`,
      ''
    )
  lines.push(`  ${pad('dance')}${accent('curl -L toanbku.com/dance')}`, '')
  for (const s of socials) lines.push(`  ${pad(s.label.toLowerCase())}${s.href}`)
  lines.push(
    '',
    `  ${dim('the interactive one lives at')} ${accent('https://toanbku.com')}`,
    '',
    ''
  )
  return lines.join('\n')
}
