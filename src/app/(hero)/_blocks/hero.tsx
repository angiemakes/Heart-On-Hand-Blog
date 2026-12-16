import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Image } from '@/components/image'
import { Section } from '@/components/section'
import { Columns, Column } from '@/components/columns'

export default function Hero() {
  return (
    <Section
      className="watercolor bg-accent2 pt-navbar overflow-hidden"
      innerAlign="full"
    >
      <Heading
        as="h1"
        color="text-accent4"
        fontSize="text-[clamp(4.5rem,17vw,16rem)]"
        fontWeight="font-normal"
        lineHeight="leading-[0.82]"
        letterSpacing="tracking-tight"
        textAlign="text-center"
        margin="mb-0"
        className="relative z-0 -mt-6 sm:-mt-10"
      >
        Heart <br />
        <span className="italic">On</span> Hand
      </Heading>
      <Columns
        cols="grid-cols-1 lg:grid-cols-[1fr_auto_1fr]"
        gap="gap-0 lg:gap-6"
        align="items-end"
        className="mx-auto max-w-[1500px] px-6"
      >
        <Column className="order-2 pb-6 text-center lg:order-1 lg:pb-24">
          <Paragraph
            color="text-accent3"
            fontSize="text-2xl sm:text-3xl"
            fontWeight="font-bold"
            lineHeight="leading-snug"
            textAlign="text-center"
            margin="mb-0"
          >
            Grow the creative business you&apos;ve been{' '}
            <span className="text-accent4">dreaming</span> about…
          </Paragraph>
        </Column>
        <Column className="order-1 lg:order-2">
          <Image
            src="https://speedwell-cdn.gallop.software/images/profiles/pexels-moose-photos-170195-1587009-md.jpg"
            width={700}
            height={1050}
            alt="Smiling creative business owner holding a bright orange notebook"
            rounded="rounded-t-full"
            lazy={false}
            className="relative z-10 mx-auto -mt-4 w-56 sm:-mt-20 sm:w-80 lg:-mt-48 lg:w-[26rem]"
          />
        </Column>
        <Column className="order-3 pb-16 text-center lg:pb-24">
          <Paragraph
            color="text-accent3"
            fontSize="text-2xl sm:text-3xl"
            fontWeight="font-bold"
            lineHeight="leading-snug"
            textAlign="text-center"
            margin="mb-0"
          >
            <span className="text-accent4">…without</span> losing the joy that
            started it all.
          </Paragraph>
        </Column>
      </Columns>
    </Section>
  )
}
