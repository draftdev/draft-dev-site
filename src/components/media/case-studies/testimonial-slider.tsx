'use client'

import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid'
import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'

export type SliderCard = {
  body: string
  name: string
  company: string
  imageUrl: string
}

const INTERVAL_MS = 6000

const pageCount = (el: HTMLElement) =>
  Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth - 0.05))

// Testimonial cards in one sliding row: three per view on desktop, two on
// tablet, one on phones. Pages by itself, pauses on hover or keyboard focus,
// and stays still for reduced motion. Cards in the row share one height.
export default function TestimonialSlider({ cards }: { cards: SliderCard[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState(0)
  const [pages, setPages] = useState(1)
  const [paused, setPaused] = useState(false)

  const measure = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    // A part-filled last page (9 cards, 2 per view) still counts as a page
    const total = pageCount(el)
    setPages(total)
    const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2
    setPage(atEnd ? total - 1 : Math.round(el.scrollLeft / el.clientWidth))
  }, [])

  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  const goTo = useCallback((p: number) => {
    const el = trackRef.current
    if (!el) return
    const total = pageCount(el)
    const next = (p + total) % total
    // The browser clamps the last page to the end of the row
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    if (paused || pages < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => goTo(page + 1), INTERVAL_MS)
    return () => clearInterval(id)
  }, [paused, pages, page, goTo])

  return (
    <div
      className="mt-5"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        ref={trackRef}
        onScroll={measure}
        // Vertical padding keeps card shadows from being clipped by the
        // scroll container; the negative margin keeps the outer card edges
        // in line with the spotlight above.
        className="-mx-2.5 flex snap-x snap-mandatory overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {cards.map((t) => (
          <div
            key={t.name}
            className="flex w-full shrink-0 snap-start px-2.5 sm:w-1/2 lg:w-1/3"
          >
            <figure className="flex w-full flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-[#5e5285]/10 sm:p-8">
              <span
                aria-hidden="true"
                className="bg-gradient-brand text-gradient font-code block text-5xl leading-none font-semibold"
              >
                &ldquo;
              </span>
              <blockquote className="mt-2 flex-1 text-base/7 text-gray-700">
                <p>{t.body}</p>
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-x-4 border-t border-[#5e5285]/10 pt-5">
                <Image
                  alt={`${t.name}'s profile`}
                  src={t.imageUrl}
                  width={100}
                  height={100}
                  className="size-11 rounded-full object-cover ring-2 ring-[#f4f1f8]"
                />
                <div>
                  <div className="font-semibold text-gray-900">{t.name}</div>
                  <div className="text-primary text-sm font-medium">
                    {t.company}
                  </div>
                </div>
              </figcaption>
            </figure>
          </div>
        ))}
      </div>

      {pages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-x-6">
          <button
            type="button"
            onClick={() => goTo(page - 1)}
            className="text-primary rounded-full bg-[#f4f1f8] p-2.5 transition hover:bg-amber-400 hover:text-gray-900"
            aria-label="Previous testimonials"
          >
            <ChevronLeftIcon className="size-5" aria-hidden="true" />
          </button>
          <div className="flex">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show testimonials page ${i + 1}`}
                aria-current={i === page}
                // Large tap area around a small visual dot
                className="flex h-10 items-center px-1"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all ${
                    i === page ? 'bg-primary w-8' : 'w-2.5 bg-[#ddd5ec]'
                  }`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => goTo(page + 1)}
            className="text-primary rounded-full bg-[#f4f1f8] p-2.5 transition hover:bg-amber-400 hover:text-gray-900"
            aria-label="Next testimonials"
          >
            <ChevronRightIcon className="size-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}
