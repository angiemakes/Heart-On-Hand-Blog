import { Container } from '@/components/container'
import { Logo } from '@/components/logo'
import Link from 'next/link'
import { Icon } from '@/components/icon'
import { Image } from '@/components/image'
import { Paragraph } from '@/components/paragraph'
import { DateTime } from 'luxon'
import {
  socialLinks,
  leftColumn,
  rightColumn,
  copyrightName,
  instagram,
  instagramPhotos,
  WebMaster,
} from './config'
import type { FooterLink, SocialLink } from './config'

function SocialLinks() {
  return (
    <div className="-ml-2 flex">
      {socialLinks.map((item: SocialLink) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 text-accent3 transition-colors duration-200 hover:text-accent4-light"
          aria-label={item.name}
        >
          <Icon
            icon={item.icon}
            className="h-6 w-6"
          />
        </a>
      ))}
    </div>
  )
}

function InstagramGrid() {
  return (
    <div>
      <div className="grid grid-cols-3 gap-2">
        {instagramPhotos.slice(0, 6).map((photo) => (
          <a
            key={photo.src}
            href={instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group block overflow-hidden"
          >
            <Image
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt={photo.alt}
              rounded="rounded-none"
              aspect="aspect-square"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </a>
        ))}
      </div>
      <a
        href={instagram.href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block font-heading2 text-sm tracking-[0.2em] text-accent4 uppercase hover:text-accent4-light"
      >
        Follow {instagram.handle} →
      </a>
    </div>
  )
}

function FooterLinks() {
  const links: FooterLink[] = [...leftColumn, ...rightColumn]
  return (
    <ul className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm font-bold tracking-[0.15em] uppercase">
      {links.map((link) => (
        <li
          key={link.href}
          className="whitespace-nowrap"
        >
          <Link
            href={link.href}
            className="text-accent3 transition-colors hover:text-accent4"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function Footer() {
  return (
    <footer className="bg-contrast-dark">
      <div className="h-3 bg-[linear-gradient(90deg,var(--color-accent)_0_25%,var(--color-accent4)_25%_50%,var(--color-accent6)_50%_75%,var(--color-accent2)_75%_100%)]" />
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-16">
          <div>
            <Logo
              dark={true}
              width={170}
              className="mb-6"
            />
            <Paragraph
              color="text-accent3"
              margin="mb-6"
              className="max-w-sm"
            >
              Studio snaps, works in progress and quick marketing tips land on
              Instagram most days. Follow along, and tag me in what you&apos;re
              making.
            </Paragraph>
            <SocialLinks />
          </div>
          <div>
            <Paragraph
              fontSize="text-xs"
              color="text-accent4"
              margin="mb-5"
              className="font-heading2 tracking-[0.25em] uppercase"
            >
              Around the studio
            </Paragraph>
            <FooterLinks />
          </div>
          <InstagramGrid />
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-dashed border-accent3/30 pt-8 sm:flex-row">
          <Paragraph
            fontSize="text-xs"
            color="text-accent3"
            margin="mb-0"
            className="tracking-[0.15em] uppercase"
          >
            &copy; {DateTime.now().year} {copyrightName}
          </Paragraph>
          <Paragraph
            fontSize="text-xs"
            color="text-accent3"
            margin="mb-0"
            className="flex items-center gap-1 opacity-80"
          >
            <WebMaster />
          </Paragraph>
        </div>
      </Container>
    </footer>
  )
}
