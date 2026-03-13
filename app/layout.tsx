import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'The Diplomat - Corporate Email Translator',
  description: 'Transform angry emails into professional corporate communication',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
