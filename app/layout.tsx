import type { Metadata, Viewport } from 'next'
import { Iosevka_Charon_Mono } from 'next/font/google'
import './globals.css'

const mono = Iosevka_Charon_Mono({
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  weight: ['400', '700'],
  variable: '--font-mono'
})

const description = 'Toan Ho. Born 1998. Maker of fMess.'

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
  themeColor: '#0e0e0d',
  colorScheme: 'dark'
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang='en' className={mono.variable}>
      <body>{children}</body>
    </html>
  )
}
