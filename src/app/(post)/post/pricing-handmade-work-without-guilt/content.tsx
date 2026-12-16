import Link from 'next/link'
import { Image } from '@/components/image'
import { PageHeader } from '@/components/page-header'
import { P } from '@/components/paragraph'
import { Heading } from '@/components/heading'

const TITLE = 'Pricing Handmade Work Without the Guilt'

function Details() {
  return (
    <>
      <Image
        src="https://speedwell-cdn.gallop.software/images/layout-1/pexels-rachel-claire-5490970-lg.jpg"
        width={1400}
        height={933}
        alt="A bright boutique full of colourful clothes"
        wrap={true}
      />

      <P>
        If you’ve ever looked at your price tag and thought “who would pay
        that?”, you’re in good company. Underpricing is the most common problem
        I see, and it quietly wears makers out.
      </P>

      <Heading as="h2">Start with the numbers</Heading>

      <P>
        Materials, plus your time at a real hourly rate, plus a share of your
        costs (fees, packaging, tools), plus profit. That’s your price. Not what
        feels comfortable, not what the cheapest seller charges.
      </P>

      <Heading as="h2">Then handle the feelings</Heading>

      <P>
        Your price tells people what to expect. A fair price makes room for good
        materials, good service and a business that can still be here next year.
        The people who value that are your people.
      </P>

      <P>
        Grab the free{' '}
        <Link
          href="/freebies"
          prefetch={true}
        >
          pricing worksheet
        </Link>{' '}
        and run your best-seller through it this week.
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
