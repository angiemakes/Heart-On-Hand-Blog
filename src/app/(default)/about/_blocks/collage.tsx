import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Image } from '@/components/image'

export default function Collage() {
  return (
    <section className="relative overflow-hidden bg-accent4-light pt-16 pb-24 sm:pt-20">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <Label
          fontWeight="font-bold"
          letterSpacing="tracking-[0.25em]"
          textTransform="uppercase"
          textAlign="text-center"
          color="text-contrast-dark"
          margin="mb-2"
        >
          Well, hey there,
        </Label>
        <Heading
          as="h1"
          color="text-body"
          fontSize="text-[clamp(3.5rem,13vw,11rem)]"
          fontWeight="font-normal"
          lineHeight="leading-[0.9]"
          textAlign="text-center"
          margin="mb-0"
          className="relative z-20 uppercase"
        >
          Hello, maker
        </Heading>
        <div className="relative grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_1.4fr_1fr] lg:gap-0">
          <Image
            src="https://speedwell-cdn.gallop.software/images/layout-1/pexels-cottonbro-4154192-md.jpg"
            width={700}
            height={1050}
            alt="Handmade products held with care"
            rounded="rounded-none"
            aspect="aspect-[2/3]"
            className="relative z-10 order-2 mx-auto w-3/5 object-cover shadow-xl lg:order-1 lg:mt-48 lg:-mr-10 lg:w-full"
          />
          <Image
            src="https://speedwell-cdn.gallop.software/images/profiles/pexels-moose-photos-170195-1587009-lg.jpg"
            width={1400}
            height={2100}
            alt="The founder of Heart On Hand, smiling and holding a notebook"
            rounded="rounded-none"
            aspect="aspect-[3/4]"
            lazy={false}
            className="relative z-0 order-1 -mt-8 w-full object-cover sm:-mt-16 lg:order-2 lg:-mt-24"
          />
          <div className="relative z-10 order-3 bg-body px-8 py-12 text-center shadow-xl lg:mt-32 lg:-ml-16">
            <Heading
              as="h2"
              color="text-accent"
              fontFamily="font-body"
              fontSize="text-2xl sm:text-3xl"
              fontWeight="font-black"
              lineHeight="leading-tight"
              textAlign="text-center"
              margin="mb-6"
              className="uppercase"
            >
              I&apos;m a maker-turned-mentor, three-time shop owner and the
              voice behind the Heart On Hand Podcast
            </Heading>
            <Paragraph
              textAlign="text-center"
              margin="mb-0"
            >
              Very into: strong coffee, good stationery, and businesses that
              leave room for a life. Fixing wobbly craft-fair tables since 2014.
            </Paragraph>
          </div>
        </div>
      </div>
    </section>
  )
}
