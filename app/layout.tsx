import type { Metadata, Viewport } from 'next'
import { Noto_Sans_JP } from 'next/font/google'

import './globals.css'

const _notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-sans-jp',
})

export const metadata: Metadata = {
  title: 'お友達紹介キャンペーン | ライファー無料FP相談',
  description:
    'ライファーの無料FP相談 お友達紹介キャンペーン。ご紹介者もお友達もお得な特典付き。',
}

export const viewport: Viewport = {
  themeColor: '#2e9e6e',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
