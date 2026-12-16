import { PageWrapper } from '@/components/page-wrapper'
import { generatePageMetadata, type PageMetadata } from '@/utils/page-helpers'
import { Content } from './content'

const metadata: PageMetadata = {
  title: 'Rest Is Part of the Plan, Not a Reward | Heart On Hand',
  description:
    'Burnout nearly closed my shop. Here’s how I build rest into my business calendar now, the systems that make it possible, and why my sales went up.',
  date: '2026-11-12',
  slug: 'rest-is-part-of-the-plan',
  featuredImage: {
    url: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-blanca-isela-2156722885-35240180-lg.jpg',
    width: 1400,
    height: 933,
  },
  categories: ['Mindset'],
  alternates: {
    canonical: '/post/rest-is-part-of-the-plan',
  },
  authors: [{ name: 'Heart On Hand' }],
  openGraph: {
    title: 'Rest Is Part of the Plan, Not a Reward',
    description:
      'Burnout nearly closed my shop. Here’s how I build rest into my business calendar now, the systems that make it possible, and why my sales went up.',
    image: {
      url: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-blanca-isela-2156722885-35240180-lg.jpg',
      width: 1400,
      height: 933,
      alt: 'A matcha latte on a yellow coaster',
    },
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
