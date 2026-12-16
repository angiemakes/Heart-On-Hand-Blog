import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Button } from '@/components/button'
import { Buttons } from '@/components/buttons'
import { Section } from '@/components/section'
import arrowRightIcon from '@iconify/icons-heroicons/arrow-right-20-solid'

const contents = [
  { label: 'Type', href: '#type' },
  { label: 'Elements', href: '#elements' },
  { label: 'Collages', href: '#collages' },
  { label: 'Backgrounds', href: '#backgrounds' },
  { label: 'Accordions', href: '#accordions' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Made in Gallop', href: '#gallop' },
]

export default function Hero() {
  return (
    <Section
      className="watercolor bg-accent2 py-20 sm:py-28"
      innerAlign="content"
    >
      <Label
        fontFamily="font-heading2"
        letterSpacing="tracking-[0.25em]"
        textTransform="uppercase"
        textAlign="text-center"
        color="text-accent3"
        margin="mb-4"
      >
        The Heart On Hand theme
      </Label>
      <Heading
        as="h1"
        fontFamily="font-heading3"
        fontSize="text-6xl sm:text-8xl lg:text-9xl"
        fontWeight="font-bold"
        lineHeight="leading-[0.9]"
        textAlign="text-center"
        color="text-accent3"
        margin="mb-8"
        className="uppercase"
      >
        Style <span className="text-accent6">guide</span>
      </Heading>
      <Paragraph
        color="text-accent3"
        textAlign="text-center"
        margin="mb-10"
        className="mx-auto max-w-2xl"
      >
        Every font, button, collage, texture and component this site is built
        from, in one place. Open <strong>Colours</strong> in the bottom right
        corner to recolour the whole site and see it change live.
      </Paragraph>
      <Buttons className="mb-12 justify-center">
        <Button
          href="/style-guide/colors"
          variant="brand"
          icon={arrowRightIcon}
          iconPlacement="after"
          className="bg-accent text-accent-contrast hover:bg-accent-dark"
        >
          See the colours
        </Button>
      </Buttons>
      <nav
        aria-label="Style guide sections"
        className="flex flex-wrap justify-center gap-x-6 gap-y-3 border-t border-dashed border-accent3/40 pt-8 text-xs font-bold tracking-[0.15em] uppercase"
      >
        {contents.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="text-accent3 hover:text-accent6"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </Section>
  )
}
