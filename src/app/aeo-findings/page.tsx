import { aeoArticles } from '@/components/page-components/aeo-findings/data'
import { ArrowRightIcon } from '@heroicons/react/24/outline'
import dayjs from 'dayjs'
import type { Metadata } from 'next'
import Link from 'next/link'

const title = 'AEO Findings: What AI Assistants Cite | Draft.dev'
const description =
  'Data-driven findings on which content ChatGPT, Claude, Perplexity and Google AI Overviews cite, from our own pages and client data.'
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
          {aeoArticles.map((a) => (
            <Link
              key={a.slug}
              href={`/aeo-findings/${a.slug}`}
              className="group flex flex-col rounded-3xl bg-white p-7 shadow-sm ring-1 ring-[#5e5285]/10 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <p className="font-code bg-gradient-brand text-gradient text-5xl font-semibold">
                {a.teaser.value}
              </p>
              <p className="mt-2 text-base text-gray-600">{a.teaser.label}</p>
              <h2 className="font-code text-secondary mt-6 text-xl font-semibold">
                {a.h1}
              </h2>
              <p className="mt-auto flex items-center justify-between pt-6 text-sm">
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
