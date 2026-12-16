import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Image } from '@/components/image'
import { Columns, Column } from '@/components/columns'

export default function Collage() {
  return (
    <section className="relative overflow-hidden bg-accent4-light py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Columns
          cols="grid-cols-1 lg:grid-cols-2"
          gap="gap-16 lg:gap-20"
          align="items-center"
        >
          <Column>
            <Label
              fontFamily="font-heading2"
              letterSpacing="tracking-[0.25em]"
              textTransform="uppercase"
              color="text-contrast-dark"
              margin="mb-4"
            >
              Nice to meet you
            </Label>
            <Heading
              as="h1"
              color="text-contrast-dark"
              fontSize="text-6xl sm:text-7xl lg:text-8xl"
              fontWeight="font-normal"
              lineHeight="leading-[0.95]"
              margin="mb-8"
            >
              Hello, <span className="italic text-accent4-dark">maker.</span>
            </Heading>
            <Paragraph
              fontSize="text-xl sm:text-2xl"
              fontWeight="font-semibold"
              lineHeight="leading-snug"
              color="text-contrast-dark"
              margin="mb-6"
              className="max-w-xl border-l-4 border-accent pl-5"
            >
              Ten years of markets, three shops and one podcast later, I teach
              makers to run the business side with the same care as the work.
            </Paragraph>
            <Paragraph
              color="text-contrast-dark"
              margin="mb-0"
              className="max-w-xl"
            >
              Usually found with clay under my nails, a cold cup of coffee and a
              notebook full of half-finished price lists.
            </Paragraph>
          </Column>
          <Column className="relative mx-auto w-full max-w-lg pb-16">
            <div className="drop drop-orange w-4/5 -rotate-3 bg-body-light p-3 pb-12">
              <Image
                src="https://speedwell-cdn.gallop.software/images/profiles/pexels-moose-photos-170195-1587009-lg.jpg"
                width={1400}
                height={2100}
                alt="The founder of Heart On Hand, smiling and holding a notebook"
                rounded="rounded-none"
                aspect="aspect-[4/5]"
                lazy={false}
                className="w-full object-cover object-top"
              />
            </div>
            <div className="drop-sm drop-ink absolute right-0 bottom-0 w-1/2 rotate-6 bg-body-light p-2.5 pb-8">
              <Image
                src="https://speedwell-cdn.gallop.software/images/layout-1/pexels-cottonbro-4154192-md.jpg"
                width={700}
                height={1050}
                alt="Handmade products held with care"
                rounded="rounded-none"
                aspect="aspect-square"
                className="w-full object-cover"
              />
            </div>
          </Column>
        </Columns>
      </div>
    </section>
  )
}
