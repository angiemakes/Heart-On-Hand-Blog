import { Label } from '@/components/label'
import { Paragraph } from '@/components/paragraph'
import { Image } from '@/components/image'

export default function Story() {
  return (
    <section className="relative bg-body2 py-20 sm:py-28">
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-6 lg:grid-cols-[1fr_2fr_0.8fr] lg:gap-0 lg:px-8">
        <Image
          src="https://speedwell-cdn.gallop.software/images/layout-1/pexels-blanca-isela-2156722885-35240180-md.jpg"
          width={700}
          height={467}
          alt="A matcha latte on a yellow coaster in the studio"
          rounded="rounded-none"
          aspect="aspect-[4/5]"
          className="relative z-10 w-2/3 object-cover lg:w-full"
        />
        <div className="relative bg-body px-8 py-12 sm:px-14 sm:py-16 lg:-ml-10 lg:mt-20">
          <Label
            fontWeight="font-bold"
            letterSpacing="tracking-[0.2em]"
            textTransform="uppercase"
            color="text-contrast-dark"
            margin="mb-6"
          >
            In retrospect
          </Label>
          <Paragraph
            fontFamily="font-heading"
            fontSize="text-2xl sm:text-3xl"
            lineHeight="leading-relaxed"
            color="text-contrast"
            margin="mb-8"
          >
            I probably{' '}
            <span className="scribble-underline scribble-rose">
              should have known
            </span>{' '}
            that the kid who sold friendship bracelets from a shoebox at recess
            would end up running a{' '}
            <span className="scribble-circle scribble-olive">
              handmade business
            </span>{' '}
            someday…
          </Paragraph>
          <Paragraph margin="mb-4">
            What I didn&apos;t know was how lonely and confusing it would be. I
            spent years guessing at prices, posting into the void and saying yes
            to every market, until I burned out and nearly closed my shop.
          </Paragraph>
          <Paragraph margin="mb-0">
            Heart On Hand is everything I learned climbing back out: simple,
            honest ways to get seen and sell your work, built for people who
            would rather be making.
          </Paragraph>
        </div>
        <Image
          src="https://speedwell-cdn.gallop.software/images/layout-1/pexels-mareklevak-2265482-md.jpg"
          width={700}
          height={467}
          alt="Planning a new online shop on a tablet"
          rounded="rounded-none"
          aspect="aspect-[3/4]"
          className="relative z-10 ml-auto w-1/2 object-cover lg:mt-72 lg:-ml-6 lg:w-full"
        />
      </div>
    </section>
  )
}
