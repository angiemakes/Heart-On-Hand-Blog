import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Span } from '@/components/span'
import { Button } from '@/components/button'
import { Image } from '@/components/image'
import { Section } from '@/components/section'
import { Columns, Column } from '@/components/columns'

export default function Hello() {
  return (
    <Section className="bg-body py-16 sm:py-20">
      <Columns
        cols="grid-cols-1 lg:grid-cols-[2fr_3fr]"
        gap="gap-14 lg:gap-24"
        align="items-center"
      >
        <Column className="relative mx-auto w-full max-w-sm">
          <div className="rounded-full bg-accent4 p-4">
            <Image
              src="https://speedwell-cdn.gallop.software/images/profiles/pexels-moose-photos-170195-1587009-md.jpg"
              width={700}
              height={1050}
              alt="The founder of Heart On Hand, smiling"
              rounded="rounded-full"
              aspect="aspect-square"
              className="w-full object-cover object-top"
            />
          </div>
          <Span
            fontSize="text-7xl sm:text-8xl"
            color="text-accent-dark"
            className="absolute -right-4 -bottom-16 -rotate-6 font-accent whitespace-nowrap sm:-right-16"
          >
            hi, friend!
          </Span>
        </Column>
        <Column>
          <Label
            fontFamily="font-heading2"
            letterSpacing="tracking-[0.25em]"
            textTransform="uppercase"
            color="text-accent4-dark"
            margin="mb-4"
          >
            Pull up a stool
          </Label>
          <Heading
            as="h2"
            fontSize="text-5xl sm:text-6xl"
            fontWeight="font-normal"
            lineHeight="leading-[1.05]"
            color="text-contrast-dark"
            margin="mb-8"
          >
            Made by hand, <span className="italic">led by heart</span>
          </Heading>
          <Paragraph
            color="text-contrast-dark"
            margin="mb-8"
            className="max-w-xl"
          >
            I started selling my work at a folding table with a cash box and big
            hopes. Ten years, three shops and a lot of lessons later, I teach
            other makers the parts nobody told me: how to price, how to be seen,
            and how to grow without giving up the making you love.
          </Paragraph>
          <Button
            href="/about"
            variant="brand"
            className="text-contrast-dark ring-2 ring-contrast-dark hover:bg-contrast-dark hover:text-accent3"
          >
            Read my story
          </Button>
        </Column>
      </Columns>
    </Section>
  )
}
