import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Button } from '@/components/button'
import { Image } from '@/components/image'
import { Columns, Column } from '@/components/columns'
import arrowRightIcon from '@iconify/icons-heroicons/arrow-right-20-solid'

export default function Quiz() {
  return (
    <section className="watercolor relative overflow-hidden bg-accent">
      <Columns
        cols="grid-cols-1 lg:grid-cols-2"
        gap="gap-0"
        align="items-stretch"
      >
        <Column className="px-6 py-20 sm:px-12 lg:py-32 lg:pl-[max(3rem,calc((100vw-80rem)/2+2rem))]">
          <Label
            fontFamily="font-heading2"
            letterSpacing="tracking-[0.25em]"
            textTransform="uppercase"
            color="text-accent3"
            margin="mb-6"
          >
            ✳ Free 2-minute quiz
          </Label>
          <Heading
            as="h2"
            color="text-accent3"
            fontSize="text-5xl sm:text-6xl"
            fontWeight="font-normal"
            lineHeight="leading-none"
            margin="mb-8"
            className="uppercase"
          >
            What&apos;s holding{' '}
            <span className="mt-2 block font-heading3 text-6xl text-accent4-light sm:text-7xl">
              your shop back?
            </span>
          </Heading>
          <Paragraph
            color="text-accent3"
            fontWeight="font-semibold"
            margin="mb-8"
            className="max-w-md"
          >
            Answer six quick questions and I&apos;ll send you the exact lessons,
            freebies and episodes for where your business is right now. No
            fluff, no overwhelm.
          </Paragraph>
          <Button
            href="/freebies#quiz"
            variant="brand"
            icon={arrowRightIcon}
            iconPlacement="after"
            className="rounded-full bg-body text-accent2 hover:bg-accent3"
          >
            Curious? Take the quiz
          </Button>
        </Column>
        <Column className="relative min-h-[420px]">
          <Image
            src="https://speedwell-cdn.gallop.software/images/profiles/pexels-ekaterina-bolovtsova-5393594-lg.jpg"
            width={1400}
            height={2100}
            alt="Portrait of a thoughtful creative woman"
            rounded="rounded-none"
            className="absolute inset-0 h-full w-full object-cover object-[50%_25%] mix-blend-luminosity opacity-80"
          />
        </Column>
      </Columns>
    </section>
  )
}
