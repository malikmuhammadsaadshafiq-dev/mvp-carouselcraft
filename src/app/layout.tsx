import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import './globals.css'

const archivo = Archivo({ 
  subsets: ['latin'],
  variable: '--font-archivo',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'CarouselCraft - Transform Newsletters into LinkedIn Carousels',
  description: 'AI-powered SaaS tool that transforms newsletter content into LinkedIn-ready carousel PDFs with visual templates and scheduling.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="font-archivo antialiased">{children}</body>
    </html>
  )
}