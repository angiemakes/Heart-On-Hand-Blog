import { Heading } from '@/components/heading'
import { Label } from '@/components/label'
import { Span } from '@/components/span'
import { Section } from '@/components/section'
import { Grid } from '@/components/grid'

const swatches = [
  {
    name: 'Watercolour · periwinkle',
    className: 'watercolor bg-accent2',
    light: true,
  },
  {
    name: 'Watercolour · orange',
    className: 'watercolor bg-accent',
    light: true,
  },
  { name: 'Watercolour · pink', className: 'watercolor bg-accent4' },
  {
    name: 'Watercolour · green',
    className: 'watercolor bg-accent5',
    light: true,
  },
  { name: 'Watercolour · lime', className: 'watercolor bg-accent5-light' },
  { name: 'Watercolour · yellow', className: 'watercolor bg-accent6' },
  { name: 'Cross pattern', className: 'bg-pattern-cross bg-body' },
  { name: 'Sage', className: 'bg-body-dark' },
  { name: 'Butter', className: 'bg-accent6-light' },
  { name: 'Paper', className: 'bg-body' },
  { name: 'Night ink', className: 'bg-contrast-dark', light: true },
  {
    name: 'Stitched panel',
    className: 'stitch stitch-ink bg-body-light',
  },
]

export default function Backgrounds() {
  return (
    <Section
      id="backgrounds"
      className="bg-body2 py-24 sm:py-28"
    >
      <Label
        fontFamily="font-heading2"
        letterSpacing="tracking-[0.25em]"
        textTransform="uppercase"
        color="text-accent-dark"
        margin="mb-4"
      >
        04 · Backgrounds
      </Label>
      <Heading
        as="h2"
        fontSize="text-5xl sm:text-6xl"
        fontWeight="font-normal"
        margin="mb-12"
      >
        Subtle textures <span className="italic">for every band</span>
      </Heading>
      <Grid
        cols="grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        gap="gap-6"
      >
        {swatches.map((swatch) => (
          <div
            key={swatch.name}
            className="relative"
          >
            <div
              className={`relative flex h-44 items-end overflow-hidden p-4 ring-1 ring-contrast/10 ${swatch.className}`}
            >
              <Span
                fontSize="text-xs"
                color={swatch.light ? 'text-accent3' : 'text-contrast-dark'}
                className="relative z-10 font-bold tracking-[0.15em] uppercase"
              >
                {swatch.name}
              </Span>
            </div>
          </div>
        ))}
      </Grid>
      <div className="mt-12 h-3 w-full bg-[linear-gradient(90deg,var(--color-accent)_0_25%,var(--color-accent4)_25%_50%,var(--color-accent6)_50%_75%,var(--color-accent2)_75%_100%)]" />
      <Span
        fontSize="text-xs"
        color="text-contrast-light"
        className="mt-3 block font-heading2 tracking-[0.2em] uppercase"
      >
        Colour bar · used above the footer
      </Span>
    </Section>
  )
}
