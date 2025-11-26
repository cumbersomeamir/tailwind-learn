import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tailwind CSS Interactive Learning',
  description: 'Learn Tailwind CSS by typing and seeing results in real-time',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}

