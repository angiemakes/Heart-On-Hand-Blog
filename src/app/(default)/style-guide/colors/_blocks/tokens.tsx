import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Section } from '@/components/section'
import { Grid } from '@/components/grid'
import { LiveSwatch } from '@/components/live-swatch'

const accents = [
  { key: 'accent', name: 'Orange', usage: 'Main buttons, links, highlights' },
  {
    key: 'accent2',
    name: 'Periwinkle',
    usage: 'Hero bands, secondary buttons',
  },
  { key: 'accent4', name: 'Pink', usage: 'Testimonials, ribbons, rings' },
  { key: 'accent5', name: 'Green', usage: 'Newsletter, freebies band' },
  { key: 'accent6', name: 'Yellow', usage: 'Stamps, highlights, promo bar' },
]

const neutrals = [
  { token: 'body', usage: 'Page background' },
  { token: 'body-light', usage: 'Cards' },
  { token: 'body-dark', usage: 'Muted text on dark' },
  { token: 'body2', usage: 'Alternate bands' },
  { token: 'accent3', usage: 'Cream text on colour' },
  { token: 'contrast', usage: 'Headings & body text' },
  { token: 'contrast-light', usage: 'Captions & small print' },
  { token: 'contrast-dark', usage: 'Footer, podcast band' },
]

export default function Tokens() {
  return (
    <Section className="bg-body2 py-24">
      <Label
        fontFamily="font-heading2"
        letterSpacing="tracking-[0.25em]"
        textTransform="uppercase"
        color="text-accent-dark"
        margin="mb-4"
      >
        Colour tokens
      </Label>
      <Heading
        as="h2"
        fontSize="text-5xl sm:text-6xl"
        fontWeight="font-normal"
        margin="mb-6"
      >
        Every colour, <span className="italic">by name</span>
      </Heading>
      <Paragraph
        margin="mb-14"
        className="max-w-2xl"
      >
        The site never uses a raw colour. Everything points at one of these
        names, which is why a palette swap reaches every corner. The hex codes
        below update as you switch.
      </Paragraph>
      <div className="space-y-12">
        {accents.map((accent) => (
          <div key={accent.key}>
            <Heading
              as="h3"
              fontSize="text-2xl"
              fontWeight="font-normal"
              margin="mb-1"
            >
              {accent.name}
            </Heading>
            <Paragraph
              fontSize="text-sm"
              color="text-contrast-light"
              margin="mb-5"
            >
              {accent.usage}
            </Paragraph>
            <Grid
              cols="grid-cols-2 lg:grid-cols-4"
              gap="gap-4"
            >
              <LiveSwatch
                token={accent.key}
                usage="Base"
              />
              <LiveSwatch
                token={`${accent.key}-light`}
                usage="Light"
              />
              <LiveSwatch
                token={`${accent.key}-dark`}
                usage="Dark"
              />
              <LiveSwatch
                token={`${accent.key}-contrast`}
                usage="Text on base"
              />
            </Grid>
          </div>
        ))}
        <div>
          <Heading
            as="h3"
            fontSize="text-2xl"
            fontWeight="font-normal"
            margin="mb-5"
          >
            Paper &amp; ink
          </Heading>
          <Grid
            cols="grid-cols-2 lg:grid-cols-4"
            gap="gap-4"
          >
            {neutrals.map((n) => (
              <LiveSwatch
                key={n.token}
                token={n.token}
                usage={n.usage}
              />
            ))}
          </Grid>
        </div>
      </div>
    </Section>
  )
}
