import { Heading } from '@/components/heading'
import { Paragraph } from '@/components/paragraph'
import { Span } from '@/components/span'
import { Image } from '@/components/image'
import { Icon } from '@/components/icon'
import bagIcon from '@iconify/icons-lucide/shopping-bag'

export interface Product {
  name: string
  slug: string
  price: string
  tag: string
  tagClass: string
  drop: string
  blurb: string
  details: string
  alt: string
}

/** A shop product: photo (opens the lightbox), ribbon tag, price and a bag button */
export function ProductCard({ product }: { product: Product }) {
  return (
    <div
      id={product.slug}
      className={`drop flex flex-col bg-body-light p-3 ${product.drop}`}
    >
      <Image
        src={`/images/shop/${product.slug}-md.jpg`}
        width={700}
        height={700}
        href={`/images/shop/${product.slug}-lg.jpg`}
        alt={product.alt}
        rounded="rounded-none"
        aspect="aspect-square"
        className="w-full object-cover"
      />
      <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
        <div className="mb-3 flex items-center justify-between gap-3">
          <Span
            fontSize="text-[10px]"
            color="text-contrast-dark"
            className={`tag-ribbon font-bold tracking-[0.15em] uppercase ${product.tagClass}`}
          >
            {product.tag}
          </Span>
          <Span
            fontSize="text-2xl"
            color="text-contrast-dark"
            className="font-heading3 font-bold"
          >
            {product.price}
          </Span>
        </div>
        <Heading
          as="h3"
          fontSize="text-2xl"
          fontWeight="font-normal"
          margin="mb-2"
        >
          {product.name}
        </Heading>
        <Paragraph
          fontSize="text-base"
          margin="mb-2"
        >
          {product.blurb}
        </Paragraph>
        <Paragraph
          fontSize="text-xs"
          color="text-contrast-light"
          margin="mb-6"
          className="font-heading2 tracking-[0.15em] uppercase"
        >
          {product.details}
        </Paragraph>
        <a
          href="#demo-shop"
          className="mt-auto inline-flex items-center justify-center gap-2 bg-contrast-dark px-6 py-3.5 text-xs font-bold tracking-[0.15em] text-accent3 uppercase transition-colors hover:bg-accent hover:text-accent-contrast sm:text-sm"
        >
          <Icon
            icon={bagIcon}
            className="h-4 w-4"
          />
          Add to bag
        </a>
      </div>
    </div>
  )
}
