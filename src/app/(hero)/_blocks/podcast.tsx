import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Span } from '@/components/span'
import { Button } from '@/components/button'
import { Link } from '@/components/link'
import { Icon } from '@/components/icon'
import { Section } from '@/components/section'
import { Grid } from '@/components/grid'
import { Columns, Column } from '@/components/columns'
import playIcon from '@iconify/icons-lucide/play-circle'
import arrowRightIcon from '@iconify/icons-heroicons/arrow-right-20-solid'

const episodes = [
  { number: 48, title: 'How I Doubled My Shop Sales Without Posting More' },
  { number: 47, title: 'Pricing Handmade Work When You Hate Selling' },
  { number: 45, title: 'The Five-Minute Email That Fills My Workshops' },
  { number: 42, title: 'Saying No to Wholesale (and Yes to Myself)' },
  { number: 39, title: 'Finding Your People on Pinterest in 2026' },
]

const tileColors = [
  'bg-accent4',
  'bg-accent6',
  'bg-accent5-light',
  'bg-accent2-light',
  'bg-accent-light',
]

export default function Podcast() {
  return (
    <Section
      id="podcast"
      className="bg-contrast-dark py-16 sm:py-20"
    >
      <Columns
        cols="grid-cols-1 lg:grid-cols-[1fr_auto]"
        gap="gap-8"
        align="items-end"
        className="mb-14"
      >
        <Column>
          <Label
            fontFamily="font-heading2"
            letterSpacing="tracking-[0.25em]"
            textTransform="uppercase"
            color="text-accent4"
            margin="mb-4"
          >
            On air every Tuesday
          </Label>
          <Heading
            as="h2"
            color="text-accent3"
            fontSize="text-5xl sm:text-6xl"
            fontWeight="font-normal"
            margin="mb-6"
          >
            The Heart On Hand{' '}
            <span className="italic text-accent4">Podcast</span>
          </Heading>
          <Paragraph
            color="text-accent3"
            margin="mb-0"
            className="max-w-2xl"
          >
            Honest conversations about running a creative business: the
            marketing that actually works, the money talk nobody else has, and
            interviews with makers who built something they love.
          </Paragraph>
        </Column>
        <Column>
          <Button
            href="/podcast"
            variant="brand"
            icon={arrowRightIcon}
            iconPlacement="after"
            className="bg-accent4 text-contrast-dark hover:bg-accent4-light"
          >
            All episodes
          </Button>
        </Column>
      </Columns>
      <Grid
        cols="grid-cols-1 sm:grid-cols-2 lg:grid-cols-5"
        gap="gap-4"
      >
        {episodes.map((episode, i) => (
          <Link
            key={episode.number}
            href="/podcast"
            className={`group flex min-h-56 flex-col justify-between p-6 transition-transform duration-300 hover:-translate-y-1 ${tileColors[i % tileColors.length]}`}
          >
            <Span
              fontSize="text-5xl"
              color="text-contrast-dark"
              className="font-heading italic"
            >
              {episode.number}
            </Span>
            <Span
              fontSize="text-lg"
              color="text-contrast-dark"
              className="mt-6 block font-heading leading-snug"
            >
              {episode.title}
            </Span>
            <Icon
              icon={playIcon}
              className="mt-6 h-7 w-7 text-contrast-dark"
            />
          </Link>
        ))}
      </Grid>
    </Section>
  )
}
