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

const drops = ['drop-orange', 'drop-pink', 'drop-green']

export default function Library() {
  return (
    <section className="bg-body py-20 sm:py-28">
      <div className="mx-auto max-w-7xl space-y-24 px-6 lg:space-y-32 lg:px-8">
        {courses.map((course, i) => (
          <div
            key={course.title}
            className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20"
          >
            <div className={clsx(i % 2 === 1 && 'lg:order-2')}>
              <div className="mb-6 flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-contrast-dark text-accent3">
                  <Icon
                    icon={course.icon}
                    className="h-6 w-6"
                  />
                </span>
                <Label
                  fontFamily="font-heading2"
                  letterSpacing="tracking-[0.25em]"
                  textTransform="uppercase"
                  color="text-contrast-light"
                  margin="mb-0"
                >
                  Course {String(i + 1).padStart(2, '0')}
                </Label>
              </div>
              <Heading
                as="h2"
                fontSize="text-4xl sm:text-5xl"
                fontWeight="font-normal"
                margin="mb-3"
              >
                {course.title}
              </Heading>
              <Paragraph
                fontSize="text-xl"
                color="text-accent-dark"
                margin="mb-6"
                className="font-heading italic"
              >
                {course.tagline}
              </Paragraph>
              <Paragraph
                margin="mb-8"
                className="max-w-lg"
              >
                {course.text}
              </Paragraph>
              <div className="flex flex-wrap items-center gap-6">
                <Button
                  href="/contact"
                  variant="brand"
                  className={course.buttonClass}
                >
                  {course.button}
                </Button>
                <Paragraph
                  fontFamily="font-heading"
                  fontSize="text-3xl"
                  color="text-contrast-dark"
                  margin="mb-0"
                >
                  {course.price}
                </Paragraph>
              </div>
            </div>
            <div
              className={clsx(
                'drop',
                drops[i % drops.length],
                i % 2 === 1 && 'lg:order-1'
              )}
            >
              <Image
                {...course.image}
                alt={course.image.alt}
                rounded="rounded-none"
                aspect="aspect-[4/3]"
                className="w-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
