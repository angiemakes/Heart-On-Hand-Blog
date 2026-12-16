import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Span } from '@/components/span'
import { Section } from '@/components/section'
import { Swiper } from '@/components/swiper'
import { Image } from '@/components/image'

const testimonials = [
  {
    quote:
      'I raised my prices after the pricing worksheet and sold out my spring collection anyway. I finally pay myself for the hours at the wheel.',
    name: 'Maya R.',
    role: 'Potter, Shop Launch Lab student',
    image: '/images/portraits/potter-face.jpg',
    alt: 'Maya, a potter, at her wheel',
  },
  {
    quote:
      'The Visibility Studio gave me a posting rhythm I can actually keep. My shop gets found now, and I spend less time on my phone, not more.',
    name: 'Priya S.',
    role: 'Watercolour artist',
    image: '/images/portraits/painter-face.jpg',
    alt: 'Priya, a painter, in her studio',
  },
  {
    quote:
      'My email list was twelve people, mostly family. A year after The Email Garden it is eight hundred, and launch days feel calm instead of scary.',
    name: 'Hannah L.',
    role: 'Knitwear designer',
    image: '/images/portraits/knitwear-designer-face.jpg',
    alt: 'Hannah, a knitwear designer, with her yarn',
  },
  {
    quote:
      'The podcast is my studio-day company. Every episode has one thing I can try that afternoon, and I usually do.',
    name: 'Mei L.',
    role: 'Jewellery maker, podcast listener',
    image: '/images/portraits/jewellery-maker-face.jpg',
    alt: 'Mei, a jewellery maker, at her bench',
  },
]

export default function Testimonials() {
  return (
    <Section
      id="kind-words"
      className="watercolor bg-accent4 py-16 sm:py-20"
      innerAlign="content"
    >
      <Label
        fontFamily="font-heading2"
        letterSpacing="tracking-[0.25em]"
        textTransform="uppercase"
        textAlign="text-center"
        color="text-contrast-dark"
        margin="mb-4"
      >
        From the makers
      </Label>
      <Heading
        as="h2"
        fontSize="text-5xl sm:text-6xl"
        fontWeight="font-normal"
        textAlign="text-center"
        color="text-contrast-dark"
        margin="mb-12"
      >
        Kind <span className="italic">words</span>
      </Heading>
      <div className="stitch stitch-ink drop drop-ink mx-auto max-w-3xl bg-body-light px-6 pt-14 sm:px-14">
        <Swiper>
          {testimonials.map((item) => (
            <figure
              key={item.name}
              className="text-center"
            >
              <Span
                fontSize="text-8xl"
                color="text-accent4-dark"
                className="mb-2 block h-16 font-heading leading-none"
              >
                &ldquo;
              </Span>
              <blockquote>
                <Paragraph
                  fontFamily="font-heading"
                  fontSize="text-2xl sm:text-3xl"
                  lineHeight="leading-snug"
                  textAlign="text-center"
                  color="text-contrast-dark"
                  margin="mb-8"
                >
                  {item.quote}
                </Paragraph>
              </blockquote>
              <figcaption className="flex items-center justify-center gap-4">
                <Image
                  src={item.image}
                  width={400}
                  height={400}
                  alt={item.alt}
                  rounded="rounded-full"
                  className="h-16 w-16"
                />
                <span className="text-left">
                  <Span
                    color="text-contrast-dark"
                    className="block font-bold"
                  >
                    {item.name}
                  </Span>
                  <Span
                    fontSize="text-xs"
                    color="text-contrast-light"
                    className="block font-heading2 tracking-[0.15em] uppercase"
                  >
                    {item.role}
                  </Span>
                </span>
              </figcaption>
            </figure>
          ))}
        </Swiper>
      </div>
    </Section>
  )
}
