import { Heading } from '@/components/heading'
import { Label } from '@/components/label'
import { Image } from '@/components/image'
import { Link } from '@/components/link'
import { Icon } from '@/components/icon'
import { Section } from '@/components/section'
import { Grid } from '@/components/grid'
import downloadIcon from '@iconify/icons-lucide/download'

const freebies = [
  {
    tag: 'Worksheet',
    title: 'Price Your Handmade Work (Without the Guilt)',
    image: {
      src: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-cottonbro-4154192-md.jpg',
      width: 700,
      height: 1050,
      alt: 'Hands holding handmade bottled products',
    },
  },
  {
    tag: 'Checklist',
    title: 'Ten Photos Every Product Listing Needs',
    image: {
      src: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-blanca-isela-2156722885-35240180-md.jpg',
      width: 700,
      height: 467,
      alt: 'A matcha latte on a yellow coaster',
    },
  },
  {
    tag: 'Email course',
    title: 'Five Days to a Shop People Remember',
    image: {
      src: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-mareklevak-2265482-md.jpg',
      width: 700,
      height: 467,
      alt: 'Woman browsing an online shop on a tablet',
    },
  },
]

const tagColors = ['bg-accent6', 'bg-accent4', 'bg-accent2-light']

const cardDrops = ['drop-yellow', 'drop-pink', 'drop-periwinkle']

export default function Freebies() {
  return (
    <Section
      id="freebies"
      className="bg-accent5-light py-16 sm:py-20"
    >
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <div>
          <Label
            fontFamily="font-heading2"
            letterSpacing="tracking-[0.25em]"
            textTransform="uppercase"
            color="text-contrast"
            margin="mb-3"
          >
            Take one, they cost nothing
          </Label>
          <Heading
            as="h2"
            color="text-contrast-dark"
            fontSize="text-5xl sm:text-6xl"
            fontWeight="font-normal"
            margin="mb-0"
          >
            The free <span className="italic text-accent5-dark">shelf</span>
          </Heading>
        </div>
        <Link
          href="/freebies"
          className="font-bold tracking-[0.15em] text-contrast-dark uppercase underline decoration-2 underline-offset-8 hover:text-accent5-dark"
        >
          See all six
        </Link>
      </div>
      <Grid
        cols="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        gap="gap-10"
      >
        {freebies.map((item, i) => (
          <Link
            key={item.title}
            href="/freebies"
            className={`group drop flex flex-col bg-body-light p-4 transition-transform duration-300 hover:-translate-y-1 ${cardDrops[i % cardDrops.length]}`}
          >
            <Image
              {...item.image}
              alt={item.image.alt}
              rounded="rounded-none"
              aspect="aspect-[4/3]"
              className="w-full object-cover"
            />
            <div className="flex flex-1 flex-col px-2 pt-4 pb-2">
              <Label
                fontSize="text-[11px]"
                fontWeight="font-bold"
                letterSpacing="tracking-[0.2em]"
                textTransform="uppercase"
                color="text-contrast-dark"
                margin="mb-4"
                className={`tag-ribbon self-start ${tagColors[i % tagColors.length]}`}
              >
                {item.tag}
              </Label>
              <Heading
                as="h3"
                fontSize="text-2xl"
                fontWeight="font-normal"
                margin="mb-6"
                className="flex-1"
              >
                {item.title}
              </Heading>
              <span className="inline-flex items-center gap-2 text-sm font-bold tracking-[0.15em] text-contrast-dark uppercase group-hover:text-accent5-dark">
                <Icon
                  icon={downloadIcon}
                  className="h-4 w-4"
                />
                Download
              </span>
            </div>
          </Link>
        ))}
      </Grid>
    </Section>
  )
}
