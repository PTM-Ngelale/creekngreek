import type { Metadata } from 'next'
import { Bodoni_Moda, Jost, Space_Mono } from 'next/font/google'
import './globals.css'

const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-bodoni',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jost',
  display: 'swap',
})

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Creek'n'Greek × Greek Imperial",
  description:
    'Luxury resort & lounge and exclusive nightclub — one address, two worlds of Mediterranean opulence on the Niger Delta. GRA Phase 3, Port Harcourt.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${bodoni.variable} ${jost.variable} ${spaceMono.variable}`}>
        {children}
      </body>
    </html>
  )
}
