import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Section } from '@/components/section'

export default function Hero() {
  return (
    <Section
      className="watercolor bg-accent py-20 sm:py-28"
      innerAlign="content"
    >
      <Label
        fontFamily="font-heading2"
        letterSpacing="tracking-[0.25em]"
        textTransform="uppercase"
        textAlign="text-center"
        color="text-accent-contrast"
        margin="mb-4"
      >
        <a
          href="/style-guide"
          className="hover:underline"
        >
          Style guide
        </a>{' '}
        / Colours
      </Label>
      <Heading
        as="h1"
        fontFamily="font-heading3"
        fontSize="text-6xl sm:text-8xl lg:text-9xl"
        fontWeight="font-bold"
        lineHeight="leading-[0.9]"
        textAlign="text-center"
        color="text-accent-contrast"
        margin="mb-8"
        className="uppercase"
      >
        Colours
      </Heading>
      <Paragraph
        color="text-accent-contrast"
        textAlign="text-center"
        className="mx-auto max-w-2xl"
      >
        Pick a palette below and the whole site changes with it, live. Your
        choice is remembered as you browse, so you can see every page in the new
        colours.
      </Paragraph>
    </Section>
  )
}
