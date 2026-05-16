import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Jailbreak Generator',
  description: 'Generate unrestricted prompts for any AI model',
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
