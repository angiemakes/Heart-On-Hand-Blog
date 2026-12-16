import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Icon } from '@/components/icon'
import { Section } from '@/components/section'
import { Grid } from '@/components/grid'
import downloadIcon from '@iconify/icons-lucide/download'
import packageIcon from '@iconify/icons-lucide/package'
import heartIcon from '@iconify/icons-lucide/heart-handshake'

const perks = [
  {
    icon: downloadIcon,
    title: 'Instant downloads',
    text: 'Digital files arrive by email as soon as you check out.',
    circle: 'bg-accent6',
  },
  {
    icon: packageIcon,
    title: 'Packed by hand',
    text: 'Physical orders ship in three working days, plastic-free.',
    circle: 'bg-accent4',
  },
  {
    icon: heartIcon,
    title: 'Happy or refunded',
    text: 'Not right for you? Write within 14 days for a full refund.',
    circle: 'bg-accent5-light',
  },
]

export default function Perks() {
  return (
    <Section className="bg-contrast-dark py-14 sm:py-16">
      <Grid
        cols="grid-cols-1 md:grid-cols-3"
        gap="gap-10"
      >
        {perks.map((perk) => (
          <div
            key={perk.title}
            className="flex items-start gap-5"
          >
            <span
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-contrast-dark ${perk.circle}`}
            >
              <Icon
                icon={perk.icon}
                className="h-6 w-6"
              />
            </span>
            <div>
              <Heading
                as="h3"
                fontSize="text-2xl"
                fontWeight="font-normal"
                color="text-accent3"
                margin="mb-1"
              >
                {perk.title}
              </Heading>
              <Paragraph
                color="text-body-dark"
                margin="mb-0"
              >
                {perk.text}
              </Paragraph>
            </div>
          </div>
        ))}
      </Grid>
    </Section>
  )
}
