'use client'

import React from 'react'
import { clsx } from 'clsx'
import { Heading } from '@/components/heading'
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from '@headlessui/react'
import chevronDownIcon from '@iconify/icons-heroicons/chevron-down'
import { Icon } from '@/components/icon'
import { motion } from 'framer-motion'

interface AccordionProps {
  headingText?: string
  children?: React.ReactNode
  className?: string
}

export function Accordion({
  headingText,
  children,
  className,
}: AccordionProps) {
  return (
    <div className={clsx('w-full', className)}>
      <Disclosure
        as="div"
        className="py-2"
        defaultOpen={false}
      >
        {({ open }) => (
          <>
            <DisclosureButton className="group flex w-full items-center justify-between gap-4 text-left cursor-pointer border border-contrast/15 bg-body-light px-6 py-5 hover:border-contrast/40">
              <Heading
                as="h3"
                fontSize="text-xl sm:text-2xl"
                fontWeight="font-normal"
                margin="mb-0"
              >
                {headingText}
              </Heading>
              <motion.div
                animate={{ rotate: open ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="relative"
              >
                <Icon
                  icon={chevronDownIcon}
                  className="size-6 text-contrast"
                />
              </motion.div>
            </DisclosureButton>

            <DisclosurePanel className="border-x border-b border-contrast/15 bg-body-light px-6 pt-2 pb-6 text-base text-contrast-dark">
              {children}
            </DisclosurePanel>
          </>
        )}
      </Disclosure>
    </div>
  )
}
