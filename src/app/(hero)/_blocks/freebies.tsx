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
    tag: 'Free worksheet',
    title: 'Price Your Handmade Work (Without the Guilt)',
    image: {
      src: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-cottonbro-4154192-md.jpg',
      width: 700,
      height: 1050,
      alt: 'Hands holding handmade bottled products',
    },
  },
  {
    tag: 'Free checklist',
    title: 'Ten Photos Every Product Listing Needs',
    image: {
      src: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-blanca-isela-2156722885-35240180-md.jpg',
      width: 700,
      height: 467,
      alt: 'A matcha latte on a yellow coaster',
    },
  },
  {
    tag: 'Free mini-course',
    title: 'Five Days to a Shop People Remember',
    image: {
      src: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-mareklevak-2265482-md.jpg',
      width: 700,
      height: 467,
      alt: 'Woman browsing an online shop on a tablet',
    },
  },
]

const tagColors = ['bg-accent6', 'bg-accent4', 'bg-accent5']

export default function Freebies() {
  return (
    <Section
      id="freebies"
      className="bg-accent5-light py-24 sm:py-32"
    >
      <Label
        fontFamily="font-heading2"
        letterSpacing="tracking-[0.25em]"
        textTransform="uppercase"
        textAlign="text-center"
        color="text-accent2"
        margin="mb-2"
      >
        Free downloads to grow your creative business
      </Label>
      <Heading
        as="h2"
        color="text-accent2"
        fontSize="text-6xl sm:text-8xl"
        fontWeight="font-normal"
        textAlign="text-center"
        margin="mb-14"
        className="uppercase"
      >
        Freebies
      </Heading>
      <Grid
        cols="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        gap="gap-0"
        className="mx-auto max-w-5xl shadow-xl"
      >
        {freebies.map((item, i) => (
          <Link
            key={item.title}
            href="/freebies"
            className="group flex flex-col"
          >
            <Image
              {...item.image}
              alt={item.image.alt}
              rounded="rounded-none"
              aspect="aspect-square"
              className="w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
            />
            <div className="relative flex aspect-square flex-col items-center justify-center bg-body px-8 text-center">
              <Label
                fontSize="text-[11px]"
                fontWeight="font-bold"
                letterSpacing="tracking-[0.2em]"
                textTransform="uppercase"
                color="text-contrast-dark"
                margin="mb-6"
                className={`tag-hex px-6 py-2 ${tagColors[i % tagColors.length]}`}
              >
                {item.tag}
              </Label>
              <Heading
                as="h3"
                fontSize="text-2xl"
                fontWeight="font-normal"
                textAlign="text-center"
                margin="mb-0"
              >
                {item.title}
              </Heading>
              <Icon
                icon={downloadIcon}
                className="absolute right-5 bottom-5 h-5 w-5 text-contrast-light transition-colors group-hover:text-accent"
              />
            </div>
          </Link>
        ))}
      </Grid>
    </Section>
  )
}
