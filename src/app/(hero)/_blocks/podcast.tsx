import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Span } from '@/components/span'
import { Button } from '@/components/button'
import { Link } from '@/components/link'
import { Icon } from '@/components/icon'
import { Section } from '@/components/section'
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

export default function Podcast() {
  return (
    <Section
      id="podcast"
      className="bg-body2 py-24 sm:py-32"
    >
      <Columns
        cols="grid-cols-1 lg:grid-cols-[2fr_3fr]"
        gap="gap-12 lg:gap-20"
        align="items-start"
      >
        <Column>
          <Label
            fontFamily="font-heading2"
            letterSpacing="tracking-[0.25em]"
            textTransform="uppercase"
            color="text-accent"
            margin="mb-4"
          >
            Listen in
          </Label>
          <Heading
            as="h2"
            fontSize="text-5xl sm:text-6xl"
            fontWeight="font-normal"
            margin="mb-6"
          >
            The Heart On Hand{' '}
            <span className="scribble-underline scribble-rose italic">
              Podcast
            </span>
          </Heading>
          <Paragraph margin="mb-4">
            Weekly, honest conversations about running a creative business: the
            marketing that actually works, the money talk nobody else has, and
            interviews with makers who built something they love.
          </Paragraph>
          <Paragraph
            variant="small"
            color="text-contrast-light"
            margin="mb-8"
          >
            New episodes every Tuesday, wherever you listen.
          </Paragraph>
          <Button
            href="/podcast"
            variant="brand"
            icon={arrowRightIcon}
            iconPlacement="after"
            className="rounded-full bg-accent2 text-accent3 hover:bg-accent2-light"
          >
            Tune in
          </Button>
        </Column>
        <Column>
          <Label
            fontFamily="font-heading2"
            letterSpacing="tracking-[0.25em]"
            textTransform="uppercase"
            color="text-contrast-light"
            margin="mb-4"
          >
            Most-loved episodes
          </Label>
          <div className="border-t border-contrast/15">
            {episodes.map((episode) => (
              <Link
                key={episode.number}
                href="/podcast"
                className="group flex items-center gap-4 border-b border-contrast/15 py-5"
              >
                <Span
                  fontSize="text-xs"
                  color="text-accent"
                  className="w-8 shrink-0 font-heading2"
                >
                  {episode.number}
                </Span>
                <Span
                  fontSize="text-xl sm:text-2xl"
                  color="text-contrast"
                  className="flex-1 font-heading transition-colors group-hover:text-accent"
                >
                  {episode.title}
                </Span>
                <Icon
                  icon={playIcon}
                  className="h-6 w-6 shrink-0 text-accent4-dark transition-colors group-hover:text-accent"
                />
              </Link>
            ))}
          </div>
        </Column>
      </Columns>
    </Section>
  )
}
