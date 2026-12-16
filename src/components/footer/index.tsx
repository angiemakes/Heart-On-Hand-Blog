import { Container } from '@/components/container'
import { Logo } from '@/components/logo'
import Link from 'next/link'
import { clsx } from 'clsx'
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
    <div className="flex justify-center">
      {socialLinks.map((item: SocialLink) => (
        <a
          key={item.name}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg p-2 text-accent3 transition-colors duration-200 hover:text-accent4-light"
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

function PhotoStrip() {
  return (
    <div className="relative mx-auto max-w-[1800px] px-4 lg:px-10">
      <a
        href={instagram.href}
        target="_blank"
        rel="noopener noreferrer"
        className="tag-hex absolute top-0 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 bg-accent4 px-10 py-3 font-heading2 text-sm tracking-[0.25em] text-contrast-dark uppercase transition-colors hover:bg-accent4-light"
      >
        {instagram.handle}
      </a>
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7">
        {instagramPhotos.map((photo, i) => (
          <a
            key={photo.src}
            href={instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            className={clsx(
              'group block overflow-hidden',
              i >= 3 && 'hidden sm:block',
              i >= 4 && 'sm:hidden lg:block'
            )}
          >
            <Image
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt={photo.alt}
              rounded="rounded-none"
              aspect="aspect-[3/5]"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </a>
        ))}
      </div>
    </div>
  )
}

function FooterLinks() {
  const links: FooterLink[] = [...leftColumn, ...rightColumn]
  return (
    <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-bold tracking-[0.15em] uppercase">
      <li className="text-accent3">
        &copy; {DateTime.now().year} {copyrightName}
      </li>
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="text-accent3 transition-colors hover:text-accent4-light"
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
    <footer className="bg-body pt-12">
      <div className="watercolor bg-accent">
        <PhotoStrip />
        <Container className="py-14">
          <div className="flex flex-col items-center text-center">
            <Logo
              dark={true}
              width={180}
              className="mb-6"
            />
            <Paragraph
              color="text-accent3"
              fontWeight="font-semibold"
              textAlign="text-center"
              fontSize="text-lg"
              margin="mb-4"
              className="max-w-3xl"
            >
              Come say hi on{' '}
              <a
                href={instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                className="scribble-underline scribble-rose font-bold text-accent3! no-underline!"
              >
                Instagram
              </a>
              , where I share behind-the-scenes from the studio, quick
              marketing tips for makers, and the occasional very messy craft
              table.
            </Paragraph>
            <SocialLinks />
            <div className="mt-10 w-full border-t border-accent3/25 pt-8">
              <FooterLinks />
              <Paragraph
                fontSize="text-xs"
                color="text-accent3"
                textAlign="text-center"
                margin="mb-0"
                className="mt-6 flex items-center justify-center gap-1 opacity-80"
              >
                <WebMaster />
              </Paragraph>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  )
}
