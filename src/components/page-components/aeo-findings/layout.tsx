import BookCall from '@/components/page-components/service-landing/book-call'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import { CheckCircleIcon } from '@heroicons/react/24/solid'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { ChartMotion } from './charts/study-charts'
import type { AeoArticle } from './data'

// The building blocks every AEO Findings article uses, so each report reads
// the same way: hero, findings at a glance, one row per finding (text left,
// chart right, rows alternating white and lavender), how-to, methodology,
// takeaways and the call to action. Every section uses the site's max-w-7xl
// container and starts on the same left edge.

export const WRAP = 'mx-auto max-w-7xl px-6 lg:px-8'

const H2 =
  'font-code text-2xl leading-snug font-semibold text-balance text-gray-900 sm:text-3xl'
const EYEBROW = 'text-secondary text-base font-semibold'

export const Note = ({ children }: { children: ReactNode }) => (
  <p className="border-l-2 border-[#544b84] pl-4 text-base leading-7 text-gray-600">
    {children}
  </p>
)

// A white box inside a finding's text column, for a short list
export const InfoBox = ({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children: ReactNode
}) => (
  <div className="rounded-xl bg-white p-5 ring-1 ring-[#5e5285]/10">
    <p className="text-sm font-semibold text-gray-900">{title}</p>
    {subtitle && <p className="mt-0.5 text-sm text-gray-500">{subtitle}</p>}
    <div className="mt-3">{children}</div>
  </div>
)

// A browser-window card, used for the example pages in each hero
export const BrowserCard = ({
  url,
  tag,
  children,
}: {
  url: string
  tag: string
  children: ReactNode
}) => (
  <div className="overflow-hidden rounded-xl bg-white shadow-2xl ring-1 shadow-black/25 ring-white/20">
    <div className="flex items-center gap-x-3 border-b border-gray-100 bg-gray-50 px-4 py-2.5">
      <span aria-hidden="true" className="flex gap-x-1.5">
        <span className="size-2.5 rounded-full bg-gray-300" />
        <span className="size-2.5 rounded-full bg-gray-300" />
        <span className="size-2.5 rounded-full bg-gray-300" />
      </span>
      <span className="min-w-0 flex-1 truncate rounded-md bg-white px-3 py-1 text-xs text-gray-500 ring-1 ring-gray-200">
        {url}
      </span>
      <span className="shrink-0 rounded-full bg-amber-300 px-2.5 py-0.5 text-xs font-semibold text-gray-900">
        {tag}
      </span>
    </div>
    <div className="px-5 py-3">{children}</div>
  </div>
)

export const ArticleHero = ({
  article,
  summary,
  visual,
}: {
  article: AeoArticle
  summary: ReactNode
  visual: ReactNode
}) => (
  <header className="bg-gradient-brand relative isolate overflow-hidden">
    <div
      aria-hidden="true"
      className="absolute -top-32 -right-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-amber-300/20 blur-3xl"
    />
    <div className={`${WRAP} py-10 sm:py-12`}>
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <Link
            href="/aeo-findings"
            className="text-sm font-semibold text-amber-300 hover:text-amber-200"
          >
            AEO Findings
          </Link>
          <h1 className="font-code mt-3 text-4xl leading-tight font-semibold text-balance text-white sm:text-5xl">
            {article.h1}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">{summary}</p>
          <p className="mt-4 text-sm text-white/70">
            By {article.author.name}, {article.author.role}
          </p>
        </div>
        {/* The example visual stays off small screens so the hero fits
            above the fold */}
        <div className="hidden lg:block">{visual}</div>
      </div>
    </div>
  </header>
)

// The findings at a glance, each card linking to its row
export const KeyFindings = ({
  items,
}: {
  items: { id: string; value: string; text: string }[]
}) => (
  <section aria-labelledby="summary" className="border-b border-gray-100">
    <div className={`${WRAP} py-10 sm:py-12`}>
      <h2 id="summary" className={H2}>
        What we found
      </h2>
      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((k, i) => (
          <li key={k.id}>
            <a
              href={`#${k.id}`}
              className="flex h-full flex-col rounded-2xl bg-[#f8f6fb] p-5 ring-1 ring-[#5e5285]/10 transition hover:ring-[#544b84]/40"
            >
              <span className="text-secondary text-sm font-semibold">
                Finding {i + 1}
              </span>
              <span className="font-code text-primary mt-2 text-3xl font-semibold">
                {k.value}
              </span>
              <span className="mt-1 text-base text-balance text-gray-600">
                {k.text}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

// One finding: label, heading and text on the left, chart on the right
export const Finding = ({
  id,
  n,
  title,
  chart,
  tinted,
  insight,
  children,
}: {
  id: string
  n: number
  title: string
  chart: ReactNode
  tinted?: boolean
  insight: string
  children: ReactNode
}) => (
  <section
    id={id}
    className={`scroll-mt-24 py-14 sm:py-16 ${tinted ? 'bg-[#f8f6fb]' : ''}`}
  >
    <div
      className={`${WRAP} grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16`}
    >
      <div>
        <p className={EYEBROW}>Finding {n}</p>
        <h2 className={`${H2} mt-2`}>{title}</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-gray-700">
          {children}
        </div>
        <p className="mt-8 rounded-xl bg-[#544b84] px-5 py-4 text-base leading-7 text-pretty text-white">
          <span className="font-semibold text-amber-300">What it means: </span>
          {insight}
        </p>
      </div>
      <div className="lg:sticky lg:top-28">{chart}</div>
    </div>
  </section>
)

export const HowTo = ({
  title,
  steps,
  caveat,
}: {
  title: string
  steps: { title: string; text: string }[]
  caveat: ReactNode
}) => (
  <section id="how-to-check" className="scroll-mt-24 py-14 sm:py-16">
    <div className={WRAP}>
      <p className={EYEBROW}>How to</p>
      <h2 className={`${H2} mt-2`}>{title}</h2>
      <ol className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {steps.map((s, i) => (
          <li
            key={s.title}
            className="rounded-2xl bg-[#f8f6fb] p-6 ring-1 ring-[#5e5285]/10 sm:p-7"
          >
            <span className="text-secondary text-sm font-semibold">
              Step {i + 1}
            </span>
            <h3 className="font-code mt-2 text-lg font-semibold text-gray-900">
              {s.title}
            </h3>
            <p className="mt-2 text-base leading-7 text-gray-600">{s.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-base text-gray-600">
        {caveat} New to AI search?{' '}
        <Link
          href="/aeo-geo-for-devtools"
          className="text-secondary hover:text-primary font-medium underline decoration-[#916c7c]/40 underline-offset-4"
        >
          Read our AEO and GEO guide for developer tools
        </Link>
        .
      </p>
    </div>
  </section>
)

export const Methodology = ({
  children,
  aside,
}: {
  children: ReactNode
  aside: ReactNode
}) => (
  <section
    id="methodology"
    className="scroll-mt-24 bg-[#f8f6fb] py-14 sm:py-16"
  >
    <div
      className={`${WRAP} grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16`}
    >
      <div>
        <p className={EYEBROW}>Methodology</p>
        <h2 className={`${H2} mt-2`}>How we ran the study</h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-gray-700">
          {children}
        </div>
      </div>
      {aside}
    </div>
  </section>
)

export const Takeaways = ({
  items,
  ctaText,
}: {
  items: string[]
  ctaText: string
}) => (
  <>
    <section className="bg-gradient-brand relative isolate overflow-hidden py-14 sm:py-16">
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 -z-10 h-80 w-80 rounded-full bg-amber-300/15 blur-3xl"
      />
      <div className={WRAP}>
        <h2 className="font-code text-2xl leading-snug font-semibold text-balance text-white sm:text-3xl">
          The takeaways
        </h2>
        <ul className="mt-8 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
          {items.map((t) => (
            <li
              key={t}
              className="flex gap-x-3 text-lg leading-8 text-white/90"
            >
              <CheckCircleIcon
                aria-hidden="true"
                className="mt-1.5 size-5 shrink-0 text-amber-300"
              />
              {t}
            </li>
          ))}
        </ul>
        <div className="relative isolate mt-12 flex flex-col gap-6 overflow-hidden rounded-3xl bg-white p-6 shadow-2xl ring-1 shadow-black/20 ring-white/30 sm:flex-row sm:items-center sm:justify-between sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="absolute -right-16 -bottom-20 -z-10 h-56 w-56 rounded-full bg-amber-200/40 blur-3xl"
          />
          <div className="flex items-start gap-x-5">
            <span className="bg-gradient-brand flex size-12 shrink-0 items-center justify-center rounded-2xl shadow-md">
              <MagnifyingGlassIcon
                aria-hidden="true"
                className="size-6 text-amber-300"
              />
            </span>
            <div>
              <p className="font-code text-xl font-semibold text-gray-900 sm:text-2xl">
                Want to know which of your pages AI cites?
              </p>
              <p className="mt-2 text-base text-gray-600">{ctaText}</p>
            </div>
          </div>
          <a
            href="#book-a-call"
            className="shrink-0 self-start rounded-md bg-amber-400 px-6 py-3.5 text-base font-semibold text-gray-900 shadow-lg shadow-amber-900/20 transition hover:bg-amber-300 sm:self-auto"
          >
            Book a Discovery Call
          </a>
        </div>
      </div>
    </section>
    <BookCall />
  </>
)

// The page frame: chart animation styles, then the article's sections
export const ArticleShell = ({ children }: { children: ReactNode }) => (
  <article>
    <ChartMotion />
    {children}
  </article>
)
