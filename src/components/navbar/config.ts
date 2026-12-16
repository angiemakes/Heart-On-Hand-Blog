import bookOpenIcon from '@iconify/icons-mdi/book-open-page-variant-outline'
import loginIcon from '@iconify/icons-mdi/login'
import instagramIcon from '@iconify/icons-mdi/instagram'
import pinterestIcon from '@iconify/icons-mdi/pinterest'
import youtubeIcon from '@iconify/icons-mdi/youtube'
import emailOutlineIcon from '@iconify/icons-mdi/email-outline'
import type { NavLink, SocialLink } from './types'

/**
 * Home link for logo navigation
 */
export const homeLink = '/'

/**
 * Main navigation links configuration
 * Includes both simple links and dropdown menus
 */
export const links: NavLink[] = [
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  {
    href: '/courses',
    label: 'Courses',
    dropdown: {
      columns: 1,
      position: 'center',
      items: [
        {
          name: 'All Courses',
          description: 'Step-by-step programs to grow your creative business',
          href: '/courses',
          icon: bookOpenIcon,
        },
        {
          name: 'Member Login',
          description: 'Already enrolled? Pick up where you left off',
          href: '/courses#member-login',
          icon: loginIcon,
        },
      ],
    },
  },
  { href: '/podcast', label: 'Podcast' },
  { href: '/freebies', label: 'Freebies' },
  { href: '/shop', label: 'Shop' },
  { href: '/contact', label: 'Contact' },
]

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
