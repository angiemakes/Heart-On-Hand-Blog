import { Image } from '@/components/image'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Button } from '@/components/button'
import { Columns, Column } from '@/components/columns'
import arrowRightIcon from '@iconify/icons-heroicons/arrow-right-20-solid'

/** Promotion strip shown above the home page's menu */
export function PromoBanner() {
  return (
    <aside className="watercolor bg-accent-light px-3 py-3 sm:px-8 sm:py-8">
      <div className="mx-auto max-w-7xl bg-body px-5 py-5 sm:px-10 sm:py-8 lg:py-6">
        <Columns
          cols="grid-cols-1 lg:grid-cols-[auto_1fr_1fr]"
          gap="gap-4 sm:gap-8 lg:gap-10"
          align="items-center"
        >
          <Column className="hidden lg:block">
            <Image
              src="https://speedwell-cdn.gallop.software/images/profiles/pexels-moose-photos-170195-1587009-sm.jpg"
              width={300}
              height={450}
              alt="Smiling woman holding a bright orange notebook"
              rounded="rounded-3xl"
              className="-my-14 w-32 -rotate-6 border-[6px] border-contrast-dark shadow-xl"
            />
          </Column>
          <Column>
            <Paragraph
              fontFamily="font-heading"
              fontSize="text-2xl sm:text-4xl"
              fontWeight="font-normal"
              lineHeight="leading-tight"
              color="text-contrast"
              margin="mb-3"
              className="uppercase"
            >
              Ready to <em className="normal-case">finally</em>{' '}
              <span className="scribble-underline scribble-olive">
                get seen
              </span>
              ?
            </Paragraph>
            <Label
              fontFamily="font-heading2"
              fontSize="text-xs sm:text-base"
              letterSpacing="tracking-[0.2em]"
              textTransform="uppercase"
              color="text-contrast"
              margin="mb-0"
            >
              Join my free 5-day mini-course!
            </Label>
          </Column>
          <Column>
            <Paragraph
              color="text-contrast"
              margin="mb-5"
              className="hidden sm:block"
            >
              Five short lessons to help your handmade or creative business
              stand out online, so the right people find you and keep coming
              back.
            </Paragraph>
            <Button
              href="/freebies"
              variant="brand"
              icon={arrowRightIcon}
              iconPlacement="after"
              className="bg-accent6 text-contrast-dark hover:bg-accent6-light"
            >
              Save my free spot
            </Button>
          </Column>
        </Columns>
      </div>
    </aside>
  )
}
