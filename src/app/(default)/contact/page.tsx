import { PageWrapper } from '@/components/page-wrapper'
import { generatePageMetadata, type PageMetadata } from '@/utils/page-helpers'

import ContactForm from './_blocks/contact-form'
import ContactInfo from './_blocks/contact-info'

function Content() {
  return (
    <>
      <ContactForm />
      <ContactInfo />
    </>
  )
}

const metadata: PageMetadata = {
  title: 'Contact Heart On Hand | Courses, Podcast & Collabs',
  description:
    'Get in touch with Heart On Hand about courses, podcast guest spots or your creative business. I read every message and usually reply within two working days.',
  slug: 'contact',
  featuredImage: {
    url: 'https://speedwell-cdn.gallop.software/images/profiles/pexels-moose-photos-170195-1587009-lg.jpg',
    width: 1400,
    height: 2100,
  },
  focusKeyword: 'contact heart on hand',
  publishDate: '2026-12-16T00:00:00Z',
  modifiedDate: '2026-12-16T00:00:00Z',
  alternates: {
    canonical: '/contact',
  },
  authors: [{ name: 'Heart On Hand' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://heartonhand.com/contact',
    siteName: 'Heart On Hand',
    title: 'Contact Heart On Hand | Courses, Podcast & Collabs',
    description:
      'Get in touch with Heart On Hand about courses, podcast guest spots or your creative business. I read every message and usually reply within two working days.',
    image: {
      url: 'https://speedwell-cdn.gallop.software/images/profiles/pexels-moose-photos-170195-1587009-lg.jpg',
      width: 1400,
      height: 2100,
      alt: 'The founder of Heart On Hand',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Heart On Hand | Courses, Podcast & Collabs',
    description:
      'Get in touch with Heart On Hand about courses, podcast guest spots or your creative business. I read every message and usually reply within two working days.',
    image:
      'https://speedwell-cdn.gallop.software/images/profiles/pexels-moose-photos-170195-1587009-lg.jpg',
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
