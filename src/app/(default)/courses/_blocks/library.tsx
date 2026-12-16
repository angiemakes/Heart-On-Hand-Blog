import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Button } from '@/components/button'
import { Image } from '@/components/image'
import { Icon } from '@/components/icon'
import { clsx } from 'clsx'
import megaphoneIcon from '@iconify/icons-lucide/megaphone'
import storeIcon from '@iconify/icons-lucide/store'
import sproutIcon from '@iconify/icons-lucide/sprout'

const courses = [
  {
    icon: megaphoneIcon,
    title: 'The Visibility Studio',
    tagline: 'Get seen by the right people',
    text: 'A six-week plan to show up online in a way that feels like you. Find your message, build a simple content rhythm and turn followers into buyers, without dancing on camera (unless you want to).',
    price: '$297',
    button: 'Let’s get you seen',
    buttonClass: 'bg-accent text-accent-contrast hover:bg-accent-light',
    image: {
      src: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-diva-plavalaguna-6937932-lg.jpg',
      width: 1400,
      height: 933,
      alt: 'Planning a website on a whiteboard',
    },
  },
  {
    icon: storeIcon,
    title: 'Shop Launch Lab',
    tagline: 'Open a shop that sells',
    text: 'Everything you need to open (or reopen) your online shop: pricing that pays you, photos that stop the scroll, listings that convert and a launch week plan that brings in your first wave of orders.',
    price: '$197',
    button: 'Open my shop',
    buttonClass: 'bg-accent2 text-accent3 hover:bg-accent2-light',
    image: {
      src: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-rachel-claire-5490970-lg.jpg',
      width: 1400,
      height: 933,
      alt: 'A bright boutique full of colourful clothes',
    },
  },
  {
    icon: sproutIcon,
    title: 'The Email Garden',
    tagline: 'Grow a list that buys again',
    text: 'Build a small, loyal email list that opens, clicks and buys from you again and again. Includes a year of seasonal email prompts and the welcome sequence that does the selling for you.',
    price: '$147',
    button: 'Plant my list',
    buttonClass: 'bg-accent6 text-contrast-dark hover:bg-accent6-light',
    image: {
      src: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-mareklevak-2265482-lg.jpg',
      width: 1400,
      height: 933,
      alt: 'Writing a newsletter on a tablet',
    },
  },
]

export default function Library() {
  return (
    <section className="bg-body2 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl space-y-20 px-6 lg:space-y-28 lg:px-8">
        {courses.map((course, i) => (
          <div
            key={course.title}
            className="grid grid-cols-1 items-center lg:grid-cols-2"
          >
            <div
              className={clsx(
                'relative z-10 bg-body px-8 py-14 text-center shadow-sm sm:px-14',
                i % 2 === 1 && 'lg:order-2'
              )}
            >
              <Icon
                icon={course.icon}
                className="mx-auto mb-6 h-12 w-12 text-contrast"
              />
              <Heading
                as="h2"
                fontSize="text-4xl sm:text-5xl"
                fontWeight="font-normal"
                textAlign="text-center"
                margin="mb-3"
              >
                {course.title}
              </Heading>
              <Label
                fontFamily="font-heading2"
                letterSpacing="tracking-[0.25em]"
                textTransform="uppercase"
                textAlign="text-center"
                color="text-accent2"
                margin="mb-6"
              >
                {course.tagline}
              </Label>
              <Paragraph
                textAlign="text-center"
                margin="mb-6"
                className="mx-auto max-w-md"
              >
                {course.text}
              </Paragraph>
              <Paragraph
                fontFamily="font-heading"
                fontSize="text-3xl"
                textAlign="text-center"
                color="text-accent"
                margin="mb-8"
              >
                {course.price}
              </Paragraph>
              <Button
                href="/contact"
                variant="brand"
                className={course.buttonClass}
              >
                {course.button}
              </Button>
            </div>
            <Image
              {...course.image}
              alt={course.image.alt}
              rounded="rounded-none"
              aspect="aspect-[4/3]"
              className={clsx(
                'w-full object-cover lg:my-12',
                i % 2 === 1 ? 'lg:order-1' : ''
              )}
            />
          </div>
        ))}
      </div>
    </section>
  )
}
