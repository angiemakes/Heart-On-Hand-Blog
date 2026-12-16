import Link from 'next/link'
import { Image } from '@/components/image'
import { PageHeader } from '@/components/page-header'
import { P } from '@/components/paragraph'
import { Heading } from '@/components/heading'

const TITLE = 'Instagram Is Not Your Whole Business'

function Details() {
  return (
    <>
      <Image
        src="https://speedwell-cdn.gallop.software/images/layout-1/pexels-pixabay-221185-lg.jpg"
        width={1400}
        height={933}
        alt="Hands holding a tablet with a product mood board"
        wrap={true}
      />

      <P>
        For years my whole shop lived inside one app. When it was going well, it
        felt like magic. When the algorithm changed (again), my sales dropped by
        half overnight, and I realised I had built my business on land I didn’t
        own.
      </P>

      <Heading as="h2">Rent versus own</Heading>

      <P>
        Social media is rented space. It’s wonderful for being discovered, but
        the platform decides who sees you. Your website and your email list are
        owned space: nobody can switch them off or bury your posts.
      </P>

      <Heading as="h2">Three places to build instead</Heading>

      <P>
        First, a simple website where every product and offer lives. Second, an
        email list, even a tiny one; a hundred people who asked to hear from you
        are worth more than a thousand passive followers. Third, one
        search-friendly channel such as Pinterest or a blog, where your work
        keeps being found for months.
      </P>

      <P>
        Keep posting where you enjoy it. Just make every post point somewhere
        you own. If you want a head start, my{' '}
        <Link
          href="/courses"
          prefetch={true}
        >
          Email Garden course
        </Link>{' '}
        walks you through building that list one week at a time.
      </P>
    </>
  )
}

export function Content() {
  return (
    <>
      <PageHeader>{TITLE}</PageHeader>
      <Details />
    </>
  )
}

export function BlogContent() {
  return (
    <>
      <Heading as="h2">{TITLE}</Heading>
      <Details />
    </>
  )
}
