import { Metadata } from 'next';

export function generateStructuredData(): Metadata {
  return {
    metadataBase: new URL('https://shadhanaoccultworld.in'),
    title: 'Shadhana Occult World - Astrology & Spiritual Services',
    description: 'Professional astrology, vastu consultation, tarot reading, and spiritual guidance services in Malda, West Bengal.',
    openGraph: {
      title: 'Shadhana Occult World',
      description: 'Professional astrology, vastu consultation, tarot reading, and spiritual guidance services in Malda, West Bengal.',
      url: 'https://shadhanaoccultworld.in',
      siteName: 'Shadhana Occult World',
      images: [
        {
          url: '/images/logo_new.jpeg',
          width: 800,
          height: 600,
          alt: 'Shadhana Occult World Logo',
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Shadhana Occult World',
      description: 'Professional astrology and spiritual services in Malda, West Bengal.',
      images: ['/images/logo_new.jpeg'],
    },
    other: {
      'application-ld+json': JSON.stringify({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Shadhana Occult World",
        "image": "https://shadhanaoccultworld.in/images/logo_new.jpeg",
        "url": "https://shadhanaoccultworld.in/",
        "telephone": "+91 73845 23907",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Rishi Bankim Chandra Municipal Market, B.G. Road, P.O.- Mokdumpur, P.S.- English Bazar",
          "addressLocality": "Malda",
          "addressRegion": "West Bengal",
          "postalCode": "732103",
          "addressCountry": "IN"
        },
        "sameAs": [
          "https://www.google.com/maps/search/?api=1&query=Rishi%20Bankim%20Chandra%20Municipal%20Market%2C%20B.G.%20Road%2C%20Mokdumpur%2C%20Malda%20732103",
          "https://www.facebook.com/share/1G5LyLDRGb/"
        ],
        "description": "Shadhana Occult World offers astrology, vastu consultation, tarot reading, numerology, and other spiritual services in Malda, West Bengal.",
        "openingHours": "Mo-Sa 10:00-19:00",
        "priceRange": "₹₹",
        "paymentAccepted": "Cash, UPI, Bank Transfer",
        "areaServed": "IN",
        "logo": "https://shadhanaoccultworld.in/images/logo_new.jpeg",
        "hasMap": "https://www.google.com/maps/search/?api=1&query=Rishi%20Bankim%20Chandra%20Municipal%20Market%2C%20B.G.%20Road%2C%20Mokdumpur%2C%20Malda%20732103"
      })
    }
  };
}
