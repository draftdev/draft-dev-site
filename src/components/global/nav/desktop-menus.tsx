'use client'

import {
  CloseButton,
  Popover,
  PopoverButton,
  PopoverPanel,
} from '@headlessui/react'
import { ArrowRightIcon, ChevronDownIcon } from '@heroicons/react/20/solid'
import { Link } from '../link'
import {
  callHref,
  serviceSteps,
  servicesPromo,
  type NavItem,
} from './nav-config'

const triggerClass =
  'flex cursor-pointer items-center gap-x-1 rounded-md px-2 py-1 text-base font-medium whitespace-nowrap text-gray-700 outline-none hover:text-gray-900 data-focus:ring-2 data-focus:ring-primary/40 data-open:text-gray-900 xl:px-3 xl:text-lg'

const Chevron = () => (
  <ChevronDownIcon
    aria-hidden="true"
    className="size-4 text-gray-400 transition group-data-open:rotate-180"
  />
)

// mailto: links open the mail app, so they skip the client-side router
const ItemLink = ({
  item,
  className,
  children,
}: {
  item: NavItem
  className: string
  children: React.ReactNode
}) =>
  item.href.startsWith('mailto:') ? (
    <CloseButton as="a" href={item.href} className={className}>
      {children}
    </CloseButton>
  ) : (
    <CloseButton as={Link} href={item.href} className={className}>
      {children}
    </CloseButton>
  )

// Services: the full flow in one panel, plan → create → get found →
// distribute → convert, with a case study and the call button at the bottom
export function ServicesMenu() {
  return (
    <Popover className="group">
      <PopoverButton className={triggerClass}>
        Services
        <Chevron />
      </PopoverButton>

      <PopoverPanel
        transition
        className="absolute inset-x-0 top-full z-50 border-t border-black/5 bg-white shadow-xl transition duration-150 data-closed:-translate-y-1 data-closed:opacity-0"
      >
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
          <ol className="grid grid-cols-5 gap-x-6 xl:gap-x-8">
            {serviceSteps.map((step, i) => (
              <li key={step.name}>
                <div className="flex items-center gap-x-2">
                  <span className="font-code bg-primary flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <p className="font-code text-primary text-sm font-semibold">
                    {step.name}
                  </p>
                </div>
                <p className="mt-1.5 text-sm text-gray-500">{step.tagline}</p>
                <ul className="mt-4 space-y-1">
                  {step.items.map((item) => (
                    <li key={item.href}>
                      <ItemLink
                        item={item}
                        className="-mx-2 block rounded-lg px-2 py-2 transition hover:bg-[#f4f1f8]"
                      >
                        <span className="block text-sm font-semibold text-gray-900">
                          {item.name}
                        </span>
                        <span className="mt-0.5 block text-sm text-gray-500">
                          {item.description}
                        </span>
                      </ItemLink>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        <div className="border-t border-black/5 bg-[#f8f7fb]">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-x-6 px-6 py-4 lg:px-8">
            <CloseButton
              as={Link}
              href={servicesPromo.href}
              className="group/promo text-primary inline-flex items-center gap-x-1.5 text-sm font-semibold hover:text-gray-900"
            >
              {servicesPromo.text}
              <ArrowRightIcon
                aria-hidden="true"
                className="size-4 transition group-hover/promo:translate-x-0.5"
              />
            </CloseButton>
            <CloseButton
              as={Link}
              href={callHref}
              className="shrink-0 rounded-md bg-amber-400 px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-amber-300"
            >
              Book a Discovery Call
            </CloseButton>
          </div>
        </div>
      </PopoverPanel>
    </Popover>
  )
}

// Resources, Compare and Company: a short list under the trigger
export function SimpleMenu({
  name,
  items,
}: {
  name: string
  items: NavItem[]
}) {
  return (
    <Popover className="group relative">
      <PopoverButton className={triggerClass}>
        {name}
        <Chevron />
      </PopoverButton>

      <PopoverPanel
        transition
        className="absolute left-1/2 z-50 mt-3 w-60 -translate-x-1/2 rounded-xl bg-white p-2 shadow-xl ring-1 ring-black/5 transition duration-150 data-closed:-translate-y-1 data-closed:opacity-0"
      >
        <ul>
          {items.map((item) => (
            <li key={item.href}>
              <ItemLink
                item={item}
                className="block rounded-lg px-3 py-2 text-sm font-semibold text-gray-900 transition hover:bg-[#f4f1f8]"
              >
                {item.name}
              </ItemLink>
            </li>
          ))}
        </ul>
      </PopoverPanel>
    </Popover>
  )
}
