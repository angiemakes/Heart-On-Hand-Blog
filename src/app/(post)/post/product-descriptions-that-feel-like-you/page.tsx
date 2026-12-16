import { PageWrapper } from '@/components/page-wrapper'
import { generatePageMetadata, type PageMetadata } from '@/utils/page-helpers'
import { Content } from './content'

const metadata: PageMetadata = {
  title: 'Writing Product Descriptions That Feel Like You | Heart On Hand',
  description:
    'A simple three-part formula for product descriptions that sound like you, answer your buyers’ questions and actually sell your handmade work.',
  date: '2026-10-30',
  slug: 'product-descriptions-that-feel-like-you',
  featuredImage: {
    url: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-mareklevak-2265482-lg.jpg',
    width: 1400,
    height: 933,
  },
  categories: ['Selling'],
  alternates: {
    canonical: '/post/product-descriptions-that-feel-like-you',
  },
  authors: [{ name: 'Heart On Hand' }],
  openGraph: {
    title: 'Writing Product Descriptions That Feel Like You',
    description:
      'A simple three-part formula for product descriptions that sound like you, answer your buyers’ questions and actually sell your handmade work.',
    image: {
      url: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-mareklevak-2265482-lg.jpg',
      width: 1400,
      height: 933,
      alt: 'Browsing an online shop on a tablet',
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
