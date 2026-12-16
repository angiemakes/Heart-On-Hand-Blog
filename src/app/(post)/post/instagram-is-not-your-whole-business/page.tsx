import { PageWrapper } from '@/components/page-wrapper'
import { generatePageMetadata, type PageMetadata } from '@/utils/page-helpers'
import { Content } from './content'

const metadata: PageMetadata = {
  title: 'Instagram Is Not Your Whole Business | Heart On Hand',
  description:
    'Why relying on one social app is risky for makers, and the three places to build instead so your sales don’t vanish every time the algorithm changes.',
  date: '2026-12-09',
  slug: 'instagram-is-not-your-whole-business',
  featuredImage: {
    url: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-pixabay-221185-lg.jpg',
    width: 1400,
    height: 933,
  },
  categories: ['Marketing'],
  alternates: {
    canonical: '/post/instagram-is-not-your-whole-business',
  },
  authors: [{ name: 'Heart On Hand' }],
  openGraph: {
    title: 'Instagram Is Not Your Whole Business',
    description:
      'Why relying on one social app is risky for makers, and the three places to build instead so your sales don’t vanish every time the algorithm changes.',
    image: {
      url: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-pixabay-221185-lg.jpg',
      width: 1400,
      height: 933,
      alt: 'Hands holding a tablet with a product mood board',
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
