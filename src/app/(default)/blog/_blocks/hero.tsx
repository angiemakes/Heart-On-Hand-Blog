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
        fontSize="text-5xl sm:text-7xl lg:text-8xl"
        fontWeight="font-normal"
        lineHeight="leading-[0.95]"
        textAlign="text-center"
        color="text-accent6-light"
        margin="mb-8"
        className="uppercase"
      >
        Not your average <br />
        <span className="text-accent4">creative</span>{' '}
        <span className="text-accent3">biz blog</span>
      </Heading>
      <Paragraph
        color="text-accent3"
        textAlign="text-center"
        className="mx-auto max-w-2xl"
      >
        Marketing, money, mindset and the real-life side of running a handmade
        business. Grab a cup of something and pull up a chair.
      </Paragraph>
    </Section>
  )
}
