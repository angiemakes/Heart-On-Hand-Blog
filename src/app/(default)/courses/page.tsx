import { PageWrapper } from '@/components/page-wrapper'
import { generatePageMetadata, type PageMetadata } from '@/utils/page-helpers'

import Hero from './_blocks/hero'
import Library from './_blocks/library'
import MemberLogin from './_blocks/member-login'

function Content() {
  return (
    <>
      <Hero />
      <Library />
      <MemberLogin />
    </>
  )
}

const metadata: PageMetadata = {
  title: 'Online Courses for Creative Businesses | Heart On Hand',
  description:
    'Self-paced courses for makers: get seen online, launch a shop that sells and grow an email list that buys again, with lifetime access and friendly support.',
  slug: 'courses',
  featuredImage: {
    url: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-diva-plavalaguna-6937932-lg.jpg',
    width: 1400,
    height: 933,
  },
  focusKeyword: 'courses for creative businesses',
  publishDate: '2026-12-16T00:00:00Z',
  modifiedDate: '2026-12-16T00:00:00Z',
  alternates: {
    canonical: '/courses',
  },
  authors: [{ name: 'Heart On Hand' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://heartonhand.com/courses',
    siteName: 'Heart On Hand',
    title: 'Online Courses for Creative Businesses | Heart On Hand',
    description:
      'Self-paced courses for makers: get seen online, launch a shop that sells and grow an email list that buys again, with lifetime access and friendly support.',
    image: {
      url: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-diva-plavalaguna-6937932-lg.jpg',
      width: 1400,
      height: 933,
      alt: 'Planning a creative business on a whiteboard',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Online Courses for Creative Businesses | Heart On Hand',
    description:
      'Self-paced courses for makers: get seen online, launch a shop that sells and grow an email list that buys again, with lifetime access and friendly support.',
    image:
      'https://speedwell-cdn.gallop.software/images/layout-1/pexels-diva-plavalaguna-6937932-lg.jpg',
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
