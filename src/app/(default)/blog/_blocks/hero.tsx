import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Section } from '@/components/section'

export default function Hero() {
  return (
    <Section
      className="watercolor bg-accent2 py-20 text-center sm:py-28"
      innerAlign="content"
    >
      <Heading
        as="h1"
        fontFamily="font-heading3"
        fontSize="text-6xl sm:text-8xl lg:text-9xl"
        fontWeight="font-bold"
        lineHeight="leading-[0.95]"
        textAlign="text-center"
        color="text-accent6-light"
        margin="mb-8"
        className="uppercase"
      >
        The <span className="text-accent4">studio</span> <br />
        <span className="text-accent3">journal</span>
      </Heading>
      <Paragraph
        color="text-accent3"
        textAlign="text-center"
        className="mx-auto max-w-2xl"
      >
        Marketing, money, mindset and the real-life side of running a handmade
        business. New posts most weeks, written between batches.
      </Paragraph>
    </Section>
  )
}
