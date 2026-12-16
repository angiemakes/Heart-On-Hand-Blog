import { PageWrapper } from '@/components/page-wrapper'
import { generatePageMetadata, type PageMetadata } from '@/utils/page-helpers'

import Hero from './_blocks/hero'
import Downloads from './_blocks/downloads'
import Quiz from './_blocks/quiz'
import Signup from './_blocks/signup'

function Content() {
  return (
    <>
      <Hero />
      <Downloads />
      <Quiz />
      <Signup />
    </>
  )
}

const metadata: PageMetadata = {
  title: 'Free Downloads for Makers & Creatives | Heart On Hand',
  description:
    'Free worksheets, checklists, templates and mini-courses to help you price your work, photograph your products, plan your content and grow your business.',
  slug: 'freebies',
  featuredImage: {
    url: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-cottonbro-4154192-lg.jpg',
    width: 1400,
    height: 2100,
  },
  focusKeyword: 'free resources for creative businesses',
  publishDate: '2026-12-16T00:00:00Z',
  modifiedDate: '2026-12-16T00:00:00Z',
  alternates: {
    canonical: '/freebies',
  },
  authors: [{ name: 'Heart On Hand' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://heartonhand.com/freebies',
    siteName: 'Heart On Hand',
    title: 'Free Downloads for Makers & Creatives | Heart On Hand',
    description:
      'Free worksheets, checklists, templates and mini-courses to help you price your work, photograph your products, plan your content and grow your business.',
    image: {
      url: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-cottonbro-4154192-lg.jpg',
      width: 1400,
      height: 2100,
      alt: 'Handmade products held with care',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Downloads for Makers & Creatives | Heart On Hand',
    description:
      'Free worksheets, checklists, templates and mini-courses to help you price your work, photograph your products, plan your content and grow your business.',
    image:
      'https://speedwell-cdn.gallop.software/images/layout-1/pexels-cottonbro-4154192-lg.jpg',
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
