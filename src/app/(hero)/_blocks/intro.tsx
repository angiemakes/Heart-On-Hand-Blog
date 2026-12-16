import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Button } from '@/components/button'
import { Section } from '@/components/section'

export default function Intro() {
  return (
    <Section
      id="hello"
      className="watercolor bg-accent4 py-24 sm:py-32"
      innerAlign="content"
    >
      <Heading
        as="h2"
        fontSize="text-3xl sm:text-5xl"
        fontWeight="font-normal"
        lineHeight="leading-snug"
        textAlign="text-center"
        color="text-contrast-dark"
        margin="mb-10"
      >
        I help{' '}
        <span className="scribble-underline scribble-cream text-accent-dark">
          makers
        </span>
        , artists and <span className="text-accent2">creative souls</span> turn
        what they love into{' '}
        <span className="scribble-circle scribble-olive">steady income</span>{' '}
        while keeping their{' '}
        <span className="italic text-accent-dark">freedom</span>,{' '}
        <span className="italic text-accent2">peace</span> and{' '}
        <span className="scribble-underline scribble-rust italic">joy</span>{' '}
        intact.
      </Heading>
      <Paragraph
        color="text-contrast-dark"
        textAlign="text-center"
        className="mx-auto max-w-2xl"
      >
        You don&apos;t need a huge following or a fourteen-hour day to build a
        business that fits your life. You need a clear next step and someone in
        your corner who&apos;s been there. That&apos;s what Heart On Hand is
        for.
      </Paragraph>
      <Paragraph
        color="text-contrast-dark"
        textAlign="text-center"
        margin="mb-10"
        className="mx-auto max-w-2xl"
      >
        Here you&apos;ll find courses, podcast episodes, freebies and honest
        stories to help you get seen, sell with confidence and grow at a pace
        that feels good.
      </Paragraph>
      <div className="text-center">
        <Button
          href="/blog"
          variant="brand"
          className="rounded-full bg-accent2 text-accent3 hover:bg-accent2-light"
        >
          See what&apos;s new
        </Button>
      </div>
    </Section>
  )
}
