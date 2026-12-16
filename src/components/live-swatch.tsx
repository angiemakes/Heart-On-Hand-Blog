'use client'

import { useEffect, useState } from 'react'
import { PALETTE_EVENT } from '@/utils/palettes'

interface LiveSwatchProps {
  /** Colour token name, e.g. "accent2-light" */
  token: string
  /** What the colour is used for */
  usage?: string
}

/** A colour swatch that shows the token's current value, live */
export function LiveSwatch({ token, usage }: LiveSwatchProps) {
  const [value, setValue] = useState('')

  useEffect(() => {
    function read() {
      const v = getComputedStyle(document.documentElement)
        .getPropertyValue(`--color-${token}`)
        .trim()
      setValue(v)
    }
    read()
    window.addEventListener(PALETTE_EVENT, read)
    return () => window.removeEventListener(PALETTE_EVENT, read)
  }, [token])

  return (
    <div className="border border-contrast/15 bg-body-light p-2">
      <div
        className="aspect-[4/3] w-full border border-contrast/10 transition-colors duration-500"
        style={{ backgroundColor: `var(--color-${token})` }}
      />
      <div className="px-1 pt-3 pb-1">
        <div className="text-sm font-bold text-contrast-dark">{token}</div>
        <div className="font-heading2 text-xs tracking-[0.1em] text-contrast-light uppercase">
          {value || '—'}
        </div>
        {usage && (
          <div className="mt-1 text-xs leading-snug text-contrast-light">
            {usage}
          </div>
        )}
      </div>
    </div>
  )
}
