import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Label } from '@/components/label'
import { Span } from '@/components/span'
import { Button } from '@/components/button'
import { Section } from '@/components/section'
import { Grid } from '@/components/grid'
import arrowRightIcon from '@iconify/icons-heroicons/arrow-right-20-solid'
import { Icon } from '@/components/icon'
import downloadIcon from '@iconify/icons-lucide/download'
import loginIcon from '@iconify/icons-lucide/log-in'

const ribbons = [
  { label: 'Workbook', className: 'bg-accent6' },
  { label: 'Checklist', className: 'bg-accent4' },
  { label: 'Template', className: 'bg-accent2-light' },
  { label: 'Guide', className: 'bg-accent5-light' },
  { label: 'New', className: 'bg-accent-light' },
]

function Tile({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="border border-contrast/15 bg-body-light p-8">
      <Label
        fontFamily="font-heading2"
        fontSize="text-xs"
        letterSpacing="tracking-[0.2em]"
        textTransform="uppercase"
        color="text-contrast-light"
        margin="mb-6"
      >
        {title}
      </Label>
      {children}
    </div>
  )
}

export default function Elements() {
  return (
    <Section
      id="elements"
      className="bg-body2 py-24 sm:py-28"
    >
      <Label
        fontFamily="font-heading2"
        letterSpacing="tracking-[0.25em]"
        textTransform="uppercase"
        color="text-accent-dark"
        margin="mb-4"
      >
        02 · Elements
      </Label>
      <Heading
        as="h2"
        fontSize="text-5xl sm:text-6xl"
        fontWeight="font-normal"
        margin="mb-12"
      >
        Buttons, tags <span className="italic">&amp; little touches</span>
      </Heading>
      <Grid
        cols="grid-cols-1 lg:grid-cols-2"
        gap="gap-8"
      >
        <Tile title="Buttons">
          <div className="flex flex-wrap items-center gap-4">
            <Button
              href="#elements"
              variant="brand"
              icon={arrowRightIcon}
              iconPlacement="after"
              className="bg-accent text-accent-contrast hover:bg-accent-dark"
            >
              Start here
            </Button>
            <Button
              href="#elements"
              variant="brand"
              icon={loginIcon}
              iconPlacement="after"
              className="bg-contrast-dark text-accent3 hover:bg-contrast"
            >
              Member login
            </Button>
            <Button
              href="#elements"
              variant="brand"
              className="text-contrast-dark ring-2 ring-contrast-dark hover:bg-contrast-dark hover:text-accent3"
            >
              Outline
            </Button>
            <Button
              href="#elements"
              variant="brand"
              size="small"
              className="bg-accent6 text-contrast-dark hover:bg-accent6-light"
            >
              Small
            </Button>
            <a
              href="#elements"
              className="inline-flex items-center gap-2 text-sm font-bold tracking-[0.15em] text-contrast-dark uppercase underline decoration-accent decoration-2 underline-offset-8 hover:text-accent-dark"
            >
              Text link →
            </a>
          </div>
        </Tile>
        <Tile title="Ribbon tags">
          <div className="flex flex-wrap gap-3">
            {ribbons.map((ribbon) => (
              <Span
                key={ribbon.label}
                fontSize="text-xs"
                color="text-contrast-dark"
                className={`tag-ribbon font-bold tracking-[0.15em] uppercase ${ribbon.className}`}
              >
                {ribbon.label}
              </Span>
            ))}
          </div>
        </Tile>
        <Tile title="Stamp, highlight & scribbles">
          <div className="flex flex-wrap items-center gap-10">
            <div className="flex h-32 w-32 -rotate-12 flex-col items-center justify-center rounded-full bg-accent6 text-center">
              <Span
                fontSize="text-[10px]"
                color="text-contrast-dark"
                className="font-bold tracking-[0.2em] uppercase"
              >
                Made by hand
              </Span>
              <Span
                fontSize="text-xl"
                color="text-contrast-dark"
                className="font-heading italic"
              >
                since 2014
              </Span>
            </div>
            <div className="space-y-4">
              <Paragraph
                fontSize="text-2xl"
                margin="mb-0"
                className="font-heading"
              >
                Real work{' '}
                <span className="bg-accent6 box-decoration-clone px-1.5 italic">
                  that pays
                </span>
              </Paragraph>
              <Paragraph
                fontSize="text-2xl"
                margin="mb-0"
                className="font-heading"
              >
                <span className="scribble-underline">underlined</span> and{' '}
                <span className="scribble-circle">circled</span>
              </Paragraph>
            </div>
          </div>
        </Tile>
        <Tile title="Cards: drop shadows & stitching">
          <div className="flex flex-wrap gap-8">
            <div className="drop drop-pink flex h-28 w-28 items-center justify-center bg-accent6-light">
              <Span
                fontSize="text-xs"
                className="font-bold uppercase"
              >
                .drop
              </Span>
            </div>
            <div className="drop-sm drop-green flex h-28 w-28 items-center justify-center bg-accent4-light">
              <Span
                fontSize="text-xs"
                className="font-bold uppercase"
              >
                .drop-sm
              </Span>
            </div>
            <div className="stitch stitch-cream flex h-28 w-28 items-center justify-center bg-accent2">
              <Span
                fontSize="text-xs"
                color="text-accent3"
                className="font-bold uppercase"
              >
                .stitch
              </Span>
            </div>
          </div>
        </Tile>
        <Tile title="Download link">
          <a
            href="#elements"
            className="inline-flex items-center gap-3 text-sm font-bold tracking-[0.15em] text-contrast-dark uppercase hover:text-accent-dark"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-contrast">
              <DownloadGlyph />
            </span>
            Download
          </a>
        </Tile>
        <Tile title="Pull quote">
          <Paragraph
            fontSize="text-2xl sm:text-3xl"
            lineHeight="leading-snug"
            margin="mb-3"
            className="border-l-4 border-accent pl-6 font-heading italic"
          >
            “The first sale is never about the money. It is the proof that
            someone wants what you make.”
          </Paragraph>
          <Span
            fontSize="text-xs"
            color="text-contrast-light"
            className="pl-7 font-heading2 tracking-[0.2em] uppercase"
          >
            From the journal
          </Span>
        </Tile>
      </Grid>
    </Section>
  )
}

function DownloadGlyph() {
  return (
    <Icon
      icon={downloadIcon}
      className="h-5 w-5"
    />
  )
}
