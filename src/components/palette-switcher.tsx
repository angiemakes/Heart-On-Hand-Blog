'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { clsx } from 'clsx'
import { Icon } from '@/components/icon'
import paletteIcon from '@iconify/icons-lucide/palette'
import closeIcon from '@iconify/icons-lucide/x'
import checkIcon from '@iconify/icons-lucide/check'
import {
  palettes,
  accentKeys,
  applyPalette,
  savedPaletteId,
  DEFAULT_PALETTE,
} from '@/utils/palettes'

/** Floating colour palette picker, bottom right of every page */
export function PaletteSwitcher() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState(DEFAULT_PALETTE)

  useEffect(() => {
    const saved = savedPaletteId()
    if (saved !== DEFAULT_PALETTE) applyPalette(saved)
    setCurrent(saved)
  }, [])

  function choose(id: string) {
    applyPalette(id)
    setCurrent(id)
  }

  return (
    <div className="fixed right-4 bottom-4 z-[60] flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open && (
        <div
          id="palette-panel"
          className="drop drop-ink w-72 border border-contrast-dark bg-body-light p-5"
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="font-heading2 text-xs tracking-[0.2em] text-contrast-dark uppercase">
              Try a palette
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="cursor-pointer p-1 text-contrast-dark hover:text-accent-dark"
              aria-label="Close the palette picker"
            >
              <Icon
                icon={closeIcon}
                className="h-5 w-5"
              />
            </button>
          </div>
          <ul className="space-y-2">
            {palettes.map((palette) => (
              <li key={palette.id}>
                <button
                  type="button"
                  onClick={() => choose(palette.id)}
                  aria-pressed={current === palette.id}
                  className={clsx(
                    'flex w-full cursor-pointer items-center gap-3 border p-2.5 text-left transition-colors',
                    current === palette.id
                      ? 'border-contrast-dark bg-body'
                      : 'border-contrast/15 hover:border-contrast/40'
                  )}
                >
                  <span className="flex shrink-0">
                    {accentKeys.map((key) => (
                      <span
                        key={key}
                        className="h-7 w-4 first:w-5"
                        style={{ backgroundColor: palette.colors[key] }}
                      />
                    ))}
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-bold text-contrast-dark">
                      {palette.name}
                    </span>
                    <span className="block text-xs leading-snug text-contrast-light">
                      {palette.description}
                    </span>
                  </span>
                  {current === palette.id && (
                    <Icon
                      icon={checkIcon}
                      className="h-5 w-5 shrink-0 text-contrast-dark"
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2 border-t border-dashed border-contrast/30 pt-4 text-xs font-bold tracking-[0.15em] uppercase">
            <Link
              href="/style-guide/colors"
              className="text-contrast-dark hover:text-accent-dark"
            >
              See every colour →
            </Link>
            <Link
              href="/style-guide"
              className="text-contrast-dark hover:text-accent-dark"
            >
              Open the style guide →
            </Link>
            <a
              href="https://gallop.software/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-contrast-dark hover:text-accent-dark sm:hidden"
            >
              Purchase theme →
            </a>
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="palette-panel"
        className="drop-sm drop-ink inline-flex cursor-pointer items-center gap-2 border border-contrast-dark bg-body-light px-4 py-3 text-xs font-bold tracking-[0.15em] text-contrast-dark uppercase transition-transform hover:-translate-y-0.5"
      >
        <span className="flex">
          {accentKeys.map((key) => (
            <span
              key={key}
              className="h-4 w-2"
              style={{ backgroundColor: `var(--color-${key})` }}
            />
          ))}
        </span>
        <Icon
          icon={paletteIcon}
          className="h-4 w-4"
        />
        Colours
      </button>
    </div>
  )
}
