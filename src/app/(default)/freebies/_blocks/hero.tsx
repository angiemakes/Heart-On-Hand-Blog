import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Section } from '@/components/section'

export default function Hero() {
  return (
    <Section
      className="bg-accent5-light pt-24 pb-16 text-center sm:pt-32"
      innerAlign="content"
    >
      <Label
        fontFamily="font-heading2"
        letterSpacing="tracking-[0.25em]"
        textTransform="uppercase"
        textAlign="text-center"
        color="text-accent2"
        margin="mb-2"
      >
        Free downloads to grow your creative business
      </Label>
      <Heading
        as="h1"
        color="text-accent2"
        fontSize="text-7xl sm:text-9xl"
        fontWeight="font-normal"
        textAlign="text-center"
        margin="mb-8"
        className="uppercase"
      >
        Freebies
      </Heading>
      <Paragraph
        color="text-contrast-dark"
        textAlign="text-center"
        className="mx-auto max-w-2xl"
      >
        Worksheets, checklists and mini-courses I wish I&apos;d had when I
        started. Pick what you need, pop in your email and it&apos;s yours.
      </Paragraph>
    </Section>
  )
}
