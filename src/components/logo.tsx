import { Image } from '@/components/image'

// The Heart On Hand logo files and their size (served from public/images)
const LOGO = {
  src: '/images/logo.png',
  darkSrc: '/images/logo-white.png',
  width: 1000,
  height: 461,
}

interface LogoProps {
  className?: string
  /** Rendered width; the height follows the logo's shape */
  width?: number
  /** Rendered height; the width follows the logo's shape */
  height?: number
  dark?: boolean
}

export function Logo({
  className = '',
  width,
  height,
  dark = false,
}: LogoProps) {
  const ratio = LOGO.width / LOGO.height
  const w = width ?? (height ? Math.round(height * ratio) : LOGO.width)
  const h = height ?? Math.round(w / ratio)

  return (
    <Image
      rounded="rounded-none"
      src={dark ? LOGO.darkSrc : LOGO.src}
      width={w}
      height={h}
      alt="Heart On Hand"
      className={className}
    />
  )
}
