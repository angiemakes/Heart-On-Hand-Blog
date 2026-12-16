import { PageWrapper } from '@/components/page-wrapper'
import { generatePageMetadata, type PageMetadata } from '@/utils/page-helpers'

import Collage from './_blocks/collage'
import Story from './_blocks/story'
import Values from './_blocks/values'
import Invite from './_blocks/invite'

function Content() {
  return (
    <>
      <Collage />
      <Story />
      <Values />
      <Invite />
    </>
  )
}

const metadata: PageMetadata = {
  title: 'About the Maker Behind Heart On Hand | Creative Mentor',
  description:
    'Meet the maker behind Heart On Hand: a three-time shop owner who helps creatives get seen, sell their work and grow a business that leaves room for a life.',
  slug: 'about',
  featuredImage: {
    url: 'https://speedwell-cdn.gallop.software/images/profiles/pexels-moose-photos-170195-1587009-lg.jpg',
    width: 1400,
    height: 2100,
  },
  focusKeyword: 'about heart on hand',
  publishDate: '2026-12-16T00:00:00Z',
  modifiedDate: '2026-12-16T00:00:00Z',
  alternates: {
    canonical: '/about',
  },
  authors: [{ name: 'Heart On Hand' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://heartonhand.com/about',
    siteName: 'Heart On Hand',
    title: 'About the Maker Behind Heart On Hand | Creative Mentor',
    description:
      'Meet the maker behind Heart On Hand: a three-time shop owner who helps creatives get seen, sell their work and grow a business that leaves room for a life.',
    image: {
      url: 'https://speedwell-cdn.gallop.software/images/profiles/pexels-moose-photos-170195-1587009-lg.jpg',
      width: 1400,
      height: 2100,
      alt: 'The founder of Heart On Hand',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About the Maker Behind Heart On Hand | Creative Mentor',
    description:
      'Meet the maker behind Heart On Hand: a three-time shop owner who helps creatives get seen, sell their work and grow a business that leaves room for a life.',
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
