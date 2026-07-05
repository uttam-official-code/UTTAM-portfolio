import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import ThemeProvider from '@/components/ThemeProvider'
import { LanguageProvider } from '@/contexts/LanguageContext'
import { LayoutProvider } from '@/contexts/LayoutContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Uttam Agarwal - Full Stack Developer (MERN Stack)',
  description: 'Portfolio of Uttam Agarwal, a Full Stack Developer and Computer Science student specializing in the MERN stack, REST APIs, and JWT authentication.',
  keywords: 'full stack developer, MERN stack, React, Node.js, MongoDB, portfolio',
  authors: [{ name: 'Uttam Agarwal' }],
  openGraph: {
    title: 'Uttam Agarwal - Full Stack Developer (MERN Stack)',
    description: 'Portfolio showcasing full-stack MERN development projects and experience',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <LanguageProvider>
          <ThemeProvider>
            <LayoutProvider>
              {children}
            </LayoutProvider>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
