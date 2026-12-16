import { LogoGrid, LogoMarquee } from '@/components/media/logo-strip'
import {
  BookOpenIcon,
  ChartBarIcon,
  NewspaperIcon,
} from '@heroicons/react/24/outline'
import Image from 'next/image'
import Link from 'next/link'
import { latestIssue, pastIssues } from './issues'
import LatestIssue from './latest-issue'
import SubscribeForm from './subscribe-form'
import dawn from '/public/media/testimonials-sm/dawn_parzych_shorebird_draft_dev.jpg'
import ravi from '/public/media/testimonials-sm/ravi_dehar_gusto_draft_dev.jpg'

// Sections of /newsletter, styled like the service pages: gradient headings,
// white cards on lavender, one amber button style.

type Icon = typeof NewspaperIcon

const sectionTitle = 'subheader-mobile-gradient sm:subheader-gradient'
const sectionIntro =
  'mx-auto mt-4 max-w-2xl text-center text-lg text-balance text-gray-600'
const card = 'rounded-2xl bg-white shadow-sm ring-1 ring-[#5e5285]/10'
const iconTile =
  'bg-gradient-brand flex size-12 shrink-0 items-center justify-center rounded-xl text-white shadow-md'
const bigNumber = 'bg-gradient-brand text-gradient font-code font-semibold'

/* 1. Hero ---------------------------------------------------------------- */

export function NewsletterHero() {
  return (
    <section className="bg-gradient-brand relative isolate overflow-hidden py-12 sm:py-16">
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-32 -z-10 h-96 w-96 rounded-full bg-amber-300/20 blur-3xl"
      />
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10 lg:px-8 xl:grid-cols-[minmax(0,1fr)_400px] xl:gap-16">
        <div>
          <p className="text-sm font-semibold text-amber-300">
            DevTool Content Weekly
          </p>
          <h1 className="font-code mt-4 text-3xl/tight font-semibold text-balance text-white sm:text-[2.85rem]/tight lg:text-[2.5rem]/tight xl:text-5xl/tight">
            The Weekly Briefing on Developer Marketing and AI Search
          </h1>
          <p className="mt-4 max-w-xl text-lg text-gray-100">
            Every Thursday, get the news that matters for marketing to
            developers, what to do about it, and one real result from a
            developer tool campaign.
          </p>
          <div className="mt-8">
            <SubscribeForm tone="dark" />
          </div>
        </div>

        <IssueCard />
      </div>
    </section>
  )
}

// A small copy of the latest issue's masthead, so visitors see the product
function IssueCard() {
  return (
    <div className="rounded-3xl bg-white/10 p-2 ring-1 ring-white/20 xl:p-3">
      <div className="rounded-2xl bg-white p-6 shadow-2xl">
        <p className="text-primary text-sm font-semibold">
          Issue #{latestIssue.number} · {latestIssue.date}
        </p>
        <p className="font-code mt-1 text-xl font-semibold text-gray-900">
          DevTool Content Weekly
        </p>
        <p className="mt-5 text-sm font-semibold text-gray-900">
          In this issue
        </p>
        <ol className="mt-3 space-y-2.5">
          {latestIssue.headlines.map((h, i) => (
            <li
              key={h}
              className="flex gap-x-3 rounded-lg bg-[#f4f1f8] px-3 py-2 text-sm text-gray-700"
            >
              <span className="font-code text-primary font-semibold">
                {String(i + 1).padStart(2, '0')}
              </span>
              {h}
            </li>
          ))}
        </ol>
        <div className="mt-5 flex items-center gap-x-3 border-t border-[#5e5285]/10 pt-4">
          <Image
            src="/draft/team/mushfiq_sarker_draft_dev.jpg"
            alt="Mushfiq Sarker"
            width={80}
            height={80}
            className="size-10 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-semibold text-gray-900">
              Written by Mushfiq Sarker
            </p>
            <p className="text-sm text-gray-600">CEO, Draft.dev</p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* 2. What's in every issue ----------------------------------------------- */

const parts: {
  title: string
  body: string
  Icon: Icon
  example: string
}[] = [
  {
    title: '4 or 5 stories, with the takeaway',
    body: 'Top AI search and developer marketing news, and what each means for you.',
    Icon: NewspaperIcon,
    example: 'Search Console now shows AI clicks',
  },
  {
    title: 'One result from the field',
    body: 'A Draft.dev case study: what we published for a developer tool team and what it earned.',
    Icon: ChartBarIcon,
    example: 'Earthly: 346% more blog visitors',
  },
  {
    title: 'One resource',
    body: 'A guide, survey or eBook your team can use the same week.',
    Icon: BookOpenIcon,
    example: 'Developer Marketing Survey',
  },
]

export function WhatYouGet() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className={`${sectionTitle} text-center`}>
          What You Get Every Thursday
        </h2>
        <ul role="list" className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {parts.map(({ title, body, Icon, example }) => (
            <li key={title} className={`${card} flex flex-col p-6`}>
              <div className="flex items-center gap-x-4">
                <span className={iconTile}>
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <h3 className="font-code flex min-h-[2lh] flex-1 items-center text-lg/snug font-semibold text-balance text-gray-900">
                  {title}
                </h3>
              </div>
              <p className="mt-4 min-h-[2lh] text-base text-pretty text-gray-600">
                {body}
              </p>
              {/* A real example from the latest issue */}
              <div className="mt-auto pt-6">
                <div className="rounded-xl bg-[#f4f1f8] px-4 py-3">
                  <p className="text-primary text-sm font-semibold">
                    From Issue #{latestIssue.number}
                  </p>
                  <p className="font-code mt-1 text-sm font-semibold text-pretty text-gray-900 lg:max-xl:min-h-[2lh]">
                    {example}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* 3. A sample issue, then the ones before it ------------------------------ */

export function SampleIssue() {
  return (
    <section
      id="latest-issue"
      className="scroll-mt-24 bg-[#f4f1f8] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className={`${sectionTitle} text-center`}>See a Recent Issue</h2>
        <p className={sectionIntro}>
          The stories from Issue #{latestIssue.number}, sent {latestIssue.date}.
        </p>
        <div className="mt-8">
          <LatestIssue />
        </div>

        <h3 className="font-code mt-12 text-center text-xl font-semibold text-gray-900 sm:mt-16">
          Earlier issues
        </h3>
        <ul
          role="list"
          className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
        >
          {pastIssues.map((issue) => (
            <li key={issue.number} className={`${card} flex flex-col p-6`}>
              <div className="flex items-center justify-between text-sm">
                <span className="text-primary font-semibold">
                  Issue #{issue.number}
                </span>
                <span className="text-gray-600">{issue.date}</span>
              </div>
              <p className={`${bigNumber} mt-4 text-4xl`}>{issue.stat}</p>
              <p className="mt-1 text-sm text-balance text-gray-600 xl:min-h-[2lh]">
                {issue.statCaption}
              </p>
              <ol className="mt-5 space-y-2 border-t border-[#5e5285]/10 pt-5">
                {issue.headlines.map((h, i) => (
                  <li key={h} className="flex gap-x-3 text-sm text-gray-700">
                    <span className="font-code font-semibold text-gray-400">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="truncate">{h}</span>
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* 4. AEO Findings hook --------------------------------------------------- */

// Findings already shared in past issues. Each card shows the comparison
// behind its number as two bars: the muted bar is the baseline, the
// gradient bar is the finding.
const findings: {
  stat: string
  caption: string
  source: string
  issue: string
  bars: { label: string; value: number; display: string }[]
}[] = [
  {
    stat: '3.5x',
    caption: 'more AI answers cited one of our clients in 7 months',
    source: 'Draft.dev case study',
    issue: 'Issue #5',
    bars: [
      { label: 'Before', value: 1.5, display: '1.5%' },
      { label: 'After our articles', value: 5.2, display: '5.2%' },
    ],
  },
  {
    stat: '37% vs 12%',
    caption: 'how often AI tools found a brand vs. recommended it',
    source: 'Focus Digital study',
    issue: 'Issue #5',
    bars: [
      { label: 'Found', value: 37, display: '37%' },
      { label: 'Recommended', value: 12, display: '12%' },
    ],
  },
  {
    stat: '6.4–9.4%',
    caption: "of pages ChatGPT cited also ranked in Google's results",
    source: 'Research preprint',
    issue: 'Issue #1',
    bars: [
      { label: 'Cited by ChatGPT', value: 100, display: '100%' },
      { label: 'Also ranked on Google', value: 9.4, display: '6.4–9.4%' },
    ],
  },
]

export function ResearchHook() {
  return (
    <section className="relative isolate overflow-hidden bg-white py-12 sm:py-16">
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -z-10 h-96 w-[48rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f4f1f8] blur-3xl"
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className={`${sectionTitle} text-center`}>
          AI Search Findings From Recent Issues
        </h2>
        <p className="mx-auto mt-4 max-w-4xl text-center text-lg text-balance text-gray-600">
          How ChatGPT and Google's AI choose what to cite. Subscribers get each
          new finding first.
        </p>
        <ul
          role="list"
          className="mx-auto mt-8 grid max-w-xl grid-cols-1 gap-5 lg:max-w-none lg:grid-cols-3"
        >
          {findings.map((f) => {
            const max = Math.max(...f.bars.map((b) => b.value))
            return (
              <li
                key={f.stat}
                className={`${card} relative flex flex-col overflow-hidden p-6`}
              >
                <div
                  aria-hidden="true"
                  className="bg-gradient-brand absolute inset-x-0 top-0 h-1"
                />
                <div className="flex items-center justify-between gap-x-3 text-sm">
                  <span className="text-primary rounded-full bg-[#f4f1f8] px-3 py-1 font-semibold">
                    {f.source}
                  </span>
                  <span className="text-gray-600">{f.issue}</span>
                </div>
                <p className={`${bigNumber} mt-5 text-4xl xl:text-5xl`}>
                  {f.stat}
                </p>
                <p className="mt-2 min-h-[2lh] text-base text-pretty text-gray-600">
                  {f.caption}
                </p>
                <dl className="mt-auto space-y-3 pt-6">
                  {f.bars.map((b, i) => (
                    <div key={b.label}>
                      <div className="flex items-baseline justify-between text-sm">
                        <dt className="text-gray-600">{b.label}</dt>
                        <dd className="font-code font-semibold text-gray-900">
                          {b.display}
                        </dd>
                      </div>
                      <div className="mt-1.5 h-2.5 rounded-full bg-[#f4f1f8]">
                        <div
                          className={`h-full rounded-full ${i === 0 ? 'bg-[#c9bfdc]' : 'bg-gradient-brand'}`}
                          style={{
                            width: `${Math.max((b.value / max) * 100, 4)}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </dl>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* 5. Who reads it -------------------------------------------------------- */

const quotes = [
  {
    body: 'Draft.dev really accelerated our developer-focused marketing efforts. They really helped us build a competitive advantage as a developer-friendly platform without pulling away our internal technical teams to write that content.',
    name: 'Ravi Dehar',
    company: 'Gusto',
    image: ravi,
  },
  {
    body: 'Having previously worked with draft.dev, I reached out to them within weeks of starting to help us accelerate our content creation. Our first pieces were published within weeks and ranked within the first month.',
    name: 'Dawn Parzych',
    company: 'Shorebird',
    image: dawn,
  },
]

export function Readers() {
  return (
    <section className="bg-gradient-brand relative isolate overflow-hidden py-12 sm:py-16">
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-32 -z-10 h-96 w-96 rounded-full bg-amber-300/15 blur-3xl"
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="subheader-mobile-light sm:subheader-light text-center md:text-2xl! md:whitespace-nowrap lg:text-[2rem]! xl:text-[2.6rem]!">
          Read by Teams at Developer Tool and AI Companies
        </h2>
        <LogoGrid className="mt-8" />
        <LogoMarquee className="mt-8" />

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {quotes.map((q) => (
            <figure
              key={q.name}
              className="flex flex-col rounded-2xl bg-white/10 p-6 ring-1 ring-white/20 sm:p-8"
            >
              <blockquote className="flex-1 text-base/7 text-pretty text-white">
                <p>&quot;{q.body}&quot;</p>
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-x-4 border-t border-white/15 pt-5">
                <Image
                  src={q.image}
                  alt={q.name}
                  width={88}
                  height={88}
                  className="size-11 rounded-full object-cover ring-2 ring-white/30"
                />
                <div>
                  <p className="font-semibold text-white">{q.name}</p>
                  <p className="text-sm text-white/75">{q.company}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 8. Closing signup ------------------------------------------------------ */

export function ClosingSignup() {
  return (
    <section className="bg-[#f4f1f8] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
        <h2 className={sectionTitle}>Get Next Thursday&apos;s Issue</h2>
        <p className={sectionIntro}>
          One email every Thursday, written by Mushfiq Sarker, CEO of Draft.dev.
        </p>
        <div className="mt-8 flex w-full justify-center text-left">
          <SubscribeForm />
        </div>
        <p className="mx-auto mt-10 w-fit border-t border-[#5e5285]/15 pt-6 text-sm text-gray-600">
          Want help with your own developer marketing?{' '}
          <Link
            href="/call"
            className="text-primary font-semibold hover:underline"
          >
            Book a discovery call <span aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </section>
  )
}
