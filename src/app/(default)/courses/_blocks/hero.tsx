import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Section } from '@/components/section'

export default function Hero() {
  return (
    <Section
      className="watercolor bg-accent2 py-24 text-center sm:py-32"
      innerAlign="content"
    >
      <Label
        fontFamily="font-heading2"
        letterSpacing="tracking-[0.25em]"
        textTransform="uppercase"
        textAlign="text-center"
        color="text-accent4-light"
        margin="mb-4"
      >
        The Heart On Hand course library
      </Label>
      <Heading
        as="h1"
        color="text-accent3"
        fontSize="text-5xl sm:text-7xl"
        fontWeight="font-normal"
        lineHeight="leading-[1.05]"
        textAlign="text-center"
        margin="mb-8"
      >
        Courses for creatives who&apos;d{' '}
        <span className="scribble-underline scribble-rose italic">
          rather be making
        </span>
      </Heading>
      <Paragraph
        color="text-accent3"
        textAlign="text-center"
        className="mx-auto max-w-2xl"
      >
        Self-paced programs with short video lessons, fill-in templates and a
        friendly community, so you can grow your business in the time you
        actually have. Lifetime access, always.
      </Paragraph>
    </Section>
  )
}
