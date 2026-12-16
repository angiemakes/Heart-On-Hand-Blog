import { Label } from '@/components/label'
import { Paragraph } from '@/components/paragraph'
import { Image } from '@/components/image'
import { Columns, Column } from '@/components/columns'
import { Section } from '@/components/section'

export default function Story() {
  return (
    <Section className="bg-body py-24 sm:py-32">
      <Columns
        cols="grid-cols-1 lg:grid-cols-[3fr_2fr]"
        gap="gap-14 lg:gap-20"
        align="items-center"
      >
        <Column>
          <Label
            fontFamily="font-heading2"
            letterSpacing="tracking-[0.25em]"
            textTransform="uppercase"
            color="text-accent-dark"
            margin="mb-6"
          >
            Where it started
          </Label>
          <Paragraph
            fontFamily="font-heading"
            fontSize="text-3xl sm:text-4xl"
            lineHeight="leading-snug"
            color="text-contrast-dark"
            margin="mb-10"
          >
            My first sale was a pair of hand-stitched mittens, sold to a
            neighbour for{' '}
            <span className="bg-accent6 box-decoration-clone px-2 italic">
              six dollars
            </span>
            . I still have the six dollars.
          </Paragraph>
          <Columns
            cols="grid-cols-1 sm:grid-cols-2"
            gap="gap-8"
          >
            <Column>
              <Paragraph margin="mb-0">
                What nobody told me was how lonely and confusing it would be. I
                spent years guessing at prices, posting into the void and saying
                yes to every market, until I burned out and nearly closed my
                shop.
              </Paragraph>
            </Column>
            <Column>
              <Paragraph margin="mb-0">
                Heart On Hand is everything I learned climbing back out: simple,
                honest ways to get seen and sell your work, built for people who
                would rather be making.
              </Paragraph>
            </Column>
          </Columns>
        </Column>
        <Column className="mx-auto w-full max-w-md">
          <div className="drop drop-yellow stitch stitch-cream">
            <Image
              src="https://speedwell-cdn.gallop.software/images/layout-1/pexels-mareklevak-2265482-md.jpg"
              width={700}
              height={467}
              alt="Planning a new online shop on a tablet"
              rounded="rounded-none"
              aspect="aspect-[4/5]"
              className="w-full object-cover"
            />
          </div>
        </Column>
      </Columns>
    </Section>
  )
}
