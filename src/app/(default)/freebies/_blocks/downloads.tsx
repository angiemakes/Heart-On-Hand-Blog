import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Link } from '@/components/link'
import { Icon } from '@/components/icon'
import { Section } from '@/components/section'
import { Grid } from '@/components/grid'
import downloadIcon from '@iconify/icons-lucide/download'

const freebies = [
  {
    tag: 'Worksheet',
    tagClass: 'bg-accent6',
    title: 'Price Your Handmade Work (Without the Guilt)',
    text: 'A one-page formula plus prompts for the money mindset stuff.',
  },
  {
    tag: 'Checklist',
    tagClass: 'bg-accent4',
    title: 'Ten Photos Every Product Listing Needs',
    text: 'Shot list, lighting tips and a phone-only set-up.',
  },
  {
    tag: 'Mini-course',
    tagClass: 'bg-accent5-light',
    title: 'Five Days to a Shop People Remember',
    text: 'One short lesson a day straight to your inbox.',
  },
  {
    tag: 'Template',
    tagClass: 'bg-accent4',
    title: 'The Welcome Email That Sells for You',
    text: 'Copy, paste and personalise my best-performing email.',
  },
  {
    tag: 'Planner',
    tagClass: 'bg-accent5-light',
    title: 'A Gentle 90-Day Content Plan',
    text: 'Three posts a week, planned around your making seasons.',
  },
  {
    tag: 'Guide',
    tagClass: 'bg-accent6',
    title: 'Your First Craft Fair, Start to Finish',
    text: 'What to bring, how to price and how to follow up after.',
  },
]

export default function Downloads() {
  return (
    <Section className="bg-accent5-light pb-24 sm:pb-32">
      <Grid
        cols="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        gap="gap-6"
      >
        {freebies.map((item) => (
          <Link
            key={item.title}
            href="#get-freebie"
            className="group relative flex flex-col items-center bg-body px-8 pt-12 pb-14 text-center shadow-sm transition-shadow hover:shadow-xl"
          >
            <Label
              fontSize="text-[11px]"
              fontWeight="font-bold"
              letterSpacing="tracking-[0.2em]"
              textTransform="uppercase"
              color="text-contrast-dark"
              margin="mb-6"
              className={`tag-ribbon ${item.tagClass}`}
            >
              {item.tag}
            </Label>
            <Heading
              as="h2"
              fontSize="text-2xl"
              fontWeight="font-normal"
              textAlign="text-center"
              margin="mb-3"
            >
              {item.title}
            </Heading>
            <Paragraph
              variant="small"
              textAlign="text-center"
              color="text-contrast-light"
              margin="mb-0"
            >
              {item.text}
            </Paragraph>
            <Icon
              icon={downloadIcon}
              className="absolute bottom-5 left-1/2 h-5 w-5 -translate-x-1/2 text-contrast-light transition-colors group-hover:text-accent"
            />
          </Link>
        ))}
      </Grid>
    </Section>
  )
}
