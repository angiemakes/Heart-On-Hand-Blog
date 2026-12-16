import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Span } from '@/components/span'
import { Section } from '@/components/section'

export default function Hero() {
  return (
    <Section
      className="watercolor bg-accent4 py-20 sm:py-24"
      innerAlign="content"
    >
      <Label
        fontFamily="font-heading2"
        letterSpacing="tracking-[0.25em]"
        textTransform="uppercase"
        textAlign="text-center"
        color="text-contrast-dark"
        margin="mb-4"
      >
        Tools for makers, made with care
      </Label>
      <Heading
        as="h1"
        fontFamily="font-heading3"
        fontSize="text-7xl sm:text-8xl lg:text-9xl"
        fontWeight="font-bold"
        lineHeight="leading-[0.9]"
        textAlign="text-center"
        color="text-contrast-dark"
        margin="mb-8"
        className="uppercase"
      >
        The <span className="text-accent3">shop</span>
      </Heading>
      <Paragraph
        color="text-contrast-dark"
        textAlign="text-center"
        margin="mb-10"
        className="mx-auto max-w-2xl"
      >
        Workbooks and templates to download tonight, and a few little things for
        your studio shelf. Everything here is something I use in my own
        business.
      </Paragraph>
      <div
        id="demo-shop"
        className="stitch stitch-ink mx-auto flex max-w-xl scroll-mt-40 items-center justify-center gap-3 bg-accent6 px-6 py-4 text-center"
      >
        <Span
          fontSize="text-sm"
          color="text-contrast-dark"
        >
          <strong>Demo shop:</strong> checkout is switched off, so nothing can
          be bought here.
        </Span>
      </div>
    </Section>
  )
}
