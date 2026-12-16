import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Span } from '@/components/span'
import { Button } from '@/components/button'
import { Icon } from '@/components/icon'
import { List, Li } from '@/components/list'
import { Section } from '@/components/section'
import { Grid } from '@/components/grid'
import checkIcon from '@iconify/icons-lucide/check'

const plans = [
  {
    name: 'The Free Shelf',
    price: '$0',
    note: 'forever',
    blurb: 'Six workbooks and the weekly letter, to get you started.',
    perks: [
      'Six printable freebies',
      'Letters from the workbench',
      'Podcast show notes',
    ],
    drop: 'drop-green',
    button: 'bg-contrast-dark text-accent3 hover:bg-contrast',
    cta: 'Get the freebies',
  },
  {
    name: 'One Course',
    price: '$249',
    note: 'one payment',
    blurb: 'Pick the course that fits the step you are on right now.',
    perks: [
      'Six weekly lessons',
      'Workbooks and templates',
      'Lifetime access',
      'Monthly live Q&A',
    ],
    drop: 'drop-orange',
    button: 'bg-accent text-accent-contrast hover:bg-accent-dark',
    cta: 'Choose a course',
    featured: true,
  },
  {
    name: 'The Whole School',
    price: '$549',
    note: 'all three courses',
    blurb: 'Every course, every update, and a seat at the studio table.',
    perks: [
      'All three courses',
      'Private maker community',
      'Quarterly shop reviews',
      'Every new lesson, free',
    ],
    drop: 'drop-periwinkle',
    button: 'bg-contrast-dark text-accent3 hover:bg-contrast',
    cta: 'Join the school',
  },
]

export default function Pricing() {
  return (
    <Section
      id="pricing"
      className="watercolor bg-accent4 py-24 sm:py-28"
    >
      <Label
        fontFamily="font-heading2"
        letterSpacing="tracking-[0.25em]"
        textTransform="uppercase"
        textAlign="text-center"
        color="text-contrast-dark"
        margin="mb-4"
      >
        06 · Pricing
      </Label>
      <Heading
        as="h2"
        fontSize="text-5xl sm:text-6xl"
        fontWeight="font-normal"
        textAlign="text-center"
        color="text-contrast-dark"
        margin="mb-16"
      >
        Simple, <span className="italic">honest</span> prices
      </Heading>
      <Grid
        cols="grid-cols-1 lg:grid-cols-3"
        gap="gap-10"
        className="items-start"
      >
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`drop relative flex flex-col bg-body-light p-8 ${plan.drop} ${plan.featured ? 'lg:-mt-6 lg:pb-14' : ''}`}
          >
            {plan.featured && (
              <div className="absolute -top-8 -right-6 flex h-24 w-24 rotate-12 flex-col items-center justify-center rounded-full bg-accent6 text-center">
                <Span
                  fontSize="text-[9px]"
                  color="text-contrast-dark"
                  className="font-bold tracking-[0.2em] uppercase"
                >
                  Most
                </Span>
                <Span
                  fontSize="text-lg"
                  color="text-contrast-dark"
                  className="font-heading italic"
                >
                  loved
                </Span>
              </div>
            )}
            <Label
              fontFamily="font-heading2"
              fontSize="text-xs"
              letterSpacing="tracking-[0.2em]"
              textTransform="uppercase"
              color="text-contrast-light"
              margin="mb-3"
            >
              {plan.name}
            </Label>
            <div className="mb-1 flex items-baseline gap-3">
              <Span
                fontSize="text-6xl"
                color="text-contrast-dark"
                className="font-heading3 font-bold"
              >
                {plan.price}
              </Span>
              <Span
                fontSize="text-sm"
                color="text-contrast-light"
              >
                {plan.note}
              </Span>
            </div>
            <Paragraph
              margin="mb-6"
              className="border-b border-dashed border-contrast/25 pb-6"
            >
              {plan.blurb}
            </Paragraph>
            <List
              variant="unstyled"
              className="mb-8 space-y-3"
            >
              {plan.perks.map((perk) => (
                <Li
                  key={perk}
                  className="flex items-start gap-3"
                >
                  <Icon
                    icon={checkIcon}
                    className="mt-1 h-4 w-4 shrink-0 text-accent-dark"
                  />
                  {perk}
                </Li>
              ))}
            </List>
            <Button
              href="/courses"
              variant="brand"
              className={`mt-auto w-full ${plan.button}`}
            >
              {plan.cta}
            </Button>
          </div>
        ))}
      </Grid>
    </Section>
  )
}
