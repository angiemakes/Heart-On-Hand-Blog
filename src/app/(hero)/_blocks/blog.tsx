import { Heading } from '@/components/heading'
import { Label } from '@/components/label'
import { Span } from '@/components/span'
import { Button } from '@/components/button'
import { Image } from '@/components/image'
import { Link } from '@/components/link'
import { Section } from '@/components/section'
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

export default function Blog() {
  return (
    <Section
      id="blog"
      className="watercolor bg-accent2 py-24 sm:py-32"
    >
      <Heading
        as="h2"
        fontFamily="font-heading3"
        fontSize="text-5xl sm:text-7xl lg:text-8xl"
        fontWeight="font-normal"
        lineHeight="leading-[0.95]"
        textAlign="text-center"
        color="text-accent6-light"
        margin="mb-16"
        className="uppercase"
      >
        Not your average <br />
        <span className="text-accent4">creative</span>{' '}
        <span className="text-accent3">biz blog</span>
      </Heading>
      <Columns
        cols="grid-cols-1 lg:grid-cols-[2fr_3fr]"
        gap="gap-12 lg:gap-16"
        align="items-center"
      >
        <Column>
          <Image
            src="https://speedwell-cdn.gallop.software/images/layout-1/pexels-pixabay-221185-md.jpg"
            width={700}
            height={467}
            alt="Hands holding a tablet showing a product mood board"
            rounded="rounded-3xl"
            aspect="aspect-[4/5]"
            className="w-full object-cover"
          />
        </Column>
        <Column>
          {posts.map((post) => (
            <Link
              key={post.title}
              href={post.href}
              className="group block border-b border-accent3/25 py-6 first:pt-0"
            >
              <Label
                fontSize="text-[11px]"
                fontWeight="font-bold"
                letterSpacing="tracking-[0.2em]"
                textTransform="uppercase"
                color="text-accent6-light"
                margin="mb-2"
              >
                {post.category}
              </Label>
              <Span
                fontSize="text-2xl sm:text-3xl"
                color="text-accent3"
                className="block font-heading transition-colors group-hover:text-accent4"
              >
                {post.title}
              </Span>
            </Link>
          ))}
        </Column>
      </Columns>
      <div className="mt-14 text-center">
        <Button
          href="/blog"
          variant="brand"
          icon={arrowRightIcon}
          iconPlacement="after"
          className="rounded-full bg-accent4 text-contrast-dark hover:bg-accent4-light"
        >
          Explore the posts
        </Button>
      </div>
    </Section>
  )
}
