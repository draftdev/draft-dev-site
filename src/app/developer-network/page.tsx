import { logos } from '@/components/media/logo-strip'
import {
  ArrowPathIcon,
  ArrowTopRightOnSquareIcon,
  BanknotesIcon,
  CheckIcon,
  GlobeAltIcon,
  HandRaisedIcon,
  LinkIcon,
  RocketLaunchIcon,
  UserIcon,
} from '@heroicons/react/24/outline'
import type { Metadata } from 'next'
import Image from 'next/image'

const title = 'Draft.dev Developer Network: Get Paid to Share Content'
const description =
  'Join the Draft.dev developer network. Get technical articles and launches from developer tool companies, share the ones you like and get paid for each one.'

export const metadata: Metadata = {
  metadataBase: new URL('https://draft.dev'),
  title,
  description,
  authors: [{ name: 'Draft.dev Team', url: 'https://draft.dev/about' }],
  openGraph: {
    type: 'website',
    url: 'https://draft.dev/developer-network',
    siteName: 'Draft.dev',
    locale: 'en_US',
    title,
    description,
    images: [
      {
        url: '/draft/og/main_og_draft_dev.jpg',
        width: 1200,
        height: 630,
        alt: 'Draft.dev Developer Network',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/draft/og/main_og_draft_dev.jpg'],
    creator: '@draftdev',
    site: '@draftdev',
  },
  alternates: { canonical: 'https://draft.dev/developer-network' },
  robots: { index: true, follow: true },
}

const companies = [
  'Cloudflare',
  'Auth0 by Okta',
  'Supabase',
  'Docker',
  'JetBrains',
  'Redpanda',
].map((alt) => logos.find((l) => l.alt === alt)!)

const steps = [
  {
    title: 'Join',
    body: 'Tell us where you post and what you work with.',
  },
  {
    title: 'Get invited',
    body: 'When a piece matches your stack, we send it with a short brief.',
  },
  {
    title: 'Share it your way',
    body: 'Post, comment or write a take in your own words. Send us the link.',
  },
  {
    title: 'Get paid',
    body: 'We pay you for each distribution you take part in.',
  },
]

const perks = [
  {
    icon: BanknotesIcon,
    title: 'Paid for every share',
    body: '$15 to $50 per distribution, depending on where you post.',
  },
  {
    icon: RocketLaunchIcon,
    title: 'Early access',
    body: 'See new tools and features before most people.',
  },
  {
    icon: HandRaisedIcon,
    title: 'Your choice',
    body: "Share only the pieces you want. There's no minimum.",
  },
  {
    icon: ArrowPathIcon,
    title: 'Fair rotation',
    body: 'Invites rotate across the network, so new members get picked too.',
  },
]

const lookingFor = [
  'Working developers, DevOps and data engineers.',
  'Anyone who writes or posts about software.',
  'An active profile on LinkedIn, X, Reddit, DEV, Hashnode, Medium or Hacker News.',
  "A real following. It doesn't need to be big.",
]

const rules = [
  "Share only what you'd genuinely recommend.",
  'Write in your own words. Never copy-paste the same post.',
  'Mark paid posts as sponsored where the platform asks.',
  'No vote rings or fake engagement, anywhere.',
]

const faqs = [
  {
    q: 'How much can I earn?',
    a: '$15 to $50 per distribution, depending on the platforms you post on. You choose how many you take part in.',
  },
  {
    q: 'How do I get paid?',
    a: "Through Wise, after each distribution. If Wise doesn't work in your country, tell us and we'll find another way.",
  },
  {
    q: 'How often will I hear from you?',
    a: 'Only when a piece matches what you work with. It could be once or twice a month.',
  },
  {
    q: 'Can I say no?',
    a: "Yes, any time. There's no penalty for skipping.",
  },
]

// Shown beside the sign-up form
// Applications are collected in this Airtable form
const FORM_URL = 'https://airtable.com/appCks77HXVuAfXOd/pagMexnLVkuJhMZXA/form'

// What the Airtable form asks for, so nothing catches people off guard
const youNeed = [
  { icon: UserIcon, title: 'About you', body: 'Name, email and country' },
  {
    icon: LinkIcon,
    title: 'Your LinkedIn',
    body: 'Profile link and follower count',
  },
  {
    icon: GlobeAltIcon,
    title: 'Other platforms',
    body: 'e.g. dev.to/yourname, 450 followers',
  },
]

const nextSteps = [
  {
    title: 'We review your profile',
    body: 'Every application, within a week.',
  },
  {
    title: 'You get your first invite',
    body: 'When a piece matches your stack.',
  },
  { title: 'You share & get paid', body: '$15 to $50 per share, via Wise.' },
]

// mt-0 drops the 16px top margin built into the heading style, so each
// section has the same space above its heading as below its content
const heading =
  'subheader-mobile-gradient sm:subheader-gradient mt-0 text-balance sm:mt-0'
const card = 'rounded-2xl bg-white shadow-sm ring-1 ring-[#5e5285]/10'

// A sample invite, built on a real tutorial we wrote for JetBrains.
// Illustration only: nothing here is clickable.
function ExampleInvite() {
  return (
    <figure className="mx-auto w-full max-w-md">
      <figcaption className="mb-3 text-sm font-semibold text-white/80">
        What an invite looks like
      </figcaption>
      <div
        aria-hidden="true"
        className="rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-black/5 sm:p-7"
      >
        <div className="flex items-center justify-between">
          <Image
            src="/media/logos/jetbrains-logo.svg"
            alt=""
            width={160}
            height={48}
            className="h-6 w-auto brightness-0"
          />
          <p className="flex items-center gap-2 text-sm font-semibold text-gray-900">
            <span className="size-2 rounded-full bg-amber-400" />
            New invite
          </p>
        </div>
        <p className="mt-5 text-sm text-gray-500">Tutorial</p>
        <p className="font-code mt-1 text-xl/snug font-semibold text-gray-900">
          Automate Your React App Deployment with TeamCity
        </p>
        <dl className="mt-5 space-y-2.5 border-t border-gray-100 pt-5 text-sm">
          {[
            ['Why you got it', 'You work with React'],
            ['Share it on', 'LinkedIn or X, in your own words'],
            ['You earn', '$35, paid via Wise'],
          ].map(([term, value]) => (
            <div key={term} className="flex justify-between gap-4">
              <dt className="text-gray-500">{term}</dt>
              <dd className="text-right font-medium text-gray-900">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 grid grid-cols-2 gap-3 text-center text-sm font-semibold">
          <span className="rounded-md bg-amber-400 py-2.5 text-gray-900">
            Share it
          </span>
          <span className="rounded-md py-2.5 text-gray-600 ring-1 ring-gray-200">
            Skip
          </span>
        </div>
      </div>
    </figure>
  )
}

export default function DeveloperNetwork() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-brand relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-40 -right-40 -z-10 size-[32rem] rounded-full bg-amber-300/15 blur-3xl"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-10 sm:py-12 lg:grid-cols-[7fr_5fr] lg:px-8 lg:py-16">
          <div>
            <h1 className="font-code text-3xl/tight font-semibold text-balance text-white sm:text-[2.25rem]/tight lg:text-[2.85rem]/tight">
              Get Paid to Share Developer Content You&apos;d Actually Read
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-pretty text-gray-100">
              We send you tutorials and launches from developer tool companies.
              Share the ones you like on your own channels and get paid for each
              one.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-amber-400 px-5 py-3 text-base font-semibold text-gray-900 shadow-sm transition hover:bg-amber-300"
              >
                Join the Network
                <ArrowTopRightOnSquareIcon className="size-4" strokeWidth={2} />
              </a>
              <p className="text-sm text-white/80">
                Free to join. Skip any invite.
              </p>
            </div>
          </div>
          {/* Desktop only, so the hero stays short on phones and tablets */}
          <div className="hidden lg:block">
            <ExampleInvite />
          </div>
        </div>
      </section>

      {/* What it is */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <h2 className={heading}>What the Network Is</h2>
            <p className="mt-4 text-lg/8 text-pretty text-gray-700">
              Draft.dev works with developer tool companies like Cloudflare,
              Auth0 and Supabase. When they publish a tutorial or launch
              something new, we invite developers whose stack matches to read it
              and share it with their audience.
            </p>
            <p className="mt-4 text-lg/8 text-pretty text-gray-700">
              You only share what&apos;s relevant to you, and never anything you
              wouldn&apos;t recommend.
            </p>
          </div>
          <ul
            role="list"
            className="grid grid-cols-2 gap-4 sm:grid-cols-3"
            aria-label="Companies we work with"
          >
            {companies.map((l) => (
              <li
                key={l.alt}
                className={`${card} flex h-24 items-center justify-center px-6`}
              >
                <Image
                  src={l.src}
                  alt={l.alt}
                  width={160}
                  height={48}
                  className={`w-auto max-w-full object-contain opacity-60 brightness-0 ${l.size ?? 'h-8 sm:h-10'}`}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#f4f1f8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className={`${heading} text-center`}>How It Works</h2>
          <ol
            role="list"
            className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
          >
            {steps.map((s, i) => (
              <li
                key={s.title}
                className={`${card} flex gap-4 p-5 sm:block sm:p-6`}
              >
                <span className="bg-gradient-brand font-code flex size-10 flex-none items-center justify-center rounded-full text-lg font-semibold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 sm:mt-5">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-base/7 text-pretty text-gray-600 sm:mt-2">
                    {s.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why developers join */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className={`${heading} text-center`}>Why Developers Join</h2>
          <ul
            role="list"
            className="mt-8 grid grid-cols-1 gap-x-8 gap-y-8 sm:mt-10 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4"
          >
            {perks.map((p) => (
              <li key={p.title} className="flex gap-4 sm:block">
                <span className="flex size-12 flex-none items-center justify-center rounded-xl bg-[#f4f1f8]">
                  <p.icon className="size-6 text-[#5e5285]" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 sm:mt-5">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-base/7 text-pretty text-gray-600 sm:mt-2">
                    {p.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who + rules */}
      <section className="bg-[#f4f1f8] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 lg:grid-cols-2 lg:px-8">
          {[
            { title: "Who We're Looking For", items: lookingFor },
            { title: 'Our Rules', items: rules },
          ].map((block) => (
            <div key={block.title} className={`${card} p-6 sm:p-10`}>
              <h2 className="font-code text-xl font-semibold text-balance text-gray-900 sm:text-2xl">
                {block.title}
              </h2>
              <ul role="list" className="mt-6 space-y-4">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-base/7 text-gray-700"
                  >
                    <CheckIcon
                      className="mt-1 size-5 flex-none text-[#5e5285]"
                      strokeWidth={2.5}
                    />
                    <span className="text-pretty">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className={`${heading} text-center`}>Questions Developers Ask</h2>
          <dl className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt className="text-lg font-semibold text-balance text-gray-900">
                  {f.q}
                </dt>
                <dd className="mt-2 text-base/7 text-pretty text-gray-600">
                  {f.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Sign-up */}
      <section id="join" className="scroll-mt-20 bg-[#f4f1f8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-[#5e5285]/10 lg:grid-cols-[5fr_7fr]">
            <div className="bg-gradient-brand relative isolate flex flex-col justify-center overflow-hidden p-6 text-white sm:p-10">
              <div
                aria-hidden="true"
                className="absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-amber-300/20 blur-3xl"
              />
              <h2 className="font-code text-3xl/tight font-semibold text-balance sm:text-4xl/tight">
                Join 7,000+ Developers
              </h2>
              <p className="mt-3 text-lg text-pretty text-gray-100">
                Takes 2 minutes. Free to join.
              </p>
              <p className="mt-6 border-t border-white/15 pt-6 text-sm font-semibold text-white/80 sm:mt-8 sm:pt-8">
                What happens next
              </p>
              <ol role="list" className="mt-4 space-y-4 sm:mt-5 sm:space-y-6">
                {nextSteps.map((step, i) => (
                  <li key={step.title} className="relative flex gap-4">
                    {/* Line linking each step to the next */}
                    {i < nextSteps.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute top-9 -bottom-4 left-4 w-px bg-white/20 sm:bottom-[-1.5rem]"
                      />
                    )}
                    <span className="font-code flex size-8 flex-none items-center justify-center rounded-full bg-amber-300 text-sm font-semibold text-gray-900">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold">{step.title}</p>
                      <p className="mt-0.5 text-sm text-pretty text-white/75">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <p className="text-primary text-sm font-semibold">
                Apply in 2 minutes
              </p>
              <h3 className="font-code mt-2 text-2xl font-semibold text-gray-900">
                What You&apos;ll Need
              </h3>
              <ul
                role="list"
                className="mt-6 divide-y divide-gray-100 rounded-2xl ring-1 ring-gray-200"
              >
                {youNeed.map((item) => (
                  <li key={item.title} className="flex items-center gap-4 p-4">
                    <span className="flex size-11 flex-none items-center justify-center rounded-xl bg-[#f4f1f8]">
                      <item.icon className="size-5 text-[#5e5285]" />
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {item.title}
                      </p>
                      <p className="text-sm text-pretty text-gray-600">
                        {item.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <a
                href={FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-amber-400 px-5 py-3 text-base font-semibold text-gray-900 shadow-sm transition hover:bg-amber-300"
              >
                Join the Network
                <ArrowTopRightOnSquareIcon className="size-4" strokeWidth={2} />
              </a>
              <p className="mt-3 text-center text-sm text-balance text-gray-500">
                Opens our application form in a new tab.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
