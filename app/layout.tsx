import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Algeria Opportunities - Scholarships & Internships',
  description: 'Find European scholarships and CS internships for Algerian students',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
