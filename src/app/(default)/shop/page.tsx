import { PageWrapper } from '@/components/page-wrapper'
import { generatePageMetadata, type PageMetadata } from '@/utils/page-helpers'

import Hero from './_blocks/hero'
import Downloads from './_blocks/downloads'
import Goods from './_blocks/goods'
import Perks from './_blocks/perks'

function Content() {
  return (
    <>
      <Hero />
      <Downloads />
      <Perks />
      <Goods />
    </>
  )
}

const metadata: PageMetadata = {
  title: 'Heart On Hand Shop | Workbooks, Templates & Studio Goods',
  description:
    'Workbooks, templates, planners and guides for makers, plus art prints, stickers, notebooks and enamel pins from the Heart On Hand studio.',
  slug: 'shop',
  featuredImage: {
    url: 'https://heartonhand.angiemakes.com/images/shop/pricing-workbook-lg.jpg',
    width: 1400,
    height: 1400,
  },
  focusKeyword: 'shop for makers',
  publishDate: '2026-12-16T00:00:00Z',
  modifiedDate: '2026-12-16T00:00:00Z',
  alternates: {
    canonical: '/shop',
  },
  authors: [{ name: 'Heart On Hand' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://heartonhand.com/shop',
    siteName: 'Heart On Hand',
    title: 'Heart On Hand Shop | Workbooks, Templates & Studio Goods',
    description:
      'Workbooks, templates, planners and guides for makers, plus art prints, stickers, notebooks and enamel pins from the Heart On Hand studio.',
    image: {
      url: 'https://heartonhand.angiemakes.com/images/shop/pricing-workbook-lg.jpg',
      width: 1400,
      height: 1400,
      alt: 'The Pricing Workbook from the Heart On Hand shop',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Heart On Hand Shop | Workbooks, Templates & Studio Goods',
    description:
      'Workbooks, templates, planners and guides for makers, plus art prints, stickers, notebooks and enamel pins from the Heart On Hand studio.',
    image:
      'https://heartonhand.angiemakes.com/images/shop/pricing-workbook-lg.jpg',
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
