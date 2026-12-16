import { PageWrapper } from '@/components/page-wrapper'
import { generatePageMetadata, type PageMetadata } from '@/utils/page-helpers'

import Hero from './_blocks/hero'
import Palettes from './_blocks/palettes'
import Tokens from './_blocks/tokens'
import Preview from './_blocks/preview'

function Content() {
  return (
    <>
      <Hero />
      <Palettes />
      <Tokens />
      <Preview />
    </>
  )
}

const metadata: PageMetadata = {
  title: 'Heart On Hand Colours | Live Palette Switcher & Colour Tokens',
  description:
    'Every colour in the Heart On Hand theme, shown live. Pick a ready-made palette and watch the whole site recolour, then see each colour token and where it is used.',
  slug: 'style-guide/colors',
  featuredImage: {
    url: 'https://speedwell-cdn.gallop.software/images/profiles/pexels-moose-photos-170195-1587009-lg.jpg',
    width: 1400,
    height: 2100,
  },
  focusKeyword: 'theme colour palette',
  publishDate: '2026-12-16T00:00:00Z',
  modifiedDate: '2026-12-16T00:00:00Z',
  alternates: {
    canonical: '/style-guide/colors',
  },
  authors: [{ name: 'Heart On Hand' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://heartonhand.com/style-guide/colors',
    siteName: 'Heart On Hand',
    title: 'Heart On Hand Colours | Live Palette Switcher & Colour Tokens',
    description:
      'Every colour in the Heart On Hand theme, shown live. Pick a ready-made palette and watch the whole site recolour, then see each colour token and where it is used.',
    image: {
      url: 'https://speedwell-cdn.gallop.software/images/profiles/pexels-moose-photos-170195-1587009-lg.jpg',
      width: 1400,
      height: 2100,
      alt: 'The founder of Heart On Hand, smiling',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Heart On Hand Colours | Live Palette Switcher & Colour Tokens',
    description:
      'Every colour in the Heart On Hand theme, shown live. Pick a ready-made palette and watch the whole site recolour, then see each colour token and where it is used.',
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
