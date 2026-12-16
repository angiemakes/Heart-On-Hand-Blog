import { Icon } from '@/components/icon'
import bagIcon from '@iconify/icons-lucide/shopping-bag'

/** "Purchase theme" button pinned to the top left corner of the page */
export function PurchaseThemeButton() {
  return (
    <a
      href="https://gallop.software/"
      target="_blank"
      rel="noopener noreferrer"
      className="drop-sm drop-ink absolute top-2 left-2 z-[60] hidden items-center gap-2 border border-contrast-dark bg-accent6 px-3 py-1.5 text-[11px] font-bold tracking-[0.15em] text-contrast-dark uppercase transition-transform hover:-translate-y-0.5 sm:inline-flex"
    >
      <Icon
        icon={bagIcon}
        className="h-3.5 w-3.5"
      />
      Purchase theme
    </a>
  )
}
