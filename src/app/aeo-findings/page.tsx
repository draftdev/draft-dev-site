import { aeoArticles } from '@/components/page-components/aeo-findings/data'
import { ArrowRightIcon } from '@heroicons/react/24/outline'
import dayjs from 'dayjs'
import type { Metadata } from 'next'
import Link from 'next/link'

const title = 'AEO Findings: What AI Assistants Cite | Draft.dev'
const description =
  'Data-driven findings on which content AI assistants like ChatGPT, Perplexity and Google AI Overviews cite, from our own pages and client data.'
const url = 'https://draft.dev/aeo-findings'
const image = '/draft/og/aeo_geo_og_draft_dev.jpg'

export const metadata: Metadata = {
  metadataBase: new URL('https://draft.dev'),
  title,
  description,
  openGraph: {
    type: 'website',
    url,
    siteName: 'Draft.dev',
    locale: 'en_US',
    title,
    description,
    images: [{ url: image, width: 1200, height: 630, alt: 'AEO Findings' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [image],
    creator: '@draftdev',
    site: '@draftdev',
  },
  alternates: { canonical: url },
  robots: { index: true, follow: true },
}

export default function AeoFindings() {
  return (
    <div>
      <div className="bg-gradient-brand">
        <div className="mx-auto max-w-7xl px-6 pt-12 pb-14 text-center sm:pt-16 sm:pb-20 lg:px-8">
          <h1 className="font-code sm:header-light text-4xl font-semibold text-white">
            AEO Findings
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90 sm:text-xl">
            Which content AI assistants cite, measured on real pages.
          </p>
        </div>
      </div>

      <section className="bg-[#f4f1f8] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {aeoArticles.map((a, i) => (
            <Link
              key={a.slug}
              href={`/aeo-findings/${a.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-[#5e5285]/10 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              {/* Same card top as the site's case study cards */}
              <div className="bg-gradient-brand relative isolate overflow-hidden px-7 pt-6 pb-7">
                <div
                  aria-hidden="true"
                  className="absolute -top-16 -right-16 -z-10 h-40 w-40 rounded-full bg-amber-300/20 blur-2xl"
                />
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-semibold text-white ring-1 ring-white/20">
                  Report {String(i + 1).padStart(2, '0')}
                </span>
                <p className="font-code mt-4 text-5xl font-semibold text-amber-300">
                  {a.teaser.value}
                </p>
                <p className="mt-2 text-base text-white/85 md:min-h-12">
                  {a.teaser.label}
                </p>
              </div>
              <h2 className="font-code text-secondary px-7 pt-6 text-xl font-semibold">
                {a.h1}
              </h2>
              <p className="mt-auto flex items-center justify-between px-7 pt-6 pb-7 text-sm">
                <time dateTime={a.datePublished} className="text-gray-500">
                  {dayjs(a.datePublished).format('MMM D, YYYY')}
                </time>
                <span className="text-primary inline-flex items-center gap-x-2 font-semibold">
                  Read the findings
                  <ArrowRightIcon
                    aria-hidden="true"
                    className="size-4 transition group-hover:translate-x-1"
                  />
                </span>
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
