import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Button } from '@/components/button'
import { Icon } from '@/components/icon'
import { Section } from '@/components/section'
import { Columns, Column } from '@/components/columns'
import { List, Li } from '@/components/list'
import mailIcon from '@iconify/icons-lucide/mail'
import checkIcon from '@iconify/icons-lucide/check'

const perks = [
  'One lesson you can use the same day',
  'A story from the studio',
  'First dibs on new courses',
]

export default function Newsletter() {
  return (
    <Section
      id="newsletter"
      className="watercolor bg-accent5 py-16 sm:py-20"
    >
      <Columns
        cols="grid-cols-1 lg:grid-cols-2"
        gap="gap-12 lg:gap-20"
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
            Once a week, never more
          </Label>
          <Heading
            as="h2"
            color="text-contrast-dark"
            fontSize="text-5xl sm:text-6xl"
            fontWeight="font-normal"
            lineHeight="leading-[1.05]"
            margin="mb-6"
          >
            Letters from the <span className="italic">workbench</span>
          </Heading>
          <Paragraph
            color="text-contrast-dark"
            margin="mb-0"
            className="max-w-lg"
          >
            A friendly Sunday email for makers. Unsubscribe any time, no hard
            feelings.
          </Paragraph>
        </Column>
        <Column>
          <div className="stitch stitch-ink drop drop-ink bg-body-light px-8 py-10 sm:px-12">
            <Icon
              icon={mailIcon}
              className="mb-6 h-10 w-10 text-accent5-dark"
            />
            <List
              variant="unstyled"
              spacing="loose"
              className="mb-8"
            >
              {perks.map((perk) => (
                <Li
                  key={perk}
                  className="flex items-center gap-3 text-lg text-contrast-dark"
                >
                  <Icon
                    icon={checkIcon}
                    className="h-5 w-5 shrink-0 text-accent5-dark"
                  />
                  {perk}
                </Li>
              ))}
            </List>
            <Button
              href="/contact"
              variant="brand"
              className="w-full bg-contrast-dark text-accent3 hover:bg-contrast"
            >
              Send me the letters
            </Button>
          </div>
        </Column>
      </Columns>
    </Section>
  )
}
