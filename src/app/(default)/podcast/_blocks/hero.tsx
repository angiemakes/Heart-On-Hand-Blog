import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Button } from '@/components/button'
import { Buttons } from '@/components/buttons'
import { Image } from '@/components/image'
import { Columns, Column } from '@/components/columns'
import { Section } from '@/components/section'
import podcastIcon from '@iconify/icons-mdi/podcast'
import spotifyIcon from '@iconify/icons-mdi/spotify'
import youtubeIcon from '@iconify/icons-mdi/youtube'

export default function Hero() {
  return (
    <Section className="watercolor bg-accent4 py-20 sm:py-28">
      <Columns
        cols="grid-cols-1 lg:grid-cols-[3fr_2fr]"
        gap="gap-12 lg:gap-20"
        align="items-center"
      >
        <Column>
          <Label
            fontFamily="font-heading2"
            letterSpacing="tracking-[0.25em]"
            textTransform="uppercase"
            color="text-contrast-dark"
            margin="mb-4"
          >
            New episodes every Tuesday
          </Label>
          <Heading
            as="h1"
            color="text-contrast-dark"
            fontSize="text-5xl sm:text-7xl"
            fontWeight="font-normal"
            lineHeight="leading-[1.05]"
            margin="mb-8"
          >
            The Heart On Hand{' '}
            <span className="scribble-underline scribble-cream italic">
              Podcast
            </span>
          </Heading>
          <Paragraph
            color="text-contrast-dark"
            margin="mb-10"
            className="max-w-xl"
          >
            Honest, practical conversations about building a creative business:
            the marketing that actually works, the money talk nobody else has,
            and interviews with makers who grew something they love without
            losing themselves along the way.
          </Paragraph>
          <Buttons>
            <Button
              href="https://podcasts.apple.com"
              variant="brand"
              icon={podcastIcon}
              className="rounded-full bg-accent2 text-accent3 hover:bg-accent2-light"
            >
              Apple Podcasts
            </Button>
            <Button
              href="https://open.spotify.com"
              variant="brand"
              icon={spotifyIcon}
              className="rounded-full bg-body text-contrast-dark hover:bg-accent3"
            >
              Spotify
            </Button>
            <Button
              href="https://youtube.com/@heartonhand"
              variant="brand"
              icon={youtubeIcon}
              className="rounded-full bg-body text-contrast-dark hover:bg-accent3"
            >
              YouTube
            </Button>
          </Buttons>
        </Column>
        <Column>
          <Image
            src="https://speedwell-cdn.gallop.software/images/profiles/pexels-ekaterina-bolovtsova-5393594-md.jpg"
            width={700}
            height={1050}
            alt="Podcast host portrait"
            rounded="rounded-t-full"
            aspect="aspect-[3/4]"
            lazy={false}
            className="mx-auto w-4/5 object-cover object-top shadow-xl"
          />
        </Column>
      </Columns>
    </Section>
  )
}
