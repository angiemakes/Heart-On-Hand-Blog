import { PageWrapper } from '@/components/page-wrapper'
import { generatePageMetadata, type PageMetadata } from '@/utils/page-helpers'

import Hero from './_blocks/hero'
import Posts from './_blocks/posts'

function Content() {
  return (
    <>
      <Hero />
      <Posts />
    </>
  )
}

const metadata: PageMetadata = {
  title: 'The Heart On Hand Blog | Marketing & Money for Makers',
  description:
    'Honest articles for creative small-business owners: marketing that works, pricing handmade work, selling online and building a business with room for life.',
  slug: 'blog',
  featuredImage: {
    url: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-pixabay-221185-lg.jpg',
    width: 1400,
    height: 933,
  },
  focusKeyword: 'creative business blog',
  publishDate: '2026-12-16T00:00:00Z',
  modifiedDate: '2026-12-16T00:00:00Z',
  alternates: {
    canonical: '/blog',
  },
  authors: [{ name: 'Heart On Hand' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://heartonhand.com/blog',
    siteName: 'Heart On Hand',
    title: 'The Heart On Hand Blog | Marketing & Money for Makers',
    description:
      'Honest articles for creative small-business owners: marketing that works, pricing handmade work, selling online and building a business with room for life.',
    image: {
      url: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-pixabay-221185-lg.jpg',
      width: 1400,
      height: 933,
      alt: 'A tablet showing a product mood board',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Heart On Hand Blog | Marketing & Money for Makers',
    description:
      'Honest articles for creative small-business owners: marketing that works, pricing handmade work, selling online and building a business with room for life.',
    image:
      'https://speedwell-cdn.gallop.software/images/layout-1/pexels-pixabay-221185-lg.jpg',
  },
}

export const generateMetadata = () => generatePageMetadata(metadata)
export default function Page() {
  return (
    <PageWrapper metadata={metadata}>
      <Content />
    </PageWrapper>
  )
}
