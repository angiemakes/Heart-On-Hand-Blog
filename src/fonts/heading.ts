import localFont from 'next/font/local'

export const headingFont = localFont({
  src: [
    {
      path: '../../_fonts/bodonimoda/bodonimoda-regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../_fonts/bodonimoda/bodonimoda-italic.woff2',
      weight: '400',
      style: 'italic',
    },
    {
      path: '../../_fonts/bodonimoda/bodonimoda-medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../_fonts/bodonimoda/bodonimoda-mediumitalic.woff2',
      weight: '500',
      style: 'italic',
    },
    {
      path: '../../_fonts/bodonimoda/bodonimoda-semibold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../../_fonts/bodonimoda/bodonimoda-semibolditalic.woff2',
      weight: '600',
      style: 'italic',
    },
    {
      path: '../../_fonts/bodonimoda/bodonimoda-bold.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../../_fonts/bodonimoda/bodonimoda-bolditalic.woff2',
      weight: '700',
      style: 'italic',
    },
    {
      path: '../../_fonts/bodonimoda/bodonimoda-extrabold.woff2',
      weight: '800',
      style: 'normal',
    },
    {
      path: '../../_fonts/bodonimoda/bodonimoda-extrabolditalic.woff2',
      weight: '800',
      style: 'italic',
    },
    {
      path: '../../_fonts/bodonimoda/bodonimoda-black.woff2',
      weight: '900',
      style: 'normal',
    },
    {
      path: '../../_fonts/bodonimoda/bodonimoda-blackitalic.woff2',
      weight: '900',
      style: 'italic',
    },
  ],
  display: 'swap',
})
