import { Paragraph } from '@/components/paragraph'
import { Span } from '@/components/span'
import { Link } from '@/components/link'
import { Icon } from '@/components/icon'
import arrowRightIcon from '@iconify/icons-heroicons/arrow-right-20-solid'

/** Slim announcement bar shown above the home page's menu */
export function PromoBanner() {
  return (
    <aside className="bg-accent6 px-4 py-3">
      <Paragraph
        fontSize="text-sm"
        textAlign="text-center"
        color="text-contrast-dark"
        margin="mb-0"
        className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1"
      >
        <Span
          fontSize="text-[11px]"
          color="text-accent6"
          className="bg-contrast-dark px-2 py-0.5 font-bold tracking-[0.2em] uppercase"
        >
          New
        </Span>
        <Span color="text-contrast-dark">
          Five free lessons on getting your shop found.
        </Span>
        <Link
          href="/freebies"
          className="inline-flex items-center gap-1 font-bold tracking-[0.12em] text-contrast-dark! uppercase no-underline! hover:text-accent-dark!"
        >
          Send me lesson one
          <Icon
            icon={arrowRightIcon}
            className="h-4 w-4"
          />
        </Link>
      </Paragraph>
    </aside>
  )
}
