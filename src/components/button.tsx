import { Paragraph } from '@/components/paragraph'
import { Button as HeadlessButton } from '@headlessui/react'
import { clsx } from 'clsx'
import { Link } from '@/components/link'
import { Icon } from '@/components/icon'

const base = clsx(
  'inline-flex items-center justify-center text-center',
  'uppercase tracking-[0.15em] font-bold',
  'transition-colors duration-200 disabled:opacity-40'
)

const variants = {
  primary: {
    light: clsx(base, 'bg-accent text-accent-contrast hover:bg-accent-dark'),
    dark: clsx(base, 'bg-body text-contrast-dark hover:bg-accent3'),
  },
  secondary: {
    light: clsx(base, 'bg-accent2 text-accent3 hover:bg-accent2-light'),
    dark: clsx(base, 'bg-accent4 text-contrast-dark hover:bg-accent4-light'),
  },
  outline: {
    light: clsx(
      base,
      'ring-1 ring-inset ring-contrast-dark text-contrast-dark hover:bg-contrast-dark/5'
    ),
    dark: clsx(base, 'ring-1 ring-inset ring-body text-body hover:bg-body/10'),
  },
  /* Brand button: square corners, spaced capitals; colours come from className */
  brand: {
    light: clsx(
      'inline-flex items-center justify-center text-center',
      'uppercase tracking-[0.15em] font-bold',
      'transition-colors duration-200'
    ),
    dark: clsx(
      'inline-flex items-center justify-center text-center',
      'uppercase tracking-[0.15em] font-bold',
      'transition-colors duration-200'
    ),
  },
  text: {
    light: clsx(
      'inline-flex items-center',
      'text-accent font-semibold',
      'hover:text-accent/80',
      'transition-colors duration-200'
    ),
    dark: clsx(
      'inline-flex items-center',
      'text-body font-semibold',
      'hover:text-body/80',
      'transition-colors duration-200'
    ),
  },
}

const sizes = {
  small: 'px-5 py-2.5 text-xs',
  default: 'px-7 py-3.5 text-xs sm:text-sm',
  medium: 'px-8 py-4 text-sm',
  large: 'px-10 py-5 text-sm sm:text-base',
}

type ButtonProps = {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  icon?: { body: string; width?: number; height?: number } | undefined
  iconPlacement?: 'before' | 'after' | undefined
  iconSize?: string
  wrap?: boolean
  dark?: boolean
  target?: '_self' | '_blank'
  native?: boolean
} & (
  | React.ComponentPropsWithoutRef<typeof Link>
  | (React.ComponentPropsWithoutRef<typeof HeadlessButton> & {
      href?: undefined
    })
)

export function Button({
  variant = 'primary',
  size = 'default',
  className,
  icon,
  iconPlacement = 'before',
  iconSize = 'w-5 h-5',
  wrap = false,
  dark = false,
  target = '_self',
  native = false,
  children,
  ...props
}: ButtonProps) {
  const variantClass = dark ? variants[variant].dark : variants[variant].light
  // Text variant doesn't use size padding
  const sizeClass =
    variant === 'text'
      ? 'text-sm'
      : variant === 'brand'
        ? 'px-7 py-3.5 text-xs sm:text-sm'
        : sizes[size]
  className = clsx('gallop-button', className, variantClass, sizeClass)

  const iconElement = icon ? (
    <Icon
      icon={icon}
      className={clsx(
        iconSize,
        iconPlacement === 'before' && children ? 'mr-2' : '',
        iconPlacement === 'after' && children ? 'ml-2' : ''
      )}
    />
  ) : null

  const content = (
    <>
      {iconPlacement === 'before' && iconElement}
      {children}
      {iconPlacement === 'after' && iconElement}
    </>
  )

  const buttonElement =
    typeof props.href === 'undefined' ? (
      <HeadlessButton
        {...props}
        className={clsx('cursor-pointer', className)}
      >
        {content}
      </HeadlessButton>
    ) : native ? (
      <a
        href={props.href}
        target={target}
        className={clsx('cursor-pointer no-underline!', className)}
      >
        {content}
      </a>
    ) : (
      <Link
        {...props}
        target={target}
        className={clsx('cursor-pointer no-underline!', className)}
      >
        {content}
      </Link>
    )

  if (wrap) {
    return <Paragraph>{buttonElement}</Paragraph>
  }

  return buttonElement
}
