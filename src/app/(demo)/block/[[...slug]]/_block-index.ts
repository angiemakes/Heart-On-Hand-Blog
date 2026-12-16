// Auto-generated — regenerate with: npm run blocks
// Maps demo page slugs to block imports

import type { ComponentType } from 'react'

export const blockImports: Record<string, () => Promise<{ default: ComponentType }>> = {
  'about/collage': () => import('@/app/(default)/about/_blocks/collage'),
  'about/invite': () => import('@/app/(default)/about/_blocks/invite'),
  'about/story': () => import('@/app/(default)/about/_blocks/story'),
  'about/values': () => import('@/app/(default)/about/_blocks/values'),
  'blog': () => import('@/app/(hero)/_blocks/blog'),
  'blog/hero': () => import('@/app/(default)/blog/_blocks/hero'),
  'blog/posts': () => import('@/app/(default)/blog/_blocks/posts'),
  'contact/contact-form': () => import('@/app/(default)/contact/_blocks/contact-form'),
  'contact/contact-info': () => import('@/app/(default)/contact/_blocks/contact-info'),
  'courses': () => import('@/app/(hero)/_blocks/courses'),
  'courses/hero': () => import('@/app/(default)/courses/_blocks/hero'),
  'courses/library': () => import('@/app/(default)/courses/_blocks/library'),
  'courses/member-login': () => import('@/app/(default)/courses/_blocks/member-login'),
  'freebies': () => import('@/app/(hero)/_blocks/freebies'),
  'freebies/downloads': () => import('@/app/(default)/freebies/_blocks/downloads'),
  'freebies/hero': () => import('@/app/(default)/freebies/_blocks/hero'),
  'freebies/quiz': () => import('@/app/(default)/freebies/_blocks/quiz'),
  'freebies/signup': () => import('@/app/(default)/freebies/_blocks/signup'),
  'hello': () => import('@/app/(hero)/_blocks/hello'),
  'hero': () => import('@/app/(hero)/_blocks/hero'),
  'intro': () => import('@/app/(hero)/_blocks/intro'),
  'newsletter': () => import('@/app/(hero)/_blocks/newsletter'),
  'podcast': () => import('@/app/(hero)/_blocks/podcast'),
  'podcast/episodes': () => import('@/app/(default)/podcast/_blocks/episodes'),
  'podcast/guest': () => import('@/app/(default)/podcast/_blocks/guest'),
  'podcast/hero': () => import('@/app/(default)/podcast/_blocks/hero'),
  'quiz': () => import('@/app/(hero)/_blocks/quiz'),
  'style-guide/backgrounds': () => import('@/app/(default)/style-guide/_blocks/backgrounds'),
  'style-guide/collages': () => import('@/app/(default)/style-guide/_blocks/collages'),
  'style-guide/colors/hero': () => import('@/app/(default)/style-guide/colors/_blocks/hero'),
  'style-guide/colors/palettes': () => import('@/app/(default)/style-guide/colors/_blocks/palettes'),
  'style-guide/colors/preview': () => import('@/app/(default)/style-guide/colors/_blocks/preview'),
  'style-guide/colors/tokens': () => import('@/app/(default)/style-guide/colors/_blocks/tokens'),
  'style-guide/elements': () => import('@/app/(default)/style-guide/_blocks/elements'),
  'style-guide/faq': () => import('@/app/(default)/style-guide/_blocks/faq'),
  'style-guide/hero': () => import('@/app/(default)/style-guide/_blocks/hero'),
  'style-guide/pricing': () => import('@/app/(default)/style-guide/_blocks/pricing'),
  'style-guide/typography': () => import('@/app/(default)/style-guide/_blocks/typography'),
  'style-guide/vibecoding': () => import('@/app/(default)/style-guide/_blocks/vibecoding'),
  'testimonials': () => import('@/app/(hero)/_blocks/testimonials'),
}

export const blockSlugs = Object.keys(blockImports)
