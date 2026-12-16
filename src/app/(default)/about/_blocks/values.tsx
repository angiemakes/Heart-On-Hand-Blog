import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Section } from '@/components/section'
import { Grid } from '@/components/grid'

const values = [
  {
    number: '01',
    title: 'Heart first',
    text: 'Your business should fit your life, not swallow it. Every lesson starts with what you actually want.',
  },
  {
    number: '02',
    title: 'Hands on',
    text: 'No theory for its own sake. You get templates, scripts and small steps you can use the same afternoon.',
  },
  {
    number: '03',
    title: 'Steady, not frantic',
    text: 'Slow, loyal growth beats viral spikes. We build things that keep working while you make.',
  },
]

export default function Values() {
  return (
    <Section className="watercolor bg-accent2 py-24 sm:py-32">
      <Label
        fontFamily="font-heading2"
        letterSpacing="tracking-[0.25em]"
        textTransform="uppercase"
        textAlign="text-center"
        color="text-accent4-light"
        margin="mb-3"
      >
        What I believe
      </Label>
      <Heading
        as="h2"
        color="text-accent3"
        fontSize="text-5xl sm:text-6xl"
        fontWeight="font-normal"
        textAlign="text-center"
        margin="mb-16"
      >
        The Heart On Hand way
      </Heading>
      <Grid
        cols="grid-cols-1 md:grid-cols-3"
        gap="gap-12"
      >
        {values.map((value) => (
          <div
            key={value.number}
            className="border-t border-accent3/30 pt-8"
          >
            <Label
              fontFamily="font-heading3"
              fontSize="text-3xl"
              color="text-accent6-light"
              margin="mb-3"
            >
              {value.number}
            </Label>
            <Heading
              as="h3"
              color="text-accent3"
              fontSize="text-3xl"
              fontWeight="font-normal"
              margin="mb-4"
            >
              {value.title}
            </Heading>
            <Paragraph
              color="text-accent3"
              margin="mb-0"
            >
              {value.text}
            </Paragraph>
          </div>
        ))}
      </Grid>
    </Section>
  )
}
