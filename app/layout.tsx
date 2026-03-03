import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AmentaX — Learn from Top JEE & NEET Rankers',
  description: 'Connect with verified mentors who scored AIR 1-500. Get personalized guidance to ace JEE & NEET.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body">{children}</body>
    </html>
  )
}
