import localFont from 'next/font/local'

export const accentFont = localFont({
  src: [
    { path: '../../_fonts/shadowsintolight/shadowsintolight-regular.woff2', weight: '400', style: 'normal' },
  ],
  display: 'swap',
})
