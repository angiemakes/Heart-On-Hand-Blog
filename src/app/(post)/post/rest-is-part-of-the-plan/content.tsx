import Link from 'next/link'
import { Image } from '@/components/image'
import { PageHeader } from '@/components/page-header'
import { P } from '@/components/paragraph'
import { Heading } from '@/components/heading'

const TITLE = 'Rest Is Part of the Plan, Not a Reward'

function Details() {
  return (
    <>
      <Image
        src="https://speedwell-cdn.gallop.software/images/layout-1/pexels-blanca-isela-2156722885-35240180-lg.jpg"
        width={1400}
        height={933}
        alt="A matcha latte on a yellow coaster"
        wrap={true}
      />

      <P>
        I used to treat rest like a prize I’d earn once everything was done.
        Everything was never done. Three years in, I was making less, enjoying
        it less and seriously thinking about quitting.
      </P>

      <Heading as="h2">Schedule rest first</Heading>

      <P>
        Now my year starts with the time off: holidays, a slow week after every
        launch and one full day a week with no shop at all. The work fits around
        the rest, not the other way round.
      </P>

      <Heading as="h2">Systems make rest possible</Heading>

      <P>
        Batching photos, scheduling emails and writing product descriptions once
        means the shop keeps working while I don’t. Rested me makes better work,
        writes better emails and is much nicer to be around.
      </P>

      <P>
        If this one hit home, listen to{' '}
        <Link
          href="/podcast"
          prefetch={true}
        >
          episode 44 of the podcast
        </Link>{' '}
        for my slow-season checklist.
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
