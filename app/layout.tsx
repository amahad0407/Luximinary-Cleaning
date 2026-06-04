import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { FloatingQuoteButton } from '@/components/layout/FloatingQuoteButton'
import { DemoBanner } from '@/components/layout/DemoBanner'

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

export const metadata: Metadata = {
  title: "Luminary Clean Co. | Premium Residential & Commercial Cleaning",
  description: 'Experience spotless results with premium cleaning services.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className={`${playfair.variable} ${inter.variable}`}>
      <body style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }} className='antialiased'>
        <DemoBanner />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingQuoteButton />
      </body>
    </html>
  )
}