'use client'

import { useEffect, useState } from 'react'
import { clsx } from 'clsx'
import { Icon } from '@/components/icon'
import checkIcon from '@iconify/icons-lucide/check'
import {
  palettes,
  accentKeys,
  applyPalette,
  savedPaletteId,
  DEFAULT_PALETTE,
  PALETTE_EVENT,
} from '@/utils/palettes'

/** The ready-made palettes as cards; choosing one recolours the whole site */
export function PaletteCards() {
  const [current, setCurrent] = useState(DEFAULT_PALETTE)

  useEffect(() => {
    setCurrent(savedPaletteId())
    function sync(event: Event) {
      setCurrent(String((event as CustomEvent).detail))
    }
    window.addEventListener(PALETTE_EVENT, sync)
    return () => window.removeEventListener(PALETTE_EVENT, sync)
  }, [])

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
      {palettes.map((palette) => {
        const active = current === palette.id
        return (
          <button
            key={palette.id}
            type="button"
            onClick={() => applyPalette(palette.id)}
            aria-pressed={active}
            className={clsx(
              'group flex cursor-pointer flex-col border bg-body-light p-3 text-left transition-transform hover:-translate-y-1',
              active
                ? 'drop-sm drop-ink border-contrast-dark'
                : 'border-contrast/15'
            )}
          >
            <span className="flex h-24 w-full">
              {accentKeys.map((key) => (
                <span
                  key={key}
                  className="flex-1"
                  style={{ backgroundColor: palette.colors[key] }}
                />
              ))}
            </span>
            <span className="flex items-center justify-between gap-2 px-1 pt-4">
              <span className="text-base font-bold text-contrast-dark">
                {palette.name}
              </span>
              {active && (
                <Icon
                  icon={checkIcon}
                  className="h-5 w-5 text-contrast-dark"
                />
              )}
            </span>
            <span className="px-1 pt-1 pb-1 text-sm leading-snug text-contrast-light">
              {palette.description}
            </span>
          </button>
        )
      })}
    </div>
  )
}
