import { Heading } from '@/components/heading'
import { Label } from '@/components/label'
import { Paragraph } from '@/components/paragraph'
import { Section } from '@/components/section'
import { Grid } from '@/components/grid'
import { ProductCard, type Product } from '@/components/product-card'

const products: Product[] = [
  {
    name: 'The Pricing Workbook',
    slug: 'pricing-workbook',
    price: '$24',
    tag: 'Workbook',
    tagClass: 'bg-accent6',
    drop: 'drop-orange',
    blurb:
      'Work out what each piece really costs you, then set a price you can say out loud without flinching.',
    details: '42-page PDF · print or fill in on screen',
    alt: 'A spiral-bound pricing workbook open beside a calculator and pencil',
  },
  {
    name: 'Social Post Templates',
    slug: 'social-templates',
    price: '$29',
    tag: 'Templates',
    tagClass: 'bg-accent4',
    drop: 'drop-pink',
    blurb:
      'Sixty colourful post and story layouts. Drop in your photos and post a week of content in an hour.',
    details: '60 Canva templates · feed and stories',
    alt: 'A tablet and phone showing a grid of colourful social media templates',
  },
  {
    name: 'The Maker’s Week Planner',
    slug: 'planner',
    price: '$16',
    tag: 'Printable',
    tagClass: 'bg-accent2-light',
    drop: 'drop-periwinkle',
    blurb:
      'A weekly spread with room for making, marketing and the admin you keep putting off.',
    details: 'A5 and Letter PDF · undated',
    alt: 'An open weekly planner with handwritten notes and colourful sticky tabs',
  },
  {
    name: 'Phone Photo Guide',
    slug: 'photo-guide',
    price: '$19',
    tag: 'Guide',
    tagClass: 'bg-accent5-light',
    drop: 'drop-green',
    blurb:
      'Light, angles and simple set-ups for product photos that sell, with nothing but your phone.',
    details: '28-page PDF · with shot lists',
    alt: 'A phone on a small tripod photographing a ceramic mug beside a photo guide booklet',
  },
]

export default function Downloads() {
  return (
    <Section
      id="downloads"
      className="bg-body py-16 sm:py-20"
    >
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <Label
            fontFamily="font-heading2"
            letterSpacing="tracking-[0.25em]"
            textTransform="uppercase"
            color="text-accent-dark"
            margin="mb-4"
          >
            Instant downloads
          </Label>
          <Heading
            as="h2"
            fontSize="text-5xl sm:text-6xl"
            fontWeight="font-normal"
            margin="mb-0"
          >
            Workbooks <span className="italic">&amp; templates</span>
          </Heading>
        </div>
        <Paragraph
          margin="mb-0"
          className="max-w-sm"
        >
          Sent straight to your inbox the moment you check out. Yours to keep
          and reuse.
        </Paragraph>
      </div>
      <Grid
        cols="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        gap="gap-10 lg:gap-8"
      >
        {products.map((product) => (
          <ProductCard
            key={product.slug}
            product={product}
          />
        ))}
      </Grid>
    </Section>
  )
}
