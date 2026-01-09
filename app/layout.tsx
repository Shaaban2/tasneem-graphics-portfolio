import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "Tasneem's Graphics - Brand Identity & UI/UX Design",
  description: 'Elevating small businesses with big brand energy. Professional branding, UI/UX design, and illustrations.',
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
