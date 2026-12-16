export const baseURL =
  process.env.NEXT_PUBLIC_PRODUCTION_URL || 'http://localhost:3000'

// Default social-share image (public/images/share.jpg)
export const defaultOGImage = {
  url: `${baseURL.replace(/\/$/, '')}/images/share.jpg`,
  width: 1200,
  height: 630,
}

export const defaultSEOConfig = {
  creator: 'Heart On Hand',
  publisher: 'Heart On Hand',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': 30,
      'max-image-preview': 'large' as const,
      'max-snippet': 160,
    },
  },
}

// Global structured data that appears on every page
const siteURL = 'https://heartonhand.com'
const siteDescription =
  'Courses, a weekly podcast, a blog and free downloads that help makers, artists and creative small-business owners get seen, sell their work and grow without burning out.'

export const defaultStructuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteURL}#organization`,
    name: 'Heart On Hand',
    description: siteDescription,
    url: siteURL,
    logo: defaultOGImage.url,
    email: 'hello@heartonhand.com',
    areaServed: 'Worldwide',
    knowsAbout: [
      'Creative business marketing',
      'Pricing handmade work',
      'Selling handmade products online',
      'Email marketing for makers',
      'Content planning for small businesses',
    ],
    sameAs: [
      'https://instagram.com/heartonhand',
      'https://pinterest.com/heartonhand',
      'https://youtube.com/@heartonhand',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'hello@heartonhand.com',
      contactType: 'customer support',
      availableLanguage: 'English',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Heart On Hand',
    url: siteURL,
    description: siteDescription,
    publisher: {
      '@id': `${siteURL}#organization`,
    },
  },
]
