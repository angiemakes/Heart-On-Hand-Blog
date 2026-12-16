import type { ReactElement } from 'react'
import clsx from 'clsx'
import Link from 'next/link'
import { Icon } from '@/components/icon'
import loginIcon from '@iconify/icons-lucide/log-in'
import { socialLinks } from './config'
import type { SocialLink } from './types'

/**
 * Social media navigation component
 * Renders social media icons for desktop view
 * @returns {ReactElement} Social media links
 */
export function SocialMediaNav({
  dark = false,
}: { dark?: boolean } = {}): ReactElement {
  return (
    <div className="hidden lg:flex items-center space-x-0 xl:space-x-1">
      {socialLinks
        .filter((item: SocialLink) => !item.href.startsWith('mailto:'))
        .map((item: SocialLink) => (
          <a
            key={item.name}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={clsx(
              'hidden p-2 transition-colors duration-200 min-[1360px]:inline-flex',
              dark
                ? 'text-body hover:text-body/80'
                : 'text-accent hover:text-accent-dark'
            )}
            aria-label={item.name}
          >
            <Icon icon={item.icon} />
          </a>
        ))}
      <Link
        href="/courses#member-login"
        className={clsx(
          'ml-3 inline-flex items-center gap-2 px-3 py-2 text-xs font-bold tracking-[0.15em] uppercase transition-colors duration-200 2xl:px-4',
          dark
            ? 'text-body ring-2 ring-body hover:bg-body hover:text-contrast-dark'
            : 'bg-contrast-dark text-accent3 hover:bg-contrast'
        )}
        aria-label="Member login"
      >
        <Icon
          icon={loginIcon}
          className="h-4 w-4"
        />
        <span className="hidden min-[1760px]:inline">Member login</span>
      </Link>
    </div>
  )
}
