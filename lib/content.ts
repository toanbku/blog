// Posts from the old Notion site.

export const BORN = 1998

export const ARCHIVE_URL =
  'https://toan-ho.notion.site/Toan-Ho-Blog-76e5a1b0ab35411487a6260d89ff4255'

export const socials = [
  { label: 'GitHub', href: 'https://github.com/toanbku' },
  { label: 'X', href: 'https://x.com/toanbku' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/toanhq' }
]

export const posts = [
  { title: 'How to use AbortController', date: 'Jan 03 2023' },
  { title: 'Closure', date: 'Jan 28 2023' },
  { title: 'New Journey, New …Me', date: 'Apr 30 2024' }
]

// `*…*` is set in italics.
export const quotes = [
  {
    text: 'If you want to be a writer, you must do two things above all others: *read a lot and write a lot.*',
    by: 'Stephen King',
    source: 'On Writing'
  },
  { text: 'Perfect is the enemy *of good.*', by: 'Voltaire' },
  { text: 'Real artists *ship.*', by: 'Steve Jobs' },
  {
    text: 'A reader lives a thousand lives before he dies. *The man who never reads lives only one.*',
    by: 'George R.R. Martin',
    source: 'A Dance with Dragons'
  },
  { text: 'Make it work, make it right, *make it fast.*', by: 'Kent Beck' },
  {
    text: 'Any sufficiently advanced technology is *indistinguishable from magic.*',
    by: 'Arthur C. Clarke'
  }
]

// Things I've shipped. Only what I've chosen to show publicly.
export type Project = {
  name: string
  file: string
  tagline: string
  about: string
  url: string
  repo?: string
  ghRepo?: string
  platforms: string
  install?: string
  award?: string
  press: { outlet: string; href: string }[]
}

export const projects: Project[] = [
  {
    name: 'fMess',
    file: 'fmess.md',
    tagline: 'Messenger, back on your desktop.',
    about:
      'Meta killed the Messenger desktop app. This is a small native one: free, open source, a few MB, no server, never sees your password. Comes with Zalo, WhatsApp and Teams skins.',
    url: 'https://fmess.app',
    repo: 'https://github.com/toanbku/fmess',
    ghRepo: 'toanbku/fmess',
    platforms: 'macOS · Windows · Linux',
    install: 'brew install --cask toanbku/tap/fmess',
    press: [
      {
        outlet: 'GenK',
        href: 'https://genk.vn/tac-gia-viet-hoi-sinh-ung-dung-messenger-tren-may-tinh-cho-phep-doi-sang-giao-dien-zalo-va-whatsapp-165261103104012115.chn'
      },
      {
        outlet: 'CafeF',
        href: 'https://cafef.vn/tac-gia-viet-hoi-sinh-ung-dung-messenger-tren-may-tinh-cho-phep-doi-sang-giao-dien-zalo-va-whatsapp-188261103134240559.chn'
      },
      {
        outlet: 'CafeBiz',
        href: 'https://cafebiz.vn/tac-gia-viet-hoi-sinh-ung-dung-messenger-tren-may-tinh-cho-phep-doi-sang-giao-dien-zalo-va-whatsapp-176261103144505241.chn'
      },
      {
        outlet: 'Kiến Thức',
        href: 'https://kienthuc.net.vn/tac-gia-viet-hoi-sinh-messenger-tren-may-tinh-bang-ai-post1643531.html'
      }
    ]
  },
  {
    name: 'LP Agent',
    file: 'lp-agent.md',
    tagline: 'The data edge for every LP position.',
    about:
      'Liquidity tooling on Solana: tracks LP positions and automates opening, rebalancing and closing them on Meteora.',
    url: 'https://lpagent.io',
    platforms: 'web · Solana',
    award: '1st place, Road to Colosseum by Superteam Vietnam',
    press: [
      {
        outlet: 'Doanh Nhân Thị Trường',
        href: 'https://doanhnhanthitruong.vn/solana-superteam-vietnam-gioi-thieu-16-du-an-voi-tong-giai-thuong-10-000-usd-danh-cho-sau-doi-chien-thang/'
      }
    ]
  }
]

// What's on repeat. Official Spotify tracks only (ids checked via Spotify oEmbed).
export type Track = { title: string; spotify: string }

export const music = {
  artist: 'RPT MCK',
  tracks: [
    { title: 'IDK', spotify: '4oZqNyQWRIYB4hzrLNong1' },
    { title: 'Chìm Sâu', spotify: '4YMM05vannAm37Mp1dHK1V' },
    { title: 'Tại Vì Sao', spotify: '3MH9SzXnX4ZPz2jkDim6Sg' },
    { title: 'Thôi Em Đừng Đi', spotify: '7uFrpllPKxR1CNgaGCI0RH' },
    { title: 'Chỉ Một Đêm Nữa Thôi', spotify: '5ebpXrA4HRSoGd88qIs4M0' },
    { title: 'Anh Đã Ổn Hơn', spotify: '7tNOJfcsJEFArajqm5iKkm' }
  ] satisfies Track[]
}

// Places. Home first, then where I've been, then what's next.
export const travel = {
  home: { code: 'vn', country: 'Vietnam' },
  visited: [{ code: 'my', country: 'Malaysia', place: 'Kuching' }],
  next: [{ code: 'cn', country: 'China' }]
}
