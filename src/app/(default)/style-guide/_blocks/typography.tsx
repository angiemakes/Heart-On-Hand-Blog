import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Span } from '@/components/span'
import { Section } from '@/components/section'
import { Grid } from '@/components/grid'

const fonts = [
  {
    slot: 'Heading',
    family: 'Bodoni Moda',
    className: 'font-heading text-5xl',
    sample: 'Made by hand, led by heart',
    usage: 'Page and section headings, pull quotes, card titles',
  },
  {
    slot: 'Body',
    family: 'Nunito',
    className: 'font-body text-xl',
    sample: 'Friendly, easy reading for paragraphs, buttons and menus.',
    usage: 'Paragraphs, buttons, menus and forms',
  },
  {
    slot: 'Label',
    family: 'Courier Prime',
    className: 'font-heading2 text-lg tracking-[0.25em] uppercase',
    sample: 'Six questions · two minutes',
    usage: 'Small spaced labels above headings',
  },
  {
    slot: 'Display',
    family: 'Oswald',
    className: 'font-heading3 text-5xl font-bold uppercase',
    sample: 'The studio journal',
    usage: 'Big bold statement headings and numbers',
  },
  {
    slot: 'Handwriting',
    family: 'Shadows Into Light',
    className: 'font-accent text-5xl',
    sample: 'hi, friend!',
    usage: 'Little handwritten notes, used sparingly',
  },
]

const scale = [
  { name: 'Display', className: 'text-7xl' },
  { name: 'H1', className: 'text-6xl' },
  { name: 'H2', className: 'text-5xl' },
  { name: 'H3', className: 'text-3xl' },
  { name: 'H4', className: 'text-2xl' },
]

export default function Typography() {
  return (
    <Section
      id="type"
      className="bg-body py-24 sm:py-28"
    >
      <Label
        fontFamily="font-heading2"
        letterSpacing="tracking-[0.25em]"
        textTransform="uppercase"
        color="text-accent-dark"
        margin="mb-4"
      >
        01 · Type
      </Label>
      <Heading
        as="h2"
        fontSize="text-5xl sm:text-6xl"
        fontWeight="font-normal"
        margin="mb-12"
      >
        Five fonts, <span className="italic">each with a job</span>
      </Heading>
      <div className="mb-16 border-t border-contrast/15">
        {fonts.map((font) => (
          <div
            key={font.slot}
            className="grid grid-cols-1 gap-4 border-b border-contrast/15 py-8 lg:grid-cols-[1fr_2.5fr] lg:items-center"
          >
            <div>
              <Span
                fontSize="text-xs"
                color="text-accent-dark"
                className="block font-heading2 tracking-[0.2em] uppercase"
              >
                {font.slot}
              </Span>
              <Span
                fontSize="text-xl"
                color="text-contrast-dark"
                className="block font-bold"
              >
                {font.family}
              </Span>
              <Span
                fontSize="text-sm"
                color="text-contrast-light"
                className="block"
              >
                {font.usage}
              </Span>
            </div>
            <div
              className={`leading-tight text-contrast-dark ${font.className}`}
            >
              {font.sample}
            </div>
          </div>
        ))}
      </div>
      <Grid
        cols="grid-cols-1 lg:grid-cols-2"
        gap="gap-12"
      >
        <div>
          <Label
            fontFamily="font-heading2"
            letterSpacing="tracking-[0.2em]"
            textTransform="uppercase"
            color="text-contrast-light"
            margin="mb-6"
          >
            Heading scale
          </Label>
          {scale.map((item) => (
            <div
              key={item.name}
              className="flex items-baseline gap-6 border-b border-dashed border-contrast/20 py-3"
            >
              <Span
                fontSize="text-xs"
                color="text-contrast-light"
                className="w-16 shrink-0 font-heading2 uppercase"
              >
                {item.name}
              </Span>
              <span
                className={`font-heading leading-none text-contrast-dark ${item.className}`}
              >
                Aa <span className="italic">Bb</span>
              </span>
            </div>
          ))}
        </div>
        <div>
          <Label
            fontFamily="font-heading2"
            letterSpacing="tracking-[0.2em]"
            textTransform="uppercase"
            color="text-contrast-light"
            margin="mb-6"
          >
            Paragraph
          </Label>
          <Paragraph
            fontSize="text-2xl"
            fontWeight="font-semibold"
            lineHeight="leading-snug"
            margin="mb-5"
          >
            A lead paragraph sets the scene in a slightly larger, bolder size.
          </Paragraph>
          <Paragraph margin="mb-5">
            Body copy is set in Nunito at a comfortable reading size. It is warm
            and round, so long posts feel like a chat over the workbench rather
            than a lecture. Links look <a href="#type">like this</a>, and words
            can be{' '}
            <span className="bg-accent6 box-decoration-clone px-1.5 italic">
              highlighted
            </span>{' '}
            for emphasis.
          </Paragraph>
          <Paragraph
            fontSize="text-sm"
            color="text-contrast-light"
            margin="mb-0"
          >
            Small print and captions use the lighter ink colour.
          </Paragraph>
        </div>
      </Grid>
    </Section>
  )
}
