import type { Metadata } from 'next'
import { Playfair_Display, Source_Serif_4, Space_Grotesk } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
})

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-source-serif',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Savage Mercies | God is Good and Dangerous',
  description: 'Weekly insights on suffering, sovereignty, and hope for those who want more than platitudes.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${sourceSerif.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-ivory text-graphite antialiased">
        {children}
      </body>
    </html>
  )
}
