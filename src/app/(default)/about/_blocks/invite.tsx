import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Button } from '@/components/button'
import { Buttons } from '@/components/buttons'
import { Image } from '@/components/image'

export default function Invite() {
  return (
    <section className="relative bg-body py-20 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="absolute inset-y-0 right-0 left-6 sm:left-1/4 lg:left-[22%]">
          <div className="watercolor h-full w-full bg-accent-light" />
        </div>
        <div className="relative grid grid-cols-1 items-center gap-10 py-12 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-24">
          <Image
            src="https://speedwell-cdn.gallop.software/images/layout-1/pexels-diva-plavalaguna-6937932-md.jpg"
            width={700}
            height={467}
            alt="Mapping out a creative business plan on a whiteboard"
            rounded="rounded-none"
            aspect="aspect-[4/5]"
            className="relative mx-auto w-4/5 object-cover shadow-xl lg:w-full"
          />
          <div className="relative px-4 sm:px-0 lg:pr-12">
            <Label
              fontWeight="font-bold"
              letterSpacing="tracking-[0.2em]"
              textTransform="uppercase"
              color="text-contrast-dark"
              margin="mb-4"
            >
              Ready when you are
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
              Let&apos;s grow <br />
              together
            </Heading>
            <Paragraph
              color="text-contrast-dark"
              margin="mb-8"
              className="max-w-xl"
            >
              Start with a free download, listen to an episode on your next
              studio day, or join a course when you&apos;re ready for the full
              plan. Wherever you start, you won&apos;t be doing it alone.
            </Paragraph>
            <Buttons>
              <Button
                href="/courses"
                variant="brand"
                className="bg-body text-contrast-dark hover:bg-accent3"
              >
                Explore courses
              </Button>
              <Button
                href="/freebies"
                variant="brand"
                className="bg-accent2 text-accent3 hover:bg-accent2-light"
              >
                Grab a freebie
              </Button>
            </Buttons>
          </div>
        </div>
      </div>
    </section>
  )
}
