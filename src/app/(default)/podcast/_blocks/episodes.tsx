import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Span } from '@/components/span'
import { Icon } from '@/components/icon'
import { Section } from '@/components/section'
import playIcon from '@iconify/icons-lucide/play-circle'

const episodes = [
  {
    number: 48,
    title: 'How I Doubled My Shop Sales Without Posting More',
    summary:
      'The three small changes to my listings and emails that mattered more than any amount of content.',
    length: '38 min',
  },
  {
    number: 47,
    title: 'Pricing Handmade Work When You Hate Selling',
    summary:
      'A simple formula, the feelings that get in the way, and how to raise your prices without losing your regulars.',
    length: '42 min',
  },
  {
    number: 46,
    title: 'Interview: From Market Stall to Six-Figure Studio',
    summary:
      'A ceramicist shares the unglamorous middle years and the one decision that changed everything.',
    length: '51 min',
  },
  {
    number: 45,
    title: 'The Five-Minute Email That Fills My Workshops',
    summary:
      'Steal my favourite email format and use it to fill classes, launch products or reopen your shop.',
    length: '27 min',
  },
  {
    number: 44,
    title: 'What to Do When Nobody Is Buying',
    summary:
      'A calm checklist for slow seasons, so you can find the real problem instead of panicking.',
    length: '33 min',
  },
  {
    number: 43,
    title: 'Photographing Your Work on a Phone',
    summary:
      'Light, backgrounds and props from my kitchen table set-up, no fancy camera required.',
    length: '29 min',
  },
]

export default function Episodes() {
  return (
    <Section className="bg-body py-20 sm:py-28">
      <Label
        fontFamily="font-heading2"
        letterSpacing="tracking-[0.25em]"
        textTransform="uppercase"
        color="text-accent"
        margin="mb-3"
      >
        Latest episodes
      </Label>
      <Heading
        as="h2"
        fontSize="text-4xl sm:text-5xl"
        fontWeight="font-normal"
        margin="mb-12"
      >
        Press play on your next idea
      </Heading>
      <div className="border-t border-contrast/15">
        {episodes.map((episode) => (
          <article
            key={episode.number}
            className="grid grid-cols-[auto_1fr_auto] items-start gap-x-6 gap-y-2 border-b border-contrast/15 py-8"
          >
            <Span
              fontSize="text-3xl"
              color="text-accent4-dark"
              className="font-heading3"
            >
              {episode.number}
            </Span>
            <div>
              <Heading
                as="h3"
                fontSize="text-2xl sm:text-3xl"
                fontWeight="font-normal"
                margin="mb-2"
              >
                {episode.title}
              </Heading>
              <Paragraph
                variant="small"
                color="text-contrast-light"
                margin="mb-0"
                className="max-w-2xl"
              >
                {episode.summary}
              </Paragraph>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <Span
                fontSize="text-xs"
                color="text-contrast-light"
                className="hidden font-heading2 sm:inline"
              >
                {episode.length}
              </Span>
              <Icon
                icon={playIcon}
                className="h-8 w-8 text-accent"
              />
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
