import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import Navbar from '@/components/Navbar'
import './globals.css'

// Font configuration
const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
})

export const metadata: Metadata = {
  title: 'Velvety - Natural Organic Skincare',
  description: 'Indigenous-owned skincare company. 100% natural, certified organic products inspired by traditional First Nations knowledge.',
  keywords: 'skincare, organic, natural, indigenous, first nations, facial care, body care, essential oils',
  authors: [{ name: 'Velvety' }],
  openGraph: {
    title: 'Velvety - Natural Organic Skincare',
    description: 'Discover our 100% natural skincare products, rooted in traditional knowledge and proven by science.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="min-h-screen bg-white font-sans antialiased">
        {/* Navbar - S'affiche sur toutes les pages */}
        <Navbar />
        
        {/* Main content */}
        <main>
          {children}
        </main>
        
        {/* Simple footer pour le layout (optionnel - vous avez déjà un footer dans page.tsx) */}
        {/* Ce footer apparaîtra seulement si vous ne mettez pas de footer dans vos pages */}
      </body>
    </html>
  )
}