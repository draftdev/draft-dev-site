import FAQ from '@/components/global/faq'
import { Logo, logos } from '@/components/media/logo-strip'
import { testimonials } from '@/components/media/testimonials/testimonials-group'
import BookingTabs from '@/components/page-components/call/booking-tabs'
import type { Metadata } from 'next'
import Image from 'next/image'
import mushfiq from '/public/draft/team/mushfiq_sarker_draft_dev.jpg'
import henry from '/public/media/testimonials-sm/henry_poydar_steady_draft_dev.jpg'

const description =
  'Book a 30-minute discovery call. Tell us about your product and audience, and we will show you what we would publish first and why.'

export const metadata: Metadata = {
  metadataBase: new URL('https://draft.dev'),
  title: 'Book a Discovery Call - Draft.dev',
  description,
  authors: [{ name: 'Draft.dev Team', url: 'https://draft.dev/about' }],
  openGraph: {
    type: 'website',
    url: 'https://draft.dev/call',
    siteName: 'Draft.dev',
    locale: 'en_US',
    title: 'Book a Discovery Call - Draft.dev',
    description,
    images: [
      {
        url: '/draft/og/call_og_draft_dev.jpg',
        width: 1200,
        height: 630,
        alt: 'Book a Discovery Call with Draft.dev',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Book a Discovery Call - Draft.dev',
    description,
    images: ['/draft/og/call_og_draft_dev.jpg'],
    creator: '@draftdev',
    site: '@draftdev',
  },
  alternates: { canonical: 'https://draft.dev/call' },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

const stats = [
  ['300+', 'Subject matter experts'],
  ['100+', 'Clients'],
  ['3,000+', 'Content pieces published'],
  ['7,000+', 'Developers in our network'],
]

// One row of client logos, in this order
const clientLogos = [
  'Docker',
  'Cloudflare',
  'JetBrains',
  'Supabase',
  'Redpanda',
  'HP',
].map((name) => logos.find((l) => l.alt === name)!)

// Three short, results-led quotes from the shared testimonial list
const quotes = ['fabric', 'Gusto', 'CloudForecast'].map(
  (company) => testimonials.find((t) => t.author.company === company)!,
)

// Stats and logos. Shown in the left panel on desktop and under the booking
// card on mobile, so phones reach the calendar first.
function Proof({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/15 pt-8">
        {stats.map(([value, label]) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="mt-1 text-sm text-white/75">{label}</dt>
            <dd className="font-code text-3xl font-semibold text-white">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 border-t border-white/15 pt-8">
        <p className="text-sm font-semibold text-white">
          Trusted by 100+ DevTool &amp; AI companies
        </p>
        <ul
          role="list"
          className="mt-6 grid grid-cols-3 items-center gap-x-6 gap-y-8"
        >
          {clientLogos.map((logo) => (
            <li key={logo.alt} className="flex items-center justify-center">
              <Logo {...logo} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Call() {
  return (
    <>
      <section className="bg-[#f4f1f8] py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* One split card: the pitch on the left, booking on the right */}
          <div
            id="book"
            className="group grid scroll-mt-24 overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-[#5e5285]/10 lg:grid-cols-[5fr_7fr]"
          >
            <div className="bg-gradient-brand relative isolate overflow-hidden p-6 text-white sm:p-10">
              <div
                aria-hidden="true"
                className="absolute -top-24 -right-24 -z-10 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl"
              />
              <h1 className="font-code text-3xl/tight font-semibold text-balance sm:text-[2.85rem]/tight lg:text-[2.1rem]/tight xl:text-[2.5rem]/tight">
                Book a Discovery Call
              </h1>
              <p className="mt-3 text-lg text-pretty text-gray-100">
                Tell us about your product and audience. We&apos;ll show you
                what we&apos;d publish first and why.
              </p>
              <div className="mt-8 flex items-center gap-x-3">
                <Image
                  src={mushfiq}
                  alt="Mushfiq Sarker"
                  width={96}
                  height={96}
                  className="size-12 rounded-full object-cover ring-2 ring-white/30"
                />
                <div>
                  <p className="font-semibold">
                    30 minutes with Mushfiq Sarker
                  </p>
                  <p className="text-sm text-white/75">CEO, Draft.dev</p>
                </div>
              </div>
              <Proof className="mt-10 hidden lg:block" />
              {/* The message form makes the card taller, so a client quote fills the space */}
              <figure className="mt-8 hidden border-t border-white/15 pt-8 lg:group-has-[[data-tab=message]]:block">
                <blockquote className="text-lg/8 text-pretty text-white">
                  &ldquo;They have helped us double our audience, attract more
                  trial users, and increase our trial conversion rate.&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-x-3">
                  <Image
                    src={henry}
                    alt="Henry Poydar"
                    width={80}
                    height={80}
                    className="size-10 rounded-full object-cover ring-2 ring-white/30"
                  />
                  <div>
                    <p className="text-sm font-semibold">Henry Poydar</p>
                    <p className="text-sm text-white/75">
                      Founder &amp; CEO, Status Hero
                    </p>
                  </div>
                </figcaption>
              </figure>
            </div>

            <div className="p-6 sm:p-10">
              <BookingTabs />
            </div>
          </div>

          {/* Mobile and tablet: proof after the booking card */}
          <div className="bg-gradient-brand mt-4 rounded-3xl p-6 sm:p-10 lg:hidden">
            <Proof className="[&>dl]:border-t-0 [&>dl]:pt-0" />
          </div>

          {/* Client quotes */}
          <h2 className="subheader-mobile-gradient sm:subheader-gradient mt-12 text-center text-balance sm:mt-16">
            What Our 100+ Clients Say
          </h2>
          <ul
            role="list"
            className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3"
          >
            {quotes.map((t) => (
              <li key={t.author.company} className="flex">
                <figure className="flex w-full flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-[#5e5285]/10 sm:p-8">
                  <blockquote className="text-base/7 text-pretty text-gray-700">
                    &ldquo;{t.body}&rdquo;
                  </blockquote>
                  <figcaption className="mt-auto flex items-center gap-x-3 pt-6">
                    <Image
                      src={t.author.imageUrl}
                      alt={t.author.name}
                      width={80}
                      height={80}
                      className="size-10 rounded-full object-cover"
                    />
                    <div className="text-sm">
                      <p className="font-semibold text-gray-900">
                        {t.author.name}
                      </p>
                      <p className="text-gray-500">{t.author.company}</p>
                    </div>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Standard questions; "Book a discovery call" jumps up to the booking card */}
      <FAQ
        className="py-12 sm:py-16 max-sm:[&>div]:px-4"
        title="Common Questions We Get Asked"
        headingClassName="subheader-mobile-gradient sm:subheader-gradient"
        masonry
        callHref="#book"
      />
    </>
  )
}
