'use client'

import { ChevronDownIcon } from '@heroicons/react/20/solid'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import React, { memo, useCallback } from 'react'
import { Link } from '../link'
import {
  callHref,
  caseStudiesHref,
  menus,
  serviceSteps,
  servicesPromos,
  type NavItem,
} from './nav-config'

const Chevron = ({ className = 'size-5' }: { className?: string }) => (
  <ChevronDownIcon
    aria-hidden="true"
    className={`${className} shrink-0 text-gray-400 transition-transform group-open:rotate-180`}
  />
)

const sectionSummary =
  'flex w-full cursor-pointer list-none items-center justify-between px-6 py-3 text-base font-medium text-gray-900 hover:bg-gray-50 [&::-webkit-details-marker]:hidden'

const itemClass =
  'block rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-[#f4f1f8] hover:text-gray-900'

// Collapsible sections: Services opens to the 5 steps, and each step to its
// services. Descriptions are left out to keep the list short.
function MobileNavContent({ onNavigate }: { onNavigate?: () => void }) {
  const router = useRouter()

  const go = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (href.startsWith('mailto:')) {
        onNavigate?.()
        return
      }
      e.preventDefault()
      router.push(href)
      onNavigate?.()
    },
    [router, onNavigate],
  )

  const ItemLinks = ({ items }: { items: NavItem[] }) => (
    <ul className="space-y-0.5">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className={itemClass}
            onClick={(e) => go(e, item.href)}
          >
            {item.name}
          </Link>
        </li>
      ))}
    </ul>
  )

  return (
    <div className="flex max-h-[calc(100dvh-5rem)] flex-col overflow-y-auto py-2">
      <details className="group border-b border-gray-100">
        <summary className={sectionSummary}>
          Services
          <Chevron />
        </summary>
        <div className="space-y-1 px-4 pb-3">
          {serviceSteps.map((step, i) => (
            <details key={step.name} className="group/step">
              <summary className="flex cursor-pointer list-none items-center gap-x-3 rounded-md px-2 py-2 hover:bg-gray-50 [&::-webkit-details-marker]:hidden">
                <span className="font-code bg-primary flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span className="font-code text-primary grow text-sm font-semibold">
                  {step.name}
                </span>
                <ChevronDownIcon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-gray-400 transition-transform group-open/step:rotate-180"
                />
              </summary>
              <div className="ml-5 border-l border-gray-100 pl-4">
                <ItemLinks items={step.items} />
              </div>
            </details>
          ))}

          {/* Same 2 promos as the desktop menu, with small images */}
          <div className="mt-3 space-y-2 border-t border-gray-100 pt-3">
            {servicesPromos.map((promo) => (
              <Link
                key={promo.href}
                href={promo.href}
                className="flex items-center gap-x-3 rounded-md p-2 hover:bg-[#f4f1f8]"
                onClick={(e) => go(e, promo.href)}
              >
                <Image
                  src={promo.image}
                  alt=""
                  width={80}
                  height={45}
                  className="aspect-video w-20 shrink-0 rounded-md object-cover ring-1 ring-black/5"
                />
                <span className="min-w-0">
                  <span className="font-code text-primary block text-xs font-semibold">
                    {promo.label}
                  </span>
                  <span className="block text-sm font-semibold text-gray-900">
                    {promo.title}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </details>

      <Link
        href={caseStudiesHref}
        className="border-b border-gray-100 px-6 py-3 text-base font-medium text-gray-900 hover:bg-gray-50"
        onClick={(e) => go(e, caseStudiesHref)}
      >
        Case Studies
      </Link>

      {menus.map((menu) => (
        <details key={menu.name} className="group border-b border-gray-100">
          <summary className={sectionSummary}>
            {menu.name}
            <Chevron />
          </summary>
          <div className="px-4 pb-3">
            <ItemLinks items={menu.items} />
          </div>
        </details>
      ))}

      <div className="px-6 pt-4 pb-2">
        <Link
          href={callHref}
          className="block w-full rounded-md bg-amber-400 px-4 py-3 text-center text-base font-semibold text-gray-900 shadow-sm transition hover:bg-amber-300"
          onClick={(e) => go(e, callHref)}
        >
          Book a Discovery Call
        </Link>
      </div>
    </div>
  )
}

export default memo(MobileNavContent)
