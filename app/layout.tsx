import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from "next/font/google";
import Script from 'next/script';
import "./globals.css";
import ThemeClient from '@/components/ThemeClient';
import { JsonLdScript } from '@/components/JsonLdScript';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// Load fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: 'swap',
});

// Viewport configuration
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#4F46E5' },
    { media: '(prefers-color-scheme: dark)', color: '#1E1B4B' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

// Generate metadata
export const metadata: Metadata = {
  title: {
    default: 'Shadhana Occult World',
    template: '%s | Shadhana Occult World',
  },
  description: 'Professional astrology, vastu consultation, tarot reading, and spiritual healing services in Malda, West Bengal.',
  keywords: ['astrology', 'vastu', 'tarot', 'numerology', 'spiritual healing', 'Malda', 'West Bengal'],
  authors: [{ name: 'Shawon Saha' }],
  creator: 'Shawon Saha',
  publisher: 'Shadhana Occult World',
  metadataBase: new URL('https://shadhanaoccultworld.in'),
  openGraph: {
    title: 'Shadhana Occult World',
    description: 'Professional astrology, vastu consultation, tarot reading, and spiritual healing services in Malda, West Bengal.',
    url: 'https://shadhanaoccultworld.in',
    siteName: 'Shadhana Occult World',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180' },
    ],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="manifest" href="/site.webmanifest" />
        <JsonLdScript />
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17770767201"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17770767201');
          `}
        </Script>
        {/* Phone conversion tracking */}
        <Script id="google-phone-conversion" strategy="afterInteractive">
          {`
            gtag('config', 'AW-17770767201/aLgFCLz_xc8bEOHG4ZlC', {
              'phone_conversion_number': '73845 23907'
            });
          `}
        </Script>
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-200`} suppressHydrationWarning>
        <ThemeClient>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeClient>
      </body>
    </html>
  );
}
