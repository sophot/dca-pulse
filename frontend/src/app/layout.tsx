import type { Metadata } from 'next'
import { Space_Grotesk } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-grotesk',
})

export const metadata: Metadata = {
  title: 'Investor Calculator',
  description: 'Calculate investment returns with dollar-cost averaging',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.className} bg-background text-foreground antialiased`}>
        {children}
      </body>
    </html>
  )
}
