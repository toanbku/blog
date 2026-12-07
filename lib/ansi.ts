// 24-bit ANSI colour helpers for the curl versions of the site.

const ESC = '\x1b['
export const reset = `${ESC}0m`

export const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  return `${ESC}38;2;${(n >> 16) & 255};${(n >> 8) & 255};${n & 255}m`
}

export const bold = (s: string) => `${ESC}1m${s}${reset}`
export const dim = (s: string) => `${rgb('#7d786e')}${s}${reset}`
export const accent = (s: string) => `${rgb('#f2c94c')}${s}${reset}`

/** [text, colour] runs -> one coloured line ("" colour = plain) */
export const runsToAnsi = (runs: [string, string][]) =>
  runs.map(([t, c]) => (c ? rgb(c) + t + reset : t)).join('')
