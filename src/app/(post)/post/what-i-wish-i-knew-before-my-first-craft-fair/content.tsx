import Link from 'next/link'
import { Image } from '@/components/image'
import { PageHeader } from '@/components/page-header'
import { P } from '@/components/paragraph'
import { Heading } from '@/components/heading'

const TITLE = 'What I Wish I Knew Before My First Craft Fair'

function Details() {
  return (
    <>
      <Image
        src="https://speedwell-cdn.gallop.software/images/layout-1/pexels-cottonbro-4154192-lg.jpg"
        width={1400}
        height={2100}
        alt="Handmade bottled products held with care"
        wrap={true}
      />

      <P>
        My first craft fair, I brought far too much of one thing, nothing at a
        low price point, and no way for anyone to find me afterwards. I sold
        four items and went home with a sunburn.
      </P>

      <Heading as="h2">Bring a price ladder</Heading>

      <P>
        Have something small and easy (a card, a sticker, a mini), something in
        the middle, and one showpiece. People who aren’t ready for the big piece
        will still take a little bit of you home.
      </P>

      <Heading as="h2">Make it easy to remember you</Heading>

      <P>
        Every bag gets a card with your website and a reason to visit, like a
        discount code or a free download. Put a sign-up sheet or QR code on the
        table for your email list; the fair is over in a day, but those names
        keep buying for years.
      </P>

      <P>
        Want the full packing list and a pricing worksheet? They’re both on the{' '}
        <Link
          href="/freebies"
          prefetch={true}
        >
          Freebies page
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
