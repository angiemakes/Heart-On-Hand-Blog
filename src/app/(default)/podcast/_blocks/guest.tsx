import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Button } from '@/components/button'
import { Section } from '@/components/section'
import arrowRightIcon from '@iconify/icons-heroicons/arrow-right-20-solid'

export default function Guest() {
  return (
    <Section
      className="watercolor bg-accent6 py-20 text-center sm:py-24"
      innerAlign="content"
    >
      <Heading
        as="h2"
        color="text-contrast-dark"
        fontSize="text-4xl sm:text-6xl"
        fontWeight="font-normal"
        textAlign="text-center"
        margin="mb-6"
      >
        Have a story to share?
      </Heading>
      <Paragraph
        color="text-contrast-dark"
        textAlign="text-center"
        margin="mb-10"
        className="mx-auto max-w-xl"
      >
        I love talking with makers at every stage, especially the messy middle.
        Tell me a little about you and the lesson you&apos;d want listeners to
        take away.
      </Paragraph>
      <Button
        href="/contact"
        variant="brand"
        icon={arrowRightIcon}
        iconPlacement="after"
        className="rounded-full bg-accent2 text-accent3 hover:bg-accent2-light"
      >
        Pitch yourself as a guest
      </Button>
    </Section>
  )
}
