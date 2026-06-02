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
          "streetAddress": "X5WC+3Q5, Nityanandapur Rd, Nityanandapur",
          "addressLocality": "Malda",
          "addressRegion": "West Bengal",
          "postalCode": "732142",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 24.995139,
          "longitude": 88.172000
        },
        "sameAs": [
          "https://maps.app.goo.gl/BweyMfgFa4WgkLdV9",
          "https://www.facebook.com/share/1G5LyLDRGb/"
        ],
        "description": "Shadhana Occult World offers astrology, vastu consultation, tarot reading, numerology, and other spiritual services in Malda, West Bengal.",
        "openingHours": "Mo-Sa 10:00-19:00",
        "priceRange": "₹₹",
        "paymentAccepted": "Cash, UPI, Bank Transfer",
        "areaServed": "IN",
        "logo": "https://shadhanaoccultworld.in/images/logo_new.jpeg",
        "hasMap": "https://maps.app.goo.gl/BweyMfgFa4WgkLdV9"
      })
    }
  };
}
