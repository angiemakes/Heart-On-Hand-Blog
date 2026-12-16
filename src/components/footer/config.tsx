import heartIcon from '@iconify/icons-heroicons/heart-solid'
import { Icon } from '@/components/icon'
import instagramIcon from '@iconify/icons-mdi/instagram'
import pinterestIcon from '@iconify/icons-mdi/pinterest'
import youtubeIcon from '@iconify/icons-mdi/youtube'
import emailOutlineIcon from '@iconify/icons-mdi/email-outline'

export interface FooterLink {
  href: string
  label: string
}

export interface SocialLink {
  name: string
  href: string
  icon: { body: string; width?: number; height?: number }
}

/**
 * Social media links configuration
 */
export const socialLinks: SocialLink[] = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/heartonhand',
    icon: instagramIcon,
  },
  {
    name: 'Pinterest',
    href: 'https://pinterest.com/heartonhand',
    icon: pinterestIcon,
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@heartonhand',
    icon: youtubeIcon,
  },
  {
    name: 'Email',
    href: 'mailto:hello@heartonhand.com',
    icon: emailOutlineIcon,
  },
]

/**
 * Left column navigation links
 */
export const leftColumn: FooterLink[] = [
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Podcast', href: '/podcast' },
  { label: 'Freebies', href: '/freebies' },
]

/**
 * Right column navigation links
 */
export const rightColumn: FooterLink[] = [
  { label: 'Courses', href: '/courses' },
  { label: 'Member Login', href: '/courses#member-login' },
  { label: 'Contact', href: '/contact' },
]

/**
 * Footer description text
 */
export const description =
  'Courses, podcast episodes and freebies to help creatives grow a business they love, without burning out.'

/**
 * Instagram handle and the photo strip above the footer
 */
export const instagram = {
  handle: '@heartonhand',
  href: 'https://instagram.com/heartonhand',
}

export const instagramPhotos = [
  {
    src: 'https://speedwell-cdn.gallop.software/images/profiles/pexels-moose-photos-170195-1587009-md.jpg',
    width: 700,
    height: 1050,
    alt: 'Smiling woman holding an orange notebook',
  },
  {
    src: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-cottonbro-4154192-md.jpg',
    width: 700,
    height: 1050,
    alt: 'Handmade bottled products',
  },
  {
    src: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-blanca-isela-2156722885-35240180-md.jpg',
    width: 700,
    height: 467,
    alt: 'Matcha latte on a yellow coaster',
  },
  {
    src: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-diva-plavalaguna-6937932-md.jpg',
    width: 700,
    height: 467,
    alt: 'Planning a website on a whiteboard',
  },
  {
    src: 'https://speedwell-cdn.gallop.software/images/profiles/pexels-ekaterina-bolovtsova-5393594-md.jpg',
    width: 700,
    height: 1050,
    alt: 'Portrait of a creative woman',
  },
  {
    src: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-mareklevak-2265482-md.jpg',
    width: 700,
    height: 467,
    alt: 'Browsing an online shop on a tablet',
  },
  {
    src: 'https://speedwell-cdn.gallop.software/images/layout-1/pexels-rachel-claire-5490970-md.jpg',
    width: 700,
    height: 467,
    alt: 'A bright boutique full of clothes',
  },
]

/**
 * Copyright business name
 */
export const copyrightName = 'Heart On Hand'

/**
 * Webmaster credit
 */
export function WebMaster() {
  return (
    <>
      Built with{' '}
      <Icon
        icon={heartIcon}
        className="text-accent4"
      />{' '}
      by the team at{' '}
      <a
        className="text-accent3! underline hover:text-accent4-light!"
        href="https://gallop.software/"
      >
        Gallop
      </a>
    </>
  )
}
