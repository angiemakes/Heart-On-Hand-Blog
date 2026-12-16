import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Button } from '@/components/button'
import { Image } from '@/components/image'

export default function Hello() {
  return (
    <section className="relative bg-body py-20 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="absolute inset-y-0 right-0 left-6 sm:left-1/4 lg:left-[22%]">
          <div className="watercolor h-full w-full bg-accent4" />
        </div>
        <div className="relative grid grid-cols-1 items-center gap-10 py-12 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-24">
          <Image
            src="https://speedwell-cdn.gallop.software/images/profiles/pexels-moose-photos-170195-1587009-md.jpg"
            width={700}
            height={1050}
            alt="The founder of Heart On Hand, smiling"
            rounded="rounded-none"
            aspect="aspect-[4/5]"
            className="relative mx-auto w-4/5 object-cover object-top shadow-xl lg:w-full"
          />
          <div className="relative px-4 sm:px-0 lg:pr-12">
            <Label
              fontWeight="font-bold"
              letterSpacing="tracking-[0.2em]"
              textTransform="uppercase"
              color="text-contrast-dark"
              margin="mb-4"
            >
              Well, hello there,
            </Label>
            <Heading
              as="h2"
              color="text-body"
              fontSize="text-5xl sm:text-7xl"
              fontWeight="font-normal"
              lineHeight="leading-[0.95]"
              margin="mb-8"
              className="uppercase"
            >
              Made by hand, <br />
              led by heart
            </Heading>
            <Paragraph
              color="text-contrast-dark"
              margin="mb-8"
              className="max-w-xl"
            >
              I started selling my work at a folding table with a cash box and
              big hopes. Ten years, three shops and a lot of lessons later, I
              teach other makers the parts nobody told me: how to price, how to
              be seen, and how to grow without giving up the making you love.
            </Paragraph>
            <Button
              href="/about"
              variant="brand"
              className="bg-body text-contrast-dark hover:bg-accent3"
            >
              Read my story
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
