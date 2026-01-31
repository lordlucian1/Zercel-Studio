import './globals.css'
import React from 'react'
import type { Metadata } from 'next'
import Header from '../components/Header'
import Footer from '../components/Footer'

// TODO: Update this with the actual public URL of the website
const URL = 'https://www.zercel.studio';

export const metadata: Metadata = {
  metadataBase: new URL(URL),
  title: {
    default: 'Zercel Studio | High-Impact Digital Experiences',
    template: `%s | Zercel Studio`,
  },
  description: 'Zercel Studio is a design and development agency that creates high-impact digital experiences for startups, brands, and businesses.',
  keywords: ['web design', 'web development', 'digital experiences', 'branding', 'agency', 'react', 'next.js', 'three.js'],
  creator: 'Zercel Studio',
  publisher: 'Zercel Studio',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: URL,
  },
  openGraph: {
    title: 'Zercel Studio | High-Impact Digital Experiences',
    description: 'We design and build beautiful, fast, and reliable digital experiences.',
    url: URL,
    siteName: 'Zercel Studio',
    images: [
      {
        url: '/og-image.png', // TODO: Add an actual OG image at public/og-image.png
        width: 1200,
        height: 630,
        alt: 'Zercel Studio - High-Impact Digital Experiences',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zercel Studio | High-Impact Digital Experiences',
    description: 'We design and build beautiful, fast, and reliable digital experiences.',
    // TODO: Add your twitter handle
    // creator: '@zercel',
    images: ['/og-image.png'], // TODO: Add an actual OG image at public/og-image.png
  },
  // TODO: Add JSON-LD schema markup
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}