import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Span } from '@/components/span'
import { Button } from '@/components/button'
import { Section } from '@/components/section'
import { Columns, Column } from '@/components/columns'
import arrowRightIcon from '@iconify/icons-heroicons/arrow-right-20-solid'

const steps = [
  {
    say: '“Make the testimonials a slider on the home page.”',
    done: 'A new section appears in the live preview a minute later.',
  },
  {
    say: '“Try an orange and periwinkle palette.”',
    done: 'Every button, band and badge recolours at once.',
  },
  {
    say: '“Six more headshots for the about page, please.”',
    done: 'Images are made, cropped and placed for you.',
  },
]

export default function Vibecoding() {
  return (
    <Section
      id="gallop"
      className="bg-contrast-dark py-24 sm:py-32"
    >
      <Columns
        cols="grid-cols-1 lg:grid-cols-2"
        gap="gap-14 lg:gap-20"
      >
        <Column>
          <Label
            fontFamily="font-heading2"
            letterSpacing="tracking-[0.25em]"
            textTransform="uppercase"
            color="text-accent6"
            margin="mb-4"
          >
            07 · Made in Gallop
          </Label>
          <Heading
            as="h2"
            fontSize="text-5xl sm:text-6xl"
            fontWeight="font-normal"
            color="text-accent3"
            margin="mb-8"
          >
            This whole site was{' '}
            <span className="italic text-accent4">vibecoded</span>
          </Heading>
          <Paragraph
            fontSize="text-lg"
            color="text-accent3"
            margin="mb-5"
          >
            Heart On Hand was built in the Gallop editor by describing changes
            in plain words. Claude edits the real code while a live preview
            updates beside the chat, so you see every change before it ships.
          </Paragraph>
          <Paragraph
            color="text-body-dark"
            margin="mb-10"
          >
            There is no page builder lock-in. Underneath is a fast, modern
            Next.js site that you own outright: the fonts, colours, layouts and
            images in this guide are all yours to change, one sentence at a
            time.
          </Paragraph>
          <div className="flex flex-wrap gap-4">
            <Button
              href="https://gallop.software/"
              target="_blank"
              variant="brand"
              icon={arrowRightIcon}
              iconPlacement="after"
              className="bg-accent6 text-contrast-dark hover:bg-accent6-light"
            >
              Try Gallop
            </Button>
            <Button
              href="/style-guide/colors"
              variant="brand"
              className="text-accent3 ring-2 ring-accent3 hover:bg-accent3 hover:text-contrast-dark"
            >
              Play with colours
            </Button>
          </div>
        </Column>
        <Column>
          <div className="stitch stitch-cream bg-contrast p-6 sm:p-8">
            <div className="mb-6 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-accent4" />
              <span className="h-3 w-3 rounded-full bg-accent6" />
              <span className="h-3 w-3 rounded-full bg-accent5" />
            </div>
            {steps.map((step) => (
              <div
                key={step.say}
                className="mb-6 last:mb-0"
              >
                <div className="mb-2 ml-auto w-fit max-w-[85%] bg-accent2 px-4 py-3">
                  <Span
                    color="text-accent3"
                    className="block"
                  >
                    {step.say}
                  </Span>
                </div>
                <div className="w-fit max-w-[85%] bg-body px-4 py-3">
                  <Span
                    fontSize="text-sm"
                    color="text-contrast-dark"
                    className="block"
                  >
                    {step.done}
                  </Span>
                </div>
              </div>
            ))}
          </div>
        </Column>
      </Columns>
    </Section>
  )
}
