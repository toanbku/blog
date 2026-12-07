import { AVATAR } from './avatar'
import { BORN, projects, socials, travel } from './content'

// Plain-text version of the site for `curl -L toanbku.com`, with 24-bit ANSI colours.

const ESC = '\x1b['
const reset = `${ESC}0m`
const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  return `${ESC}38;2;${(n >> 16) & 255};${(n >> 8) & 255};${n & 255}m`
}
const bold = (s: string) => `${ESC}1m${s}${reset}`
const dim = (s: string) => `${rgb('#7d786e')}${s}${reset}`
const accent = (s: string) => `${rgb('#f2c94c')}${s}${reset}`

export function cliText() {
  const avatar = AVATAR.map(
    (row) => '  ' + row.map(([t, c]) => (c ? rgb(c) + t + reset : t)).join('')
  )
  const ship = projects[0]
  const pad = (k: string) => dim(k.padEnd(13))

  const lines = [
    '',
    ...avatar,
    '',
    `  ${bold('Toan Ho.')} Born ${BORN}.`,
    '',
    '  Not sure who I am yet.',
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
  for (const s of socials) lines.push(`  ${pad(s.label.toLowerCase())}${s.href}`)
  lines.push(
    '',
    `  ${dim('the interactive one lives at')} ${accent('https://toanbku.com')}`,
    '',
    ''
  )
  return lines.join('\n')
}
