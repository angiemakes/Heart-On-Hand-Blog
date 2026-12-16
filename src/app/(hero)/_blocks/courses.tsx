import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Span } from '@/components/span'
import { Button } from '@/components/button'
import { Link } from '@/components/link'
import { Section } from '@/components/section'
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

export default function Courses() {
  return (
    <Section
      id="courses"
      className="py-24 sm:py-32"
      imageSrc="https://speedwell-cdn.gallop.software/images/layout-1/pexels-diva-plavalaguna-6937932-lg.jpg"
      imageAlt="Mapping out a website plan on a whiteboard"
      overlayColor="bg-accent2/40"
    >
      <div className="mx-auto max-w-xl overflow-hidden rounded-2xl bg-body shadow-2xl">
        <Label
          fontFamily="font-heading3"
          fontSize="text-sm"
          letterSpacing="tracking-[0.15em]"
          textTransform="uppercase"
          textAlign="text-right"
          color="text-accent-contrast"
          margin="mb-0"
          className="bg-accent px-6 py-2"
        >
          The Heart On Hand course library
        </Label>
        <div className="divide-y divide-contrast/10 px-8 sm:px-10">
          {courses.map((course) => (
            <Link
              key={course.number}
              href="/courses"
              className="group block py-8"
            >
              <div className="mb-2 flex items-baseline gap-3">
                <Span
                  fontSize="text-2xl"
                  color="text-accent"
                  className="font-heading3"
                >
                  {course.number}
                </Span>
                <Span
                  fontSize="text-xs"
                  color="text-contrast-light"
                  className="font-heading2 tracking-[0.2em] uppercase"
                >
                  {course.kicker}:
                </Span>
              </div>
              <Heading
                as="h3"
                fontSize="text-3xl sm:text-4xl"
                fontWeight="font-normal"
                margin="mb-3"
                className="transition-colors group-hover:text-accent"
              >
                {course.title}
              </Heading>
              <Paragraph
                variant="small"
                margin="mb-0"
              >
                {course.description}
              </Paragraph>
            </Link>
          ))}
        </div>
        <div className="flex flex-col items-center gap-4 bg-body2 px-8 py-6 sm:flex-row sm:justify-between">
          <Paragraph
            variant="small"
            fontWeight="font-semibold"
            margin="mb-0"
          >
            Already enrolled?
          </Paragraph>
          <Button
            href="/courses#member-login"
            variant="brand"
            icon={loginIcon}
            iconPlacement="after"
            className="bg-accent2 text-accent3 hover:bg-accent2-light"
          >
            Member login
          </Button>
        </div>
      </div>
    </Section>
  )
}
