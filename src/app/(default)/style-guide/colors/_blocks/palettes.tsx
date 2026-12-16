import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Section } from '@/components/section'
import { PaletteCards } from '@/components/palette-cards'

export default function Palettes() {
  return (
    <Section className="bg-body py-24">
      <Label
        fontFamily="font-heading2"
        letterSpacing="tracking-[0.25em]"
        textTransform="uppercase"
        color="text-accent-dark"
        margin="mb-4"
      >
        Try a palette
      </Label>
      <Heading
        as="h2"
        fontSize="text-5xl sm:text-6xl"
        fontWeight="font-normal"
        margin="mb-6"
      >
        Five moods, <span className="italic">one click</span>
      </Heading>
      <Paragraph
        margin="mb-12"
        className="max-w-2xl"
      >
        Sorbet is the brand palette. The others show how far the theme can
        stretch. The same switcher lives in the bottom right corner of every
        page.
      </Paragraph>
      <PaletteCards />
    </Section>
  )
}
