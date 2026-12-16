/**
 * Colour palettes for the live palette switcher and the style guide.
 *
 * Each palette sets the five brand accents; their light, dark and contrast
 * shades are worked out here. The first palette is the one in
 * src/styles/tailwind.css, so choosing it simply clears any override.
 */

export type AccentKey = 'accent' | 'accent2' | 'accent4' | 'accent5' | 'accent6'

export interface Palette {
  id: string
  name: string
  description: string
  colors: Record<AccentKey, string>
}

export const PALETTE_KEY = 'hoh-palette'
export const PALETTE_EVENT = 'hoh-palette-change'
export const DEFAULT_PALETTE = 'sorbet'

export const accentKeys: AccentKey[] = [
  'accent',
  'accent2',
  'accent4',
  'accent5',
  'accent6',
]

export const palettes: Palette[] = [
  {
    id: 'sorbet',
    name: 'Sorbet',
    description: 'Orange, periwinkle, pink, green and lemon',
    colors: {
      accent: '#fd8326',
      accent2: '#8c93c7',
      accent4: '#ff8bb4',
      accent5: '#53a373',
      accent6: '#ffd65c',
    },
  },
  {
    id: 'terracotta',
    name: 'Terracotta',
    description: 'Rust, navy, rose, sage and olive',
    colors: {
      accent: '#c65d3b',
      accent2: '#204173',
      accent4: '#d99686',
      accent5: '#89bda1',
      accent6: '#c9c86a',
    },
  },
  {
    id: 'berry',
    name: 'Berry Jam',
    description: 'Raspberry, plum, blush, teal and honey',
    colors: {
      accent: '#d6336c',
      accent2: '#6a4c93',
      accent4: '#f4a6c0',
      accent5: '#2a9d8f',
      accent6: '#f2c14e',
    },
  },
  {
    id: 'seaside',
    name: 'Seaside',
    description: 'Coral, deep sea, peach, seafoam and sand',
    colors: {
      accent: '#e76f51',
      accent2: '#2a6f97',
      accent4: '#f6bd9a',
      accent5: '#6bb39b',
      accent6: '#e9c46a',
    },
  },
  {
    id: 'meadow',
    name: 'Meadow',
    description: 'Tomato, forest, petal, leaf and buttercup',
    colors: {
      accent: '#e4572e',
      accent2: '#3a6b47',
      accent4: '#f2a7a1',
      accent5: '#7fb069',
      accent6: '#f4d35e',
    },
  },
]

function toRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace('#', ''), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function toHex([r, g, b]: [number, number, number]): string {
  return (
    '#' +
    [r, g, b]
      .map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16))
      .map((v) => v.padStart(2, '0'))
      .join('')
  )
}

/** Blend a colour toward white (amount > 0) or black (amount < 0) */
function shade(hex: string, amount: number): string {
  const rgb = toRgb(hex)
  const target = amount > 0 ? 255 : 0
  const a = Math.abs(amount)
  return toHex(rgb.map((v) => v + (target - v) * a) as [number, number, number])
}

/** Text colour that reads on top of a colour: ink on light, white on dark */
function readableOn(hex: string): string {
  const [r, g, b] = toRgb(hex).map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  }) as [number, number, number]
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return luminance > 0.36 ? '#2b2840' : '#ffffff'
}

/** CSS custom properties a palette sets on the page */
export function paletteVars(palette: Palette): Record<string, string> {
  const vars: Record<string, string> = {}
  for (const key of accentKeys) {
    const base = palette.colors[key]
    vars[`--color-${key}`] = base
    vars[`--color-${key}-light`] = shade(base, 0.25)
    vars[`--color-${key}-dark`] = shade(base, -0.22)
    vars[`--color-${key}-contrast`] = readableOn(base)
  }
  return vars
}

/** Every custom property a palette can set, for clearing them */
export const paletteVarNames: string[] = accentKeys.flatMap((key) => [
  `--color-${key}`,
  `--color-${key}-light`,
  `--color-${key}-dark`,
  `--color-${key}-contrast`,
])

/** Apply a palette to the page, remember it, and tell listeners */
export function applyPalette(id: string): void {
  const root = document.documentElement
  for (const name of paletteVarNames) root.style.removeProperty(name)
  const palette = palettes.find((p) => p.id === id)
  if (palette && palette.id !== DEFAULT_PALETTE) {
    for (const [name, value] of Object.entries(paletteVars(palette))) {
      root.style.setProperty(name, value)
    }
  }
  try {
    localStorage.setItem(PALETTE_KEY, palette ? palette.id : DEFAULT_PALETTE)
  } catch {
    // Storage can be unavailable (private mode); the palette still applies
  }
  window.dispatchEvent(new CustomEvent(PALETTE_EVENT, { detail: id }))
}

/** The palette chosen on an earlier visit */
export function savedPaletteId(): string {
  try {
    const fromLink = new URLSearchParams(window.location.search).get('palette')
    if (fromLink && palettes.some((p) => p.id === fromLink)) return fromLink
    return localStorage.getItem(PALETTE_KEY) || DEFAULT_PALETTE
  } catch {
    return DEFAULT_PALETTE
  }
}
