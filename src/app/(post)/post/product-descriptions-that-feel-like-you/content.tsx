import Link from 'next/link'
import { Image } from '@/components/image'
import { PageHeader } from '@/components/page-header'
import { P } from '@/components/paragraph'
import { Heading } from '@/components/heading'

const TITLE = 'Writing Product Descriptions That Feel Like You'

function Details() {
  return (
    <>
      <Image
        src="https://speedwell-cdn.gallop.software/images/layout-1/pexels-mareklevak-2265482-lg.jpg"
        width={1400}
        height={933}
        alt="Browsing an online shop on a tablet"
        wrap={true}
      />

      <P>
        Most product descriptions read like a label: size, material, care
        instructions. That information matters, but it isn’t what makes someone
        fall in love with your work.
      </P>

      <Heading as="h2">The three-part formula</Heading>

      <P>
        Start with a feeling: where it lives, who it’s for or the moment it’s
        made for. Then the story: how you made it and what makes it different.
        Finish with the facts, laid out so they’re easy to scan.
      </P>

      <Heading as="h2">Write like you talk</Heading>

      <P>
        Read it out loud. If you wouldn’t say it to a customer at your stall,
        rewrite it. Your voice is the one thing nobody else can copy.
      </P>

      <P>
        We go much deeper on listings, photos and pricing in{' '}
        <Link
          href="/courses"
          prefetch={true}
        >
          Shop Launch Lab
        </Link>{' '}
        .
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
