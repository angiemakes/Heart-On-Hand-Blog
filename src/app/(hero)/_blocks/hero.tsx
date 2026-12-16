import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Span } from '@/components/span'
import { Button } from '@/components/button'
import { Image } from '@/components/image'
import { Section } from '@/components/section'
import { Columns, Column } from '@/components/columns'
import arrowRightIcon from '@iconify/icons-heroicons/arrow-right-20-solid'

export default function Hero() {
  return (
    <Section
      className="watercolor bg-accent2 pt-navbar pb-20 sm:pb-28"
      innerAlign="wide"
    >
      <Columns
        cols="grid-cols-1 lg:grid-cols-[1.15fr_1fr]"
        gap="gap-14 lg:gap-20"
        align="items-center"
        className="pt-10 lg:pt-16"
      >
        <Column>
          <Label
            fontFamily="font-heading2"
            letterSpacing="tracking-[0.25em]"
            textTransform="uppercase"
            color="text-accent3"
            margin="mb-6"
          >
            A little school for makers
          </Label>
          <Heading
            as="h1"
            color="text-accent3"
            fontSize="text-[clamp(3.75rem,9vw,8rem)]"
            fontWeight="font-normal"
            lineHeight="leading-[0.9]"
            margin="mb-8"
          >
            Heart <span className="italic text-accent6">On</span>{' '}
            <br className="hidden sm:block" />
            Hand
          </Heading>
          <Paragraph
            color="text-accent3"
            fontSize="text-xl sm:text-2xl"
            fontWeight="font-semibold"
            lineHeight="leading-snug"
            margin="mb-4"
            className="max-w-lg"
          >
            Make the work you love, and let it pay the bills.
          </Paragraph>
          <Paragraph
            color="text-accent3"
            margin="mb-10"
            className="max-w-lg"
          >
            Courses, a weekly podcast and free tools for potters, painters,
            knitters and every kind of maker building a small business by hand.
          </Paragraph>
          <div className="flex flex-wrap gap-4">
            <Button
              href="/freebies"
              variant="brand"
              icon={arrowRightIcon}
              iconPlacement="after"
              className="bg-accent text-accent-contrast hover:bg-accent-light"
            >
              Start here
            </Button>
            <Button
              href="/podcast"
              variant="brand"
              className="text-accent3 ring-2 ring-accent3 hover:bg-accent3 hover:text-contrast-dark"
            >
              Hear the podcast
            </Button>
          </div>
        </Column>
        <Column className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="drop drop-pink stitch stitch-cream relative rotate-2">
            <Image
              src="/images/portraits/studio-founder-portrait-lg.jpg"
              width={1400}
              height={1738}
              alt="Smiling studio founder in a yellow sweater at her desk"
              rounded="rounded-none"
              lazy={false}
              aspect="aspect-[4/5]"
              className="w-full object-cover object-center"
            />
          </div>
          <div className="absolute -bottom-8 left-2 z-10 flex h-32 w-32 -rotate-12 flex-col items-center justify-center rounded-full bg-accent6 text-center sm:-left-10 sm:h-36 sm:w-36">
            <Span
              fontSize="text-[11px]"
              color="text-contrast-dark"
              className="font-bold tracking-[0.2em] uppercase"
            >
              Made by hand
            </Span>
            <Span
              fontSize="text-3xl"
              color="text-contrast-dark"
              className="font-heading italic"
            >
              since 2014
            </Span>
          </div>
        </Column>
      </Columns>
    </Section>
  )
}
