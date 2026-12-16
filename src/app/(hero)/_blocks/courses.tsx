import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Span } from '@/components/span'
import { Button } from '@/components/button'
import { Link } from '@/components/link'
import { Section } from '@/components/section'
import { Grid } from '@/components/grid'
import loginIcon from '@iconify/icons-lucide/log-in'

const courses = [
  {
    number: '01',
    kicker: 'Get seen',
    title: 'The Visibility Studio',
    description:
      'A six-week plan to show up online in a way that feels like you, and brings the right people to your shop.',
  },
  {
    number: '02',
    kicker: 'Sell with heart',
    title: 'Shop Launch Lab',
    description:
      'Everything you need to open (or reopen) your online shop: pricing, photos, listings and a launch that works.',
  },
  {
    number: '03',
    kicker: 'Grow steady',
    title: 'The Email Garden',
    description:
      'Build a small, loyal email list that buys from you again and again, without being pushy.',
  },
]

const drops = ['drop-orange', 'drop-pink', 'drop-green']

export default function Courses() {
  return (
    <Section
      id="courses"
      className="bg-accent6-light py-16 sm:py-20"
    >
      <Label
        fontFamily="font-heading2"
        letterSpacing="tracking-[0.25em]"
        textTransform="uppercase"
        color="text-contrast"
        margin="mb-4"
      >
        Courses made to be finished
      </Label>
      <Heading
        as="h2"
        fontSize="text-5xl sm:text-6xl"
        fontWeight="font-normal"
        color="text-contrast-dark"
        margin="mb-14"
        className="max-w-3xl"
      >
        Three courses, <span className="italic">one</span> small step at a time
      </Heading>
      <Grid
        cols="grid-cols-1 lg:grid-cols-3"
        gap="gap-10"
        className="mb-16"
      >
        {courses.map((course, i) => (
          <Link
            key={course.title}
            href="/courses"
            className={`group drop flex flex-col bg-body-light p-8 transition-transform duration-300 hover:-translate-y-1 ${drops[i % drops.length]}`}
          >
            <Span
              fontSize="text-6xl"
              color="text-accent-dark"
              className="mb-6 block font-heading italic"
            >
              {course.number}
            </Span>
            <Label
              fontFamily="font-heading2"
              fontSize="text-xs"
              letterSpacing="tracking-[0.2em]"
              textTransform="uppercase"
              color="text-contrast-light"
              margin="mb-2"
            >
              {course.kicker}
            </Label>
            <Heading
              as="h3"
              fontSize="text-3xl"
              fontWeight="font-normal"
              margin="mb-4"
            >
              {course.title}
            </Heading>
            <Paragraph
              margin="mb-6"
              className="flex-1"
            >
              {course.description}
            </Paragraph>
            <Span
              fontSize="text-sm"
              color="text-contrast-dark"
              className="font-bold tracking-[0.15em] uppercase group-hover:text-accent-dark"
            >
              Take a look →
            </Span>
          </Link>
        ))}
      </Grid>
      <div className="stitch stitch-ink flex flex-wrap items-center justify-between gap-4 bg-body-light px-8 py-7">
        <Paragraph
          fontSize="text-lg"
          color="text-contrast-dark"
          margin="mb-0"
        >
          Already enrolled? Your lessons are waiting.
        </Paragraph>
        <Button
          href="/courses#member-login"
          variant="brand"
          icon={loginIcon}
          iconPlacement="after"
          className="bg-contrast-dark text-accent3 hover:bg-contrast"
        >
          Member login
        </Button>
      </div>
    </Section>
  )
}
