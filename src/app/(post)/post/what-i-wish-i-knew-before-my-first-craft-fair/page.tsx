import { PageWrapper } from '@/components/page-wrapper'
import { generatePageMetadata, type PageMetadata } from '@/utils/page-helpers'
import { Content } from './content'

const metadata: PageMetadata = {
  title: 'What I Wish I Knew Before My First Craft Fair | Heart On Hand',
  description:
    'Stock levels, pricing, display and follow-up: the honest lessons from my first craft fair, so your first (or next) market goes a whole lot better.',
  date: '2026-11-25',
  slug: 'what-i-wish-i-knew-before-my-first-craft-fair',
  featuredImage: {
    url: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-cottonbro-4154192-lg.jpg',
    width: 1400,
    height: 2100,
  },
  categories: ['Money'],
  alternates: {
    canonical: '/post/what-i-wish-i-knew-before-my-first-craft-fair',
  },
  authors: [{ name: 'Heart On Hand' }],
  openGraph: {
    title: 'What I Wish I Knew Before My First Craft Fair',
    description:
      'Stock levels, pricing, display and follow-up: the honest lessons from my first craft fair, so your first (or next) market goes a whole lot better.',
    image: {
      url: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-cottonbro-4154192-lg.jpg',
      width: 1400,
      height: 2100,
      alt: 'Handmade bottled products held with care',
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
