'use client'

import { ArrowRightIcon, CheckIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { latestIssue as issue } from './issues'

// The latest issue as subscribers saw it, collapsed to its opening with a
// button to read the rest in place. No archive link is needed.
export default function LatestIssue() {
  const [open, setOpen] = useState(false)

  return (
    <article className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-[#5e5285]/10">
      {/* Masthead, as in the email */}
      <header className="bg-gradient-brand px-6 py-8 text-white sm:px-10">
        <p className="text-sm font-semibold text-amber-300">
          Issue #{issue.number} · {issue.date}
        </p>
        <p className="font-code mt-2 text-2xl font-semibold sm:text-3xl">
          DevTool Content Weekly
        </p>
        <ol className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-2">
          {issue.headlines.map((h, i) => (
            <li key={h} className="flex gap-x-3 text-sm text-white/90">
              <span className="font-code font-semibold text-amber-300">
                {String(i + 1).padStart(2, '0')}
              </span>
              {h}
            </li>
          ))}
        </ol>
      </header>

      <div
        className={`relative px-6 py-8 sm:px-10 ${open ? '' : 'max-h-[34rem] overflow-hidden'}`}
      >
        <div className="flex items-center gap-x-3">
          <Image
            src="/draft/team/mushfiq_sarker_draft_dev.jpg"
            alt="Mushfiq Sarker"
            width={88}
            height={88}
            className="size-11 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold text-gray-900">
              Hi, it&apos;s Mushfiq.
            </p>
            <p className="text-sm text-gray-600">CEO, Draft.dev</p>
          </div>
        </div>
        {issue.intro.map((p) => (
          <p
            key={p.slice(0, 20)}
            className="mt-4 text-base/7 text-pretty text-gray-700"
          >
            {p}
          </p>
        ))}
        {/* The resource of the week */}
        <p className="mt-4 text-base/7 text-pretty text-gray-700">
          {issue.resource.before}
          <Link
            href={issue.resource.href}
            className="text-primary font-semibold underline"
          >
            {issue.resource.text}
          </Link>
          {issue.resource.after}
        </p>

        {/* Headline stat */}
        <div className="mt-8 rounded-2xl bg-[#f4f1f8] p-6 text-center">
          <p className="bg-gradient-brand text-gradient font-code text-5xl font-semibold">
            {issue.stat}
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-gray-600">
            {issue.statCaption}
          </p>
        </div>

        <ol className="mt-8 divide-y divide-[#5e5285]/10">
          {issue.stories.map((s, i) => (
            <li key={s.title} className="py-6 first:pt-0">
              <p className="flex items-center gap-x-3 text-sm">
                <span className="font-code font-semibold text-gray-400">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-primary font-semibold">{s.category}</span>
              </p>
              <h3 className="font-code mt-2 text-lg font-semibold text-gray-900">
                {s.title}
              </h3>
              <p className="mt-2 text-base/7 text-pretty text-gray-700">
                {s.body}
              </p>
              <a
                href={s.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary mt-3 inline-block text-sm font-semibold hover:underline"
              >
                {s.link.text} <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ol>

        {/* The case study that closes every issue */}
        <div className="mt-2 rounded-2xl bg-[#f4f1f8] p-6 sm:flex sm:items-center sm:gap-x-8">
          <p className="bg-gradient-brand text-gradient font-code shrink-0 text-5xl font-semibold">
            {issue.caseStudy.stat}
          </p>
          <div className="mt-3 sm:mt-0">
            <p className="text-primary text-sm font-semibold">
              Case study: {issue.caseStudy.company}
            </p>
            <p className="font-code mt-1 font-semibold text-gray-900">
              {issue.caseStudy.title}
            </p>
            <ul className="mt-2 space-y-1">
              {issue.caseStudy.points.map((p) => (
                <li
                  key={p}
                  className="flex items-center gap-x-2 text-sm text-gray-600"
                >
                  <CheckIcon aria-hidden="true" className="size-4" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-8 text-base/7 text-pretty text-gray-700">
          That&apos;s it for this week. If there&apos;s something you&apos;d
          like us to cover next, just hit reply. I read every one of them.
        </p>

        {!open && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-white/0"
          />
        )}
      </div>

      <div className="flex justify-center border-t border-[#5e5285]/10 px-6 py-5">
        {open ? (
          <Link
            href={issue.caseStudy.href}
            className="text-primary inline-flex items-center gap-x-2 text-sm font-semibold hover:underline"
          >
            Read the Earthly case study
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            className="text-primary inline-flex items-center gap-x-2 rounded-full bg-[#f4f1f8] px-5 py-2.5 text-sm font-semibold transition hover:bg-amber-400 hover:text-gray-900"
          >
            Read the full issue
            <ArrowRightIcon aria-hidden="true" className="size-4 rotate-90" />
          </button>
        )}
      </div>
    </article>
  )
}
