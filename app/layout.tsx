import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { FloatingWhatsApp } from '@/components/floating-whatsapp'
import { CursorEffect } from '@/components/cursor-effect'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Салон красоты | Астана',
  description: 'Салон красоты — международная сеть салонов красоты нового формата. Стрижки по технике TONI&GUY, уход за лицом, маникюр, лазерная эпиляция.',
  generator: 'v0.app',
  keywords: ['салон красоты', 'Астана', 'стрижка', 'маникюр', 'лазерная эпиляция', 'салон красоты'],
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1a1a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className={inter.variable}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
        <FloatingWhatsApp />
        <CursorEffect />
      </body>
    </html>
  )
}
