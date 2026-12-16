import { Heading } from '@/components/heading'
import { Label } from '@/components/label'
import { Paragraph } from '@/components/paragraph'
import { Section } from '@/components/section'
import { Grid } from '@/components/grid'
import { ProductCard, type Product } from '@/components/product-card'

const products: Product[] = [
  {
    name: 'Botanical Art Print',
    slug: 'art-print',
    price: '$32',
    tag: 'Print',
    tagClass: 'bg-accent4',
    drop: 'drop-pink',
    blurb:
      'Bold leaves in orange, pink and periwinkle, printed on thick matte cotton paper.',
    details: '8 × 10 in · ships rolled in a tube',
    alt: 'An abstract botanical art print in orange, pink and periwinkle beside a print tube',
  },
  {
    name: 'Studio Sticker Sheet',
    slug: 'sticker-sheet',
    price: '$8',
    tag: 'Stickers',
    tagClass: 'bg-accent6',
    drop: 'drop-yellow',
    blurb:
      'Yarn, brushes, pots and hearts for your laptop, planner or the boxes you post.',
    details: '9 die-cut vinyl stickers · weatherproof',
    alt: 'A sheet of craft-themed stickers: yarn, paintbrush, vase, heart and scissors',
  },
  {
    name: 'Linen Idea Notebook',
    slug: 'notebook',
    price: '$22',
    tag: 'Notebook',
    tagClass: 'bg-accent5-light',
    drop: 'drop-orange',
    blurb:
      'Butter-yellow linen with a pressed heart, lay-flat binding and a ribbon to hold your place.',
    details: 'A5 · 192 dotted pages',
    alt: 'A butter-yellow linen notebook with a debossed heart and a fountain pen',
  },
  {
    name: 'Maker Enamel Pins',
    slug: 'enamel-pins',
    price: '$18',
    tag: 'Set of 3',
    tagClass: 'bg-accent2-light',
    drop: 'drop-periwinkle',
    blurb:
      'A heart, a brush and a little pot in hard enamel with gold edges, for your apron or tote.',
    details: '3 pins · 1 in each',
    alt: 'Three enamel pins: a heart, a paintbrush and a pottery vase on a backing card',
  },
]

export default function Goods() {
  return (
    <Section
      id="goods"
      className="bg-body2 py-16 sm:py-20"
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
            Posted to your door
          </Label>
          <Heading
            as="h2"
            fontSize="text-5xl sm:text-6xl"
            fontWeight="font-normal"
            margin="mb-0"
          >
            For the <span className="italic">studio shelf</span>
          </Heading>
        </div>
        <Paragraph
          margin="mb-0"
          className="max-w-sm"
        >
          Packed by hand in plastic-free mailers and sent within three working
          days.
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
