import { PageWrapper } from '@/components/page-wrapper'
import { generatePageMetadata, type PageMetadata } from '@/utils/page-helpers'

import Hero from './_blocks/hero'
import Typography from './_blocks/typography'
import Elements from './_blocks/elements'
import Collages from './_blocks/collages'
import Backgrounds from './_blocks/backgrounds'
import Faq from './_blocks/faq'
import Pricing from './_blocks/pricing'
import Vibecoding from './_blocks/vibecoding'

function Content() {
  return (
    <>
      <Hero />
      <Typography />
      <Elements />
      <Collages />
      <Backgrounds />
      <Faq />
      <Pricing />
      <Vibecoding />
    </>
  )
}

const metadata: PageMetadata = {
  title: 'Heart On Hand Style Guide | Fonts, Collages & Components',
  description:
    'The Heart On Hand theme style guide: fonts, buttons, tags, photo collages, textured backgrounds, accordions and pricing tables, with a live colour palette switcher.',
  slug: 'style-guide',
  featuredImage: {
    url: 'https://speedwell-cdn.gallop.software/images/profiles/pexels-moose-photos-170195-1587009-lg.jpg',
    width: 1400,
    height: 2100,
  },
  focusKeyword: 'theme style guide',
  publishDate: '2026-12-16T00:00:00Z',
  modifiedDate: '2026-12-16T00:00:00Z',
  alternates: {
    canonical: '/style-guide',
  },
  authors: [{ name: 'Heart On Hand' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://heartonhand.com/style-guide',
    siteName: 'Heart On Hand',
    title: 'Heart On Hand Style Guide | Fonts, Collages & Components',
    description:
      'The Heart On Hand theme style guide: fonts, buttons, tags, photo collages, textured backgrounds, accordions and pricing tables, with a live colour palette switcher.',
    image: {
      url: 'https://speedwell-cdn.gallop.software/images/profiles/pexels-moose-photos-170195-1587009-lg.jpg',
      width: 1400,
      height: 2100,
      alt: 'The founder of Heart On Hand, smiling',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Heart On Hand Style Guide | Fonts, Collages & Components',
    description:
      'The Heart On Hand theme style guide: fonts, buttons, tags, photo collages, textured backgrounds, accordions and pricing tables, with a live colour palette switcher.',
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
