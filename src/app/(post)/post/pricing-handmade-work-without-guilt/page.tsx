import { PageWrapper } from '@/components/page-wrapper'
import { generatePageMetadata, type PageMetadata } from '@/utils/page-helpers'
import { Content } from './content'

const metadata: PageMetadata = {
  title: 'Pricing Handmade Work Without the Guilt | Heart On Hand',
  description:
    'A clear formula for pricing handmade work that pays you properly, plus how to handle the guilty feelings that come with charging what you’re worth.',
  date: '2026-10-14',
  slug: 'pricing-handmade-work-without-guilt',
  featuredImage: {
    url: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-rachel-claire-5490970-lg.jpg',
    width: 1400,
    height: 933,
  },
  categories: ['Money'],
  alternates: {
    canonical: '/post/pricing-handmade-work-without-guilt',
  },
  authors: [{ name: 'Heart On Hand' }],
  openGraph: {
    title: 'Pricing Handmade Work Without the Guilt',
    description:
      'A clear formula for pricing handmade work that pays you properly, plus how to handle the guilty feelings that come with charging what you’re worth.',
    image: {
      url: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-rachel-claire-5490970-lg.jpg',
      width: 1400,
      height: 933,
      alt: 'A bright boutique full of colourful clothes',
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
