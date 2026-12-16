import { PageWrapper } from '@/components/page-wrapper'
import { generatePageMetadata, type PageMetadata } from '@/utils/page-helpers'

import Hero from './_blocks/hero'
import Episodes from './_blocks/episodes'
import Guest from './_blocks/guest'

function Content() {
  return (
    <>
      <Hero />
      <Episodes />
      <Guest />
    </>
  )
}

const metadata: PageMetadata = {
  title: 'The Heart On Hand Podcast | Marketing & Money for Makers',
  description:
    'A weekly podcast for creative small-business owners: honest talk about marketing and pricing, plus interviews with makers who built something they love.',
  slug: 'podcast',
  featuredImage: {
    url: 'https://speedwell-cdn.gallop.software/images/profiles/pexels-ekaterina-bolovtsova-5393594-lg.jpg',
    width: 1400,
    height: 2100,
  },
  focusKeyword: 'creative business podcast',
  publishDate: '2026-12-16T00:00:00Z',
  modifiedDate: '2026-12-16T00:00:00Z',
  alternates: {
    canonical: '/podcast',
  },
  authors: [{ name: 'Heart On Hand' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://heartonhand.com/podcast',
    siteName: 'Heart On Hand',
    title: 'The Heart On Hand Podcast | Marketing & Money for Makers',
    description:
      'A weekly podcast for creative small-business owners: honest talk about marketing and pricing, plus interviews with makers who built something they love.',
    image: {
      url: 'https://speedwell-cdn.gallop.software/images/profiles/pexels-ekaterina-bolovtsova-5393594-lg.jpg',
      width: 1400,
      height: 2100,
      alt: 'Heart On Hand podcast host',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Heart On Hand Podcast | Marketing & Money for Makers',
    description:
      'A weekly podcast for creative small-business owners: honest talk about marketing and pricing, plus interviews with makers who built something they love.',
    image:
      'https://speedwell-cdn.gallop.software/images/profiles/pexels-ekaterina-bolovtsova-5393594-lg.jpg',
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
