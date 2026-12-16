import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Button } from '@/components/button'
import { Buttons } from '@/components/buttons'
import { Section } from '@/components/section'

export default function Invite() {
  return (
    <Section
      className="watercolor bg-accent py-24 sm:py-28"
      innerAlign="content"
    >
      <div className="stitch stitch-ink drop drop-ink mx-auto max-w-3xl bg-body-light px-8 py-14 text-center sm:px-16">
        <Label
          fontFamily="font-heading2"
          letterSpacing="tracking-[0.25em]"
          textTransform="uppercase"
          textAlign="text-center"
          color="text-accent-dark"
          margin="mb-4"
        >
          Ready when you are
        </Label>
        <Heading
          as="h2"
          color="text-contrast-dark"
          fontSize="text-5xl sm:text-6xl"
          fontWeight="font-normal"
          textAlign="text-center"
          margin="mb-6"
        >
          Let&apos;s grow <span className="italic">together</span>
        </Heading>
        <Paragraph
          color="text-contrast-dark"
          textAlign="text-center"
          margin="mb-8"
          className="mx-auto max-w-xl"
        >
          Start with a free download, listen to an episode on your next studio
          day, or join a course when you&apos;re ready for the full plan.
          Wherever you start, you won&apos;t be doing it alone.
        </Paragraph>
        <Buttons className="justify-center">
          <Button
            href="/courses"
            variant="brand"
            className="bg-accent text-accent-contrast hover:bg-accent-dark"
          >
            Explore courses
          </Button>
          <Button
            href="/freebies"
            variant="brand"
            className="text-contrast-dark ring-2 ring-contrast-dark hover:bg-contrast-dark hover:text-accent3"
          >
            Grab a freebie
          </Button>
        </Buttons>
      </div>
    </Section>
  )
}
