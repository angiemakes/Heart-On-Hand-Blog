import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Button } from '@/components/button'
import { Icon } from '@/components/icon'
import { Section } from '@/components/section'
import mailIcon from '@iconify/icons-lucide/mail'

export default function Newsletter() {
  return (
    <Section
      id="newsletter"
      className="py-28 text-center sm:py-36"
      innerAlign="content"
      imageSrc="https://speedwell-cdn.gallop.software/images/layout-1/pexels-rachel-claire-5490970-lg.jpg"
      imageAlt="A bright boutique full of colourful clothes"
      overlayColor="bg-accent2/75"
    >
      <Icon
        icon={mailIcon}
        className="mx-auto mb-6 h-12 w-12 text-accent3"
      />
      <Heading
        as="h2"
        color="text-accent3"
        fontSize="text-5xl sm:text-6xl"
        fontWeight="font-normal"
        textAlign="text-center"
        margin="mb-6"
      >
        Real talk for your inbox
      </Heading>
      <Paragraph
        color="text-accent3"
        textAlign="text-center"
        margin="mb-10"
        className="mx-auto max-w-xl"
      >
        One friendly email a week: a lesson you can use the same day, a story
        from the studio, and first dibs on new courses. Unsubscribe any time.
      </Paragraph>
      <Button
        href="/contact"
        variant="brand"
        className="bg-accent text-accent-contrast hover:bg-accent-light"
      >
        I&apos;m in, sign me up
      </Button>
    </Section>
  )
}
