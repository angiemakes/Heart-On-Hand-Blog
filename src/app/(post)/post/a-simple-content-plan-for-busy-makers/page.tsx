import { PageWrapper } from '@/components/page-wrapper'
import { generatePageMetadata, type PageMetadata } from '@/utils/page-helpers'
import { Content } from './content'

const metadata: PageMetadata = {
  title: 'A Simple Content Plan for Busy Makers | Heart On Hand',
  description:
    'Three posts a week, planned around your making seasons: a gentle, realistic content rhythm that fits a handmade business and a busy creative life.',
  date: '2026-09-29',
  slug: 'a-simple-content-plan-for-busy-makers',
  featuredImage: {
    url: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-diva-plavalaguna-6937932-lg.jpg',
    width: 1400,
    height: 933,
  },
  categories: ['Marketing'],
  alternates: {
    canonical: '/post/a-simple-content-plan-for-busy-makers',
  },
  authors: [{ name: 'Heart On Hand' }],
  openGraph: {
    title: 'A Simple Content Plan for Busy Makers',
    description:
      'Three posts a week, planned around your making seasons: a gentle, realistic content rhythm that fits a handmade business and a busy creative life.',
    image: {
      url: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-diva-plavalaguna-6937932-lg.jpg',
      width: 1400,
      height: 933,
      alt: 'Planning content on a whiteboard',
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
