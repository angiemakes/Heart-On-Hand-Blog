import Link from 'next/link'
import { Image } from '@/components/image'
import { PageHeader } from '@/components/page-header'
import { P } from '@/components/paragraph'
import { Heading } from '@/components/heading'

const TITLE = 'A Simple Content Plan for Busy Makers'

function Details() {
  return (
    <>
      <Image
        src="https://speedwell-cdn.gallop.software/images/layout-1/pexels-diva-plavalaguna-6937932-lg.jpg"
        width={1400}
        height={933}
        alt="Planning content on a whiteboard"
        wrap={true}
      />

      <P>
        You don’t need to post every day. You need a rhythm you can keep up in
        your busiest season, not just your quietest one.
      </P>

      <Heading as="h2">Three posts, three jobs</Heading>

      <P>
        Each week: one post that shows the work (process, behind the scenes),
        one that helps (a tip, a story, a lesson) and one that sells (a product,
        an offer, a deadline). That’s it.
      </P>

      <Heading as="h2">Plan by season</Heading>

      <P>
        Map your year into making seasons, launch seasons and rest seasons, and
        let your content follow. Batch a month of “show the work” posts while
        you’re making anyway.
      </P>

      <P>
        The{' '}
        <Link
          href="/freebies"
          prefetch={true}
        >
          90-day content planner
        </Link>{' '}
        on the Freebies page has the whole thing laid out for you.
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
