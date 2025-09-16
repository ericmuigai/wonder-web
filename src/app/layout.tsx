import type { Metadata } from 'next'
import './globals.css'
import '../lib/fontawesome'

export const metadata: Metadata = {
  title: 'WonderWeb - Discover Amazing Websites to Cure Boredom',
  description: 'Explore 100+ hand-picked websites to cure boredom. Discover useful tools, fun games, creative experiences, and educational resources.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
