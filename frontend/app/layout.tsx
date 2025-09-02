import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Date Me - Find Your Perfect Match',
  description: 'A modern dating platform to connect with amazing people and find your perfect match.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-romantic">
          {children}
        </div>
      </body>
    </html>
  )
}
