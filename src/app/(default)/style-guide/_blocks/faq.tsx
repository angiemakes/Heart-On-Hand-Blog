import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Accordion } from '@/components/accordion'
import { Section } from '@/components/section'
import { Columns, Column } from '@/components/columns'

const questions = [
  {
    q: 'Do I need a website before I start a course?',
    a: 'Not at all. Plenty of makers start with a market stall or an Instagram account. The lessons work with whatever you have today.',
  },
  {
    q: 'How long do I keep access to the lessons?',
    a: 'For as long as the school is open. Rewatch, catch up after a busy season, or start again from lesson one whenever you like.',
  },
  {
    q: 'What if I fall behind?',
    a: 'There is no behind. Each course is split into short weekly steps, and every step is waiting for you when you are ready.',
  },
  {
    q: 'Can I get a refund?',
    a: 'Yes. If a course is not right for you, write to us within 14 days and we will refund you in full, no awkward questions.',
  },
]

export default function Faq() {
  return (
    <Section
      id="accordions"
      className="bg-accent6-light py-24 sm:py-28"
    >
      <Columns
        cols="grid-cols-1 lg:grid-cols-[1fr_1.6fr]"
        gap="gap-12 lg:gap-20"
      >
        <Column>
          <Label
            fontFamily="font-heading2"
            letterSpacing="tracking-[0.25em]"
            textTransform="uppercase"
            color="text-accent-dark"
            margin="mb-4"
          >
            05 · Accordions
          </Label>
          <Heading
            as="h2"
            fontSize="text-5xl sm:text-6xl"
            fontWeight="font-normal"
            margin="mb-6"
          >
            Questions, <span className="italic">answered</span>
          </Heading>
          <Paragraph className="max-w-sm">
            Accordions keep long answers tidy. Each one opens on its own, so a
            visitor only reads what they came for.
          </Paragraph>
        </Column>
        <Column>
          {questions.map((item) => (
            <Accordion
              key={item.q}
              headingText={item.q}
            >
              {item.a}
            </Accordion>
          ))}
        </Column>
      </Columns>
    </Section>
  )
}
