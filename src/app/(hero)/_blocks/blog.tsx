import { Heading } from '@/components/heading'
import { Label } from '@/components/label'
import { Span } from '@/components/span'
import { Button } from '@/components/button'
import { Image } from '@/components/image'
import { Link } from '@/components/link'
import { Section } from '@/components/section'
import { Grid } from '@/components/grid'
import { Columns, Column } from '@/components/columns'
import arrowRightIcon from '@iconify/icons-heroicons/arrow-right-20-solid'

const posts = [
  {
    category: 'Marketing',
    title: 'Instagram Is Not Your Whole Business',
    href: '/post/instagram-is-not-your-whole-business',
  },
  {
    category: 'Money',
    title: 'What I Wish I Knew Before My First Craft Fair',
    href: '/post/what-i-wish-i-knew-before-my-first-craft-fair',
  },
  {
    category: 'Mindset',
    title: 'Rest Is Part of the Plan, Not a Reward',
    href: '/post/rest-is-part-of-the-plan',
  },
  {
    category: 'Selling',
    title: 'Writing Product Descriptions That Feel Like You',
    href: '/post/product-descriptions-that-feel-like-you',
  },
]

const cardColors = [
  'border-accent',
  'border-accent4-dark',
  'border-accent5',
  'border-accent2',
]

export default function Blog() {
  return (
    <Section
      id="blog"
      className="bg-body2 py-16 sm:py-20"
    >
      <Columns
        cols="grid-cols-1 lg:grid-cols-[2fr_3fr]"
        gap="gap-12 lg:gap-16"
        align="items-start"
      >
        <Column className="lg:sticky lg:top-28">
          <Label
            fontFamily="font-heading2"
            letterSpacing="tracking-[0.25em]"
            textTransform="uppercase"
            color="text-accent2-dark"
            margin="mb-4"
          >
            The journal
          </Label>
          <Heading
            as="h2"
            fontFamily="font-heading3"
            fontSize="text-6xl sm:text-7xl"
            fontWeight="font-bold"
            lineHeight="leading-[0.95]"
            color="text-contrast-dark"
            margin="mb-8"
            className="uppercase"
          >
            Notes from the{' '}
            <span className="text-accent2-dark">studio table</span>
          </Heading>
          <div className="drop drop-periwinkle mb-10 hidden lg:block">
            <Image
              src="https://speedwell-cdn.gallop.software/images/layout-1/pexels-pixabay-221185-md.jpg"
              width={700}
              height={467}
              alt="Hands holding a tablet showing a product mood board"
              rounded="rounded-none"
              aspect="aspect-[3/2]"
              className="w-full object-cover"
            />
          </div>
          <Button
            href="/blog"
            variant="brand"
            icon={arrowRightIcon}
            iconPlacement="after"
            className="bg-accent2-dark text-accent2-contrast hover:bg-accent2"
          >
            Read the journal
          </Button>
        </Column>
        <Column>
          <Grid
            cols="grid-cols-1 sm:grid-cols-2"
            gap="gap-6"
          >
            {posts.map((post, i) => (
              <Link
                key={post.title}
                href={post.href}
                className={`group flex min-h-52 flex-col justify-between border-t-8 bg-body-light p-7 transition-transform duration-300 hover:-translate-y-1 ${cardColors[i % cardColors.length]}`}
              >
                <Label
                  fontFamily="font-heading2"
                  fontSize="text-xs"
                  letterSpacing="tracking-[0.2em]"
                  textTransform="uppercase"
                  color="text-contrast-light"
                  margin="mb-4"
                >
                  {post.category}
                </Label>
                <Span
                  fontSize="text-2xl"
                  color="text-contrast-dark"
                  className="block font-heading leading-snug group-hover:underline"
                >
                  {post.title}
                </Span>
              </Link>
            ))}
          </Grid>
        </Column>
      </Columns>
    </Section>
  )
}
