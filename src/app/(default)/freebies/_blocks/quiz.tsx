import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { List, Li } from '@/components/list'
import { Section } from '@/components/section'
import { Columns, Column } from '@/components/columns'

const questions = [
  'Do you know exactly who your favourite customer is?',
  'Could a stranger tell what you sell in five seconds?',
  'Do your prices include paying yourself?',
  'Do you have a way to reach past buyers besides social media?',
  'Do you have a plan for your slow season?',
  'Do you take at least one full day off a week?',
]

export default function Quiz() {
  return (
    <Section
      id="quiz"
      className="watercolor bg-accent py-24 sm:py-32"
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
            What&apos;s holding your shop back?
          </Heading>
          <Paragraph
            color="text-accent3"
            fontWeight="font-semibold"
            margin="mb-0"
          >
            Answer these six questions with a quick yes or no. Count your
            &ldquo;no&rdquo; answers, then tell me your score below and
            I&apos;ll send the lessons and freebies that will help most right
            now.
          </Paragraph>
        </Column>
        <Column>
          <div className="bg-body px-8 py-10 shadow-xl sm:px-12">
            <List
              variant="numbered"
              spacing="loose"
            >
              {questions.map((question) => (
                <Li key={question}>{question}</Li>
              ))}
            </List>
          </div>
        </Column>
      </Columns>
    </Section>
  )
}
