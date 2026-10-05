import React from "react"
import type { Metadata, Viewport } from 'next'
import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const instrumentSans = Instrument_Sans({ 
  subsets: ["latin"],
  variable: '--font-instrument',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({ 
  subsets: ["latin"],
  weight: "400",
  variable: '--font-instrument-serif',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ["latin"],
  variable: '--font-jetbrains',
  display: 'swap',
});

const BASE_URL = process.env.SITE_URL || 'https://arcenpay.com';

export const viewport: Viewport = {
  themeColor: '#000000',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'ArcenPay — The Protocol for On-Chain Subscriptions',
    template: '%s | ArcenPay',
  },
  description:
    'ArcenPay gives you the full stack to build, deploy, and scale crypto payment experiences — from subscriptions and usage billing to agent commerce and X402 micro-payments.',
  keywords: [
    'crypto payments', 'on-chain payments', 'web3 billing', 'subscription billing',
    'USDC payments', 'Stellar', 'Solana', 'BOT Chain', 'Arc', 'agent payments', 'X402', 'ArcenPay',
    'payment infrastructure', 'DeFi billing', 'non-custodial payments',
  ],
  authors: [{ name: 'ArcenPay', url: BASE_URL }],
  creator: 'ArcenPay',
  publisher: 'ArcenPay',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: BASE_URL,
    siteName: 'ArcenPay',
    title: 'ArcenPay — The Protocol for On-Chain Subscriptions',
    description:
      'Full-stack billing infrastructure for crypto products. Subscriptions, usage pricing, agent commerce, and X402 micro-payments — all non-custodial, on BOT Chain, Stellar, Solana, and Arc.',
    images: [
      {
        url: `${BASE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'ArcenPay — The Protocol for On-Chain Subscriptions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@arcenpay',
    creator: '@arcenpay',
    title: 'ArcenPay — The Protocol for On-Chain Subscriptions',
    description:
      'Full-stack billing infrastructure for crypto products. Subscriptions, usage pricing, agent commerce, and X402 micro-payments.',
    images: [`${BASE_URL}/og-image.png`],
  },
  alternates: {
    canonical: `${BASE_URL}/`,
  },
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${instrumentSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
