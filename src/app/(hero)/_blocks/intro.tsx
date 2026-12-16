import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Button } from '@/components/button'
import { Section } from '@/components/section'
import { Columns, Column } from '@/components/columns'
import arrowRightIcon from '@iconify/icons-heroicons/arrow-right-20-solid'

export default function Intro() {
  return (
    <Section
      id="hello"
      className="bg-body py-16 sm:py-20"
    >
      <Columns
        cols="grid-cols-1 lg:grid-cols-[3fr_2fr]"
        gap="gap-10 lg:gap-20"
        align="items-center"
      >
        <Column>
          <Label
            fontFamily="font-heading2"
            letterSpacing="tracking-[0.25em]"
            textTransform="uppercase"
            color="text-accent-dark"
            margin="mb-6"
          >
            Who this is for
          </Label>
          <Heading
            as="h2"
            fontSize="text-4xl sm:text-5xl lg:text-6xl"
            fontWeight="font-normal"
            lineHeight="leading-[1.1]"
            color="text-contrast-dark"
            margin="mb-0"
          >
            The <span className="italic text-accent-dark">potters</span>,
            painters, knitters and kitchen-table studios who want their craft to
            become{' '}
            <span className="bg-accent6 box-decoration-clone px-2 italic">
              real work
            </span>{' '}
            that pays.
          </Heading>
        </Column>
        <Column className="border-t-2 border-dashed border-contrast/30 pt-8 lg:border-t-0 lg:border-l-2 lg:pt-0 lg:pl-10">
          <Paragraph color="text-contrast-dark">
            Most makers are brilliant at the making and left to guess at
            everything else: prices, photos, posting, what to say at a market
            table. Heart On Hand fills in those gaps, one small and practical
            lesson at a time.
          </Paragraph>
          <Paragraph
            color="text-contrast-dark"
            margin="mb-8"
          >
            Pick up a free worksheet, play an episode while you work, or take a
            full course when you&apos;re ready to go deeper.
          </Paragraph>
          <Button
            href="/about"
            variant="brand"
            icon={arrowRightIcon}
            iconPlacement="after"
            className="bg-contrast-dark text-accent3 hover:bg-contrast"
          >
            How it works
          </Button>
        </Column>
      </Columns>
    </Section>
  )
}
