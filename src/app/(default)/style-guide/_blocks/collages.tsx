import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Span } from '@/components/span'
import { Image } from '@/components/image'
import { Section } from '@/components/section'
import { Grid } from '@/components/grid'

const p = (name: string) => ({
  src: `/images/portraits/${name}-portrait-md.jpg`,
  width: 700,
  height: 869,
})

function Caption({ number, title }: { number: string; title: string }) {
  return (
    <div className="mt-14 border-t border-dashed border-contrast/25 pt-4">
      <Span
        fontSize="text-xs"
        color="text-accent-dark"
        className="mr-3 font-heading2 tracking-[0.2em] uppercase"
      >
        {number}
      </Span>
      <Span
        fontSize="text-lg"
        color="text-contrast-dark"
        className="font-heading italic"
      >
        {title}
      </Span>
    </div>
  )
}

export default function Collages() {
  return (
    <Section
      id="collages"
      className="bg-body py-24 sm:py-28"
    >
      <Label
        fontFamily="font-heading2"
        letterSpacing="tracking-[0.25em]"
        textTransform="uppercase"
        color="text-accent-dark"
        margin="mb-4"
      >
        03 · Collages
      </Label>
      <Heading
        as="h2"
        fontSize="text-5xl sm:text-6xl"
        fontWeight="font-normal"
        margin="mb-6"
      >
        Six ways to <span className="italic">lay out photos</span>
      </Heading>
      <Paragraph
        margin="mb-16"
        className="max-w-2xl"
      >
        Photos are never just dropped in a box. Mix tilts, hard shadows,
        stitching and stamps to make a page feel like a pinboard in a sunny
        studio.
      </Paragraph>

      <Grid
        cols="grid-cols-1 lg:grid-cols-2"
        gap="gap-x-16 gap-y-24"
      >
        {/* 1. Snapshot stack */}
        <div>
          <div className="relative mx-auto h-[26rem] max-w-md">
            <div className="absolute top-6 left-0 w-1/2 -rotate-6 bg-body-light p-3 pb-10 shadow-lg">
              <Image
                {...p('potter')}
                alt="A potter at her wheel"
                rounded="rounded-none"
                aspect="aspect-[4/5]"
                className="w-full object-cover"
              />
            </div>
            <div className="absolute top-0 left-1/4 z-10 w-1/2 rotate-3 bg-body-light p-3 pb-10 shadow-xl">
              <Image
                {...p('florist')}
                alt="A florist with her flowers"
                rounded="rounded-none"
                aspect="aspect-[4/5]"
                className="w-full object-cover"
              />
            </div>
            <div className="absolute top-10 right-0 w-1/2 rotate-12 bg-body-light p-3 pb-10 shadow-lg">
              <Image
                {...p('painter')}
                alt="A painter in her studio"
                rounded="rounded-none"
                aspect="aspect-[4/5]"
                className="w-full object-cover"
              />
            </div>
          </div>
          <Caption
            number="01"
            title="Snapshot stack"
          />
        </div>

        {/* 2. Offset drop pair */}
        <div>
          <div className="grid grid-cols-2 gap-6 pr-4 pb-4">
            <div className="drop drop-orange">
              <Image
                {...p('knitwear-designer')}
                alt="A knitwear designer with her yarn"
                rounded="rounded-none"
                aspect="aspect-[4/5]"
                className="w-full object-cover"
              />
            </div>
            <div className="drop drop-periwinkle mt-16">
              <Image
                {...p('jewellery-maker')}
                alt="A jewellery maker at her bench"
                rounded="rounded-none"
                aspect="aspect-[4/5]"
                className="w-full object-cover"
              />
            </div>
          </div>
          <Caption
            number="02"
            title="Offset pair with hard shadows"
          />
        </div>

        {/* 3. Circle, rectangle & stamp */}
        <div>
          <div className="relative mx-auto max-w-md pb-10">
            <div className="drop drop-green w-3/4">
              <Image
                src="https://speedwell-cdn.gallop.software/images/layout-1/pexels-cottonbro-4154192-md.jpg"
                width={700}
                height={1050}
                alt="Hands at work on a craft project"
                rounded="rounded-none"
                aspect="aspect-[4/5]"
                className="w-full object-cover"
              />
            </div>
            <div className="absolute right-0 bottom-0 w-1/2 overflow-hidden rounded-full ring-8 ring-accent4">
              <Image
                {...p('studio-founder')}
                alt="A studio founder smiling"
                rounded="rounded-full"
                aspect="aspect-square"
                className="w-full object-cover object-top"
              />
            </div>
            <div className="absolute top-6 right-6 flex h-24 w-24 rotate-12 flex-col items-center justify-center rounded-full bg-accent6 text-center">
              <Span
                fontSize="text-[9px]"
                color="text-contrast-dark"
                className="font-bold tracking-[0.2em] uppercase"
              >
                Meet the
              </Span>
              <Span
                fontSize="text-lg"
                color="text-contrast-dark"
                className="font-heading italic"
              >
                maker
              </Span>
            </div>
          </div>
          <Caption
            number="03"
            title="Rectangle, circle & stamp"
          />
        </div>

        {/* 4. Stitched mosaic */}
        <div>
          <div className="stitch stitch-cream grid grid-cols-3 grid-rows-2 gap-2 bg-accent4 p-4">
            <div className="col-span-2 row-span-2">
              <Image
                src="https://speedwell-cdn.gallop.software/images/profiles/pexels-moose-photos-170195-1587009-md.jpg"
                width={700}
                height={1050}
                alt="A maker smiling in her studio"
                rounded="rounded-none"
                className="h-full w-full object-cover"
              />
            </div>
            <Image
              src="https://speedwell-cdn.gallop.software/images/layout-1/pexels-mareklevak-2265482-md.jpg"
              width={700}
              height={467}
              alt="A tidy workbench"
              rounded="rounded-none"
              aspect="aspect-square"
              className="w-full object-cover"
            />
            <Image
              src="https://speedwell-cdn.gallop.software/images/layout-1/pexels-pixabay-221185-md.jpg"
              width={700}
              height={467}
              alt="Notebook and coffee"
              rounded="rounded-none"
              aspect="aspect-square"
              className="w-full object-cover"
            />
          </div>
          <Caption
            number="04"
            title="Stitched mosaic"
          />
        </div>

        {/* 5. Arch & strip */}
        <div>
          <div className="flex items-end gap-4">
            <div className="w-1/2 overflow-hidden rounded-t-full bg-accent2">
              <Image
                {...p('florist')}
                alt="A florist in her shop"
                rounded="rounded-none"
                aspect="aspect-[3/4]"
                className="w-full object-cover"
              />
            </div>
            <div className="flex w-1/2 flex-col gap-4">
              <div className="bg-accent6 p-5">
                <Paragraph
                  fontSize="text-xl"
                  lineHeight="leading-snug"
                  color="text-contrast-dark"
                  margin="mb-0"
                  className="font-heading italic"
                >
                  “I sold out my first spring market.”
                </Paragraph>
              </div>
              <Image
                {...p('potter')}
                alt="A potter with her bowls"
                rounded="rounded-none"
                aspect="aspect-[4/3]"
                className="w-full object-cover"
              />
            </div>
          </div>
          <Caption
            number="05"
            title="Arch, quote card & strip"
          />
        </div>

        {/* 6. Coloured frame trio */}
        <div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { name: 'painter', bg: 'bg-accent6', tilt: '-rotate-3' },
              {
                name: 'knitwear-designer',
                bg: 'bg-accent5-light',
                tilt: 'translate-y-6',
              },
              { name: 'jewellery-maker', bg: 'bg-accent', tilt: 'rotate-3' },
            ].map((item) => (
              <div
                key={item.name}
                className={`${item.bg} ${item.tilt} p-2`}
              >
                <Image
                  {...p(item.name)}
                  alt="A maker in her studio"
                  rounded="rounded-none"
                  aspect="aspect-[3/5]"
                  className="w-full object-cover"
                />
              </div>
            ))}
          </div>
          <Caption
            number="06"
            title="Coloured frame trio"
          />
        </div>
      </Grid>
    </Section>
  )
}
