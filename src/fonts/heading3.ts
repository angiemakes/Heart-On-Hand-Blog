import localFont from 'next/font/local'

export const heading3Font = localFont({
  src: [
    {
      path: '../../_fonts/oswald/oswald-variablefont_wght.woff2',
      weight: '100 900',
      style: 'normal',
    },
    {
      path: '../../_fonts/oswald/oswald-extralight.woff2',
      weight: '200',
      style: 'normal',
    },
    {
      path: '../../_fonts/oswald/oswald-light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../../_fonts/oswald/oswald-regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../_fonts/oswald/oswald-medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../_fonts/oswald/oswald-semibold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../_fonts/oswald/oswald-bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  display: 'swap',
})
