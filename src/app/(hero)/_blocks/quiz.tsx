import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Button } from '@/components/button'
import { Image } from '@/components/image'
import { Section } from '@/components/section'
import arrowRightIcon from '@iconify/icons-heroicons/arrow-right-20-solid'

export default function Quiz() {
  return (
    <Section
      className="watercolor bg-accent py-16 sm:py-20"
      innerAlign="content"
    >
      <div className="stitch stitch-ink drop drop-ink relative mx-auto max-w-3xl bg-body-light px-8 pt-24 pb-14 text-center sm:px-16">
        <Image
          src="/images/portraits/florist-face.jpg"
          width={400}
          height={400}
          alt="A smiling florist holding a bouquet in her flower studio"
          rounded="rounded-full"
          className="absolute -top-16 left-1/2 w-32 -translate-x-1/2 border-4 border-body-light"
        />
        <Label
          fontFamily="font-heading2"
          letterSpacing="tracking-[0.25em]"
          textTransform="uppercase"
          textAlign="text-center"
          color="text-accent-dark"
          margin="mb-4"
        >
          Six questions · two minutes
        </Label>
        <Heading
          as="h2"
          fontSize="text-4xl sm:text-6xl"
          fontWeight="font-normal"
          lineHeight="leading-tight"
          textAlign="text-center"
          color="text-contrast-dark"
          margin="mb-6"
        >
          What&apos;s holding <span className="italic">your shop</span> back?
        </Heading>
        <Paragraph
          textAlign="text-center"
          color="text-contrast-dark"
          margin="mb-8"
          className="mx-auto max-w-lg"
        >
          Answer six quick yes-or-no questions and I&apos;ll send the lessons,
          freebies and episodes that fit where your business is right now.
        </Paragraph>
        <Button
          href="/freebies#quiz"
          variant="brand"
          icon={arrowRightIcon}
          iconPlacement="after"
          className="bg-accent text-accent-contrast hover:bg-accent-dark"
        >
          Find my next step
        </Button>
      </div>
    </Section>
  )
}
