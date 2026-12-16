import type { Metadata } from 'next'
import './globals.css'
import { interTight, inter, bricolage, spaceMono } from '@/lib/fonts'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import HideOn from '@/components/layout/HideOn'
import WhatsAppFAB from '@/components/layout/WhatsAppFAB'
import StickyQuoteBar from '@/components/layout/StickyQuoteBar'

const SITE_URL = 'https://www.briks.au'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      'Briks Building Services | Adelaide Property Maintenance Coordination',
    template: '%s',
  },
  description:
    'Briks Building Services coordinates repairs and maintenance for Adelaide real estate agencies, property managers and landlords. Licensed independent trades, a price to approve first, photos and one invoice.',
  keywords: [
    'property maintenance coordination Adelaide',
    'real estate agency maintenance Adelaide',
    'rental property repairs Adelaide',
    'landlord maintenance Adelaide',
    'property maintenance Adelaide',
    'Adelaide building services',
    'Adelaide handyman',
    'Adelaide renovations',
    'emergency repairs Adelaide',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_AU',
    siteName: 'Briks Building Services',
    url: SITE_URL,
    title:
      'Briks Building Services | Adelaide Property Maintenance Coordination',
    description:
      'Briks organises repairs and maintenance in Adelaide for homeowners, landlords, property managers and agencies. One number, licensed independent trades.',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Briks Building Services, Adelaide repairs and maintenance',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Briks Building Services | Adelaide Property Maintenance Coordination',
    description:
      'Briks organises repairs and maintenance in Adelaide. One number, licensed independent trades, one invoice.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: {
    // Add when verified:
    // google: '',
    // other: { 'msvalidate.01': '' },
  },
  authors: [{ name: 'Briks Building Services', url: SITE_URL }],
  publisher: 'Briks Building Services Pty Ltd',
  category: 'Building & Construction Services',
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en-AU"
      className={`${interTight.variable} ${inter.variable} ${bricolage.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#ffffff] text-[#1a1a1a]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-[#1a1a1a] focus:px-4 focus:py-2 focus:text-white focus:shadow-lg"
        >
          Skip to content
        </a>
        <HideOn paths={['/card']}>
          <Navbar />
        </HideOn>
        <main id="main" className="flex-1 pb-16 md:pb-0">{children}</main>
        <HideOn paths={['/card']}>
          <Footer />
          <WhatsAppFAB />
          <StickyQuoteBar />
        </HideOn>
      </body>
    </html>
  )
}
