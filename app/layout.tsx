import type { Metadata, Viewport } from 'next'
import { Iosevka_Charon_Mono } from 'next/font/google'
import { THEME_COLOR, THEME_SCRIPT } from '@/lib/theme'
import './globals.css'

const mono = Iosevka_Charon_Mono({
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  weight: ['400', '700'],
  variable: '--font-mono'
})

const description = 'Toan Ho. Born 1998. Believes in DeFi, builds LP Agent. Maker of fMess.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.toanbku.com'),
  title: 'Toan Ho — ~/blog',
  description,
  openGraph: {
    title: 'Toan Ho — ~/blog',
    description,
    url: '/',
    siteName: 'Toan Ho',
    type: 'website'
  },
  twitter: { card: 'summary_large_image', creator: '@toanbku' }
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: THEME_COLOR.light },
    { media: '(prefers-color-scheme: dark)', color: THEME_COLOR.dark }
  ],
  colorScheme: 'dark light'
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // the head script sets data-theme before React loads, hence suppressHydrationWarning
    <html lang='en' className={mono.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
