'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

// Headline results from the case studies, mixed so AI and traffic wins
// alternate. Labels match the cards further down the page.
const stats = [
  {
    value: '72%',
    label: "Of the site's AI citations come from our articles",
    company: 'Developer API platform',
    slug: 'developer-api-platform',
  },
  {
    value: '346%',
    label: 'Increase in monthly readers',
    company: 'Earthly',
    slug: 'earthly',
  },
  {
    value: '10x',
    label: 'AI traffic vs. refreshed legacy pages',
    company: 'GPU cloud platform',
    slug: 'gpu-cloud-platform',
  },
  {
    value: '211%',
    label: 'Increase in blog traffic',
    company: 'Status Hero',
    slug: 'status-hero',
  },
  {
    value: '8 weeks',
    label: 'To AI citations, with zero domain history',
    company: 'Business banking platform',
    slug: 'business-banking-platform',
  },
  {
    value: '20–45%',
    label: 'Click-through rate on developer content',
    company: 'Sinch Mailgun',
    slug: 'sinch-mailgun',
  },
  {
    value: '4x',
    label: 'Growth in blog traffic in one year',
    company: 'Loft Labs',
    slug: 'loft-labs',
  },
]

const INTERVAL_MS = 3500

// Hero photo with a result card that cycles through the case studies. It
// starts on a random result, pauses on hover and stays put for reduced motion.
export default function HeroPhoto() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  // Random start after mount, so server and client render the same first
  useEffect(() => {
    setIndex(Math.floor(Math.random() * stats.length))
  }, [])

  useEffect(() => {
    if (paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(
      () => setIndex((i) => (i + 1) % stats.length),
      INTERVAL_MS,
    )
    return () => clearInterval(id)
  }, [paused])

  const current = stats[index]

  return (
    <Link
      href={`/case-studies/${current.slug}`}
      aria-label={`${current.company} case study: ${current.value} ${current.label}`}
      className="group relative hidden lg:block"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="rounded-4xl bg-white/10 p-2 ring-1 ring-white/20">
        <div className="overflow-hidden rounded-3xl">
          <Image
            src="/site/med-portrait/developers_draft_dev.jpg"
            alt="Developers reviewing content together"
            width={800}
            height={1200}
            priority
            className="aspect-square w-full object-cover object-[50%_25%] transition group-hover:scale-[1.02]"
          />
        </div>
      </div>
      {/* Every result sits in the same cell, so the card keeps the size of
          the tallest one and never jumps as it changes */}
      <div
        aria-hidden="true"
        className="absolute -bottom-6 -left-10 grid w-64 rounded-2xl bg-white px-5 py-4 shadow-2xl ring-1 ring-[#5e5285]/10"
      >
        {stats.map((s, i) => (
          <div
            key={s.slug}
            className={`col-start-1 row-start-1 transition-opacity duration-500 ${
              i === index ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <p className="bg-gradient-brand text-gradient font-code text-4xl font-semibold">
              {s.value}
            </p>
            <p className="mt-1 text-sm text-gray-600">{s.label}</p>
            <p className="text-primary text-sm font-medium">{s.company}</p>
          </div>
        ))}
      </div>
    </Link>
  )
}
