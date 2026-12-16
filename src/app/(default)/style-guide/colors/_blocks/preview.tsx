import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Span } from '@/components/span'
import { Button } from '@/components/button'
import { Section } from '@/components/section'
import { Grid } from '@/components/grid'
import arrowRightIcon from '@iconify/icons-heroicons/arrow-right-20-solid'

const tiles = [
  {
    bg: 'bg-accent',
    text: 'text-accent-contrast',
    label: 'Ep. 42',
    title: 'Pricing without the guilt',
  },
  {
    bg: 'bg-accent2',
    text: 'text-accent2-contrast',
    label: 'Ep. 41',
    title: 'Your first hundred subscribers',
  },
  {
    bg: 'bg-accent4',
    text: 'text-accent4-contrast',
    label: 'Ep. 40',
    title: 'Photos with a phone',
  },
  {
    bg: 'bg-accent5',
    text: 'text-accent5-contrast',
    label: 'Ep. 39',
    title: 'Markets that pay off',
  },
]

export default function Preview() {
  return (
    <Section className="bg-body py-24">
      <Label
        fontFamily="font-heading2"
        letterSpacing="tracking-[0.25em]"
        textTransform="uppercase"
        color="text-accent-dark"
        margin="mb-4"
      >
        Live preview
      </Label>
      <Heading
        as="h2"
        fontSize="text-5xl sm:text-6xl"
        fontWeight="font-normal"
        margin="mb-12"
      >
        See it <span className="italic">in use</span>
      </Heading>
      <Grid
        cols="grid-cols-1 lg:grid-cols-[1.2fr_1fr]"
        gap="gap-10"
      >
        <div className="watercolor relative bg-accent2 p-10 sm:p-14">
          <Label
            fontFamily="font-heading2"
            fontSize="text-xs"
            letterSpacing="tracking-[0.25em]"
            textTransform="uppercase"
            color="text-accent2-contrast"
            margin="mb-4"
          >
            A little school for makers
          </Label>
          <Heading
            as="h3"
            fontSize="text-5xl"
            fontWeight="font-normal"
            color="text-accent2-contrast"
            margin="mb-6"
          >
            Heart <span className="italic text-accent6">On</span> Hand
          </Heading>
          <Paragraph
            color="text-accent2-contrast"
            margin="mb-8"
          >
            Make the work you love, and let it pay the bills.
          </Paragraph>
          <div className="flex flex-wrap gap-4">
            <Button
              href="#"
              variant="brand"
              icon={arrowRightIcon}
              iconPlacement="after"
              className="bg-accent text-accent-contrast hover:bg-accent-dark"
            >
              Start here
            </Button>
            <Span
              fontSize="text-xs"
              color="text-contrast-dark"
              className="tag-ribbon self-center bg-accent6 font-bold tracking-[0.15em] uppercase"
            >
              Free
            </Span>
          </div>
          <div className="absolute -right-4 -bottom-6 flex h-24 w-24 -rotate-12 flex-col items-center justify-center rounded-full bg-accent6 text-center">
            <Span
              fontSize="text-[9px]"
              color="text-contrast-dark"
              className="font-bold tracking-[0.2em] uppercase"
            >
              Made by
            </Span>
            <Span
              fontSize="text-lg"
              color="text-contrast-dark"
              className="font-heading italic"
            >
              hand
            </Span>
          </div>
        </div>
        <Grid
          cols="grid-cols-2"
          gap="gap-4"
        >
          {tiles.map((tile) => (
            <div
              key={tile.title}
              className={`flex min-h-40 flex-col justify-between p-5 ${tile.bg}`}
            >
              <Span
                fontSize="text-xs"
                color={tile.text}
                className="font-bold tracking-[0.2em] uppercase"
              >
                {tile.label}
              </Span>
              <Span
                fontSize="text-xl"
                color={tile.text}
                className="font-heading leading-tight"
              >
                {tile.title}
              </Span>
            </div>
          ))}
        </Grid>
      </Grid>
    </Section>
  )
}
