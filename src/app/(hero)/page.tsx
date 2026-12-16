import { PageWrapper } from '@/components/page-wrapper'
import { generatePageMetadata, type PageMetadata } from '@/utils/page-helpers'
import { defaultOGImage } from '@/app/metadata'

import Hero from './_blocks/hero'
import Intro from './_blocks/intro'
import Quiz from './_blocks/quiz'
import Freebies from './_blocks/freebies'
import Podcast from './_blocks/podcast'
import Blog from './_blocks/blog'
import Courses from './_blocks/courses'
import Testimonials from './_blocks/testimonials'
import Hello from './_blocks/hello'
import Newsletter from './_blocks/newsletter'

function Content() {
  return (
    <>
      <Hero />
      <Intro />
      <Quiz />
      <Freebies />
      <Podcast />
      <Blog />
      <Courses />
      <Testimonials />
      <Hello />
      <Newsletter />
    </>
  )
}

const title = 'Heart On Hand | Courses & Podcast for Creative Businesses'
const description =
  'Courses, a weekly podcast and free downloads that help makers, artists and creatives get seen, sell their work and grow a business without burning out.'

const metadata: PageMetadata = {
  title,
  description,
  keywords: [
    'creative business coaching',
    'courses for makers',
    'handmade business tips',
    'marketing for creatives',
    'creative business podcast',
    'sell handmade online',
  ],
  publishDate: '2026-12-16T00:00:00Z',
  modifiedDate: '2026-12-16T00:00:00Z',
  alternates: {
    canonical: '/',
  },
  authors: [{ name: 'Heart On Hand' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://heartonhand.com/',
    siteName: 'Heart On Hand',
    title,
    description,
    image: { ...defaultOGImage, alt: 'Heart On Hand logo' },
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    image: defaultOGImage.url,
  },
  structuredData: [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://heartonhand.com',
        },
      ],
    },
  ],
}

export const generateMetadata = () => generatePageMetadata(metadata)
export default function Page() {
  return (
    <PageWrapper metadata={metadata}>
      <Content />
    </PageWrapper>
  )
}
