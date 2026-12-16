import TestimonialSlider from '@/components/media/case-studies/testimonial-slider'
import {
  ArrowPathRoundedSquareIcon,
  ArrowRightIcon,
  ChatBubbleLeftRightIcon,
  FireIcon,
  NewspaperIcon,
  ShareIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline'
import Link from 'next/link'

// Page-specific sections of /content-distribution. Hero, case study, FAQ and
// booking use the shared service page components.

type Icon = typeof ArrowRightIcon

// One style per text role, so every section reads the same
const sectionTitle = 'subheader-mobile-gradient sm:subheader-gradient'
const card = 'rounded-2xl bg-white shadow-sm ring-1 ring-[#5e5285]/10'
const iconTile =
  'bg-gradient-brand flex size-12 shrink-0 items-center justify-center rounded-xl text-white shadow-md'
const bigNumber = 'bg-gradient-brand text-gradient font-code font-semibold'
const chip =
  'rounded-full bg-[#f4f1f8] px-3 py-1 text-sm font-medium text-primary'

/* 3. Channels ------------------------------------------------------------ */

type Channel = {
  title: string
  description: string
  examples: string[]
  Icon: Icon
  link?: { text: string; href: string }
}

// Six cards, three per row. Every card has the same parts, so rows match.
const channels: Channel[] = [
  {
    title: 'Developer network',
    description:
      '7,000+ working developers share your content with their followers.',
    examples: ['LinkedIn', 'X', 'DEV'],
    Icon: UserGroupIcon,
    link: {
      text: 'Influencer Distribution',
      href: '/influencer-distribution-for-devtools',
    },
  },
  {
    title: 'Sponsored newsletters',
    description: 'Sponsored placements, booked and managed for you.',
    examples: ['TLDR', 'Changelog'],
    Icon: NewspaperIcon,
    link: {
      text: 'Paid Sponsorships',
      href: '/paid-sponsorships-for-devtools',
    },
  },
  {
    title: 'Reddit',
    description: 'Helpful posts from people who know the rules.',
    examples: ['r/devops', 'r/webdev'],
    Icon: ChatBubbleLeftRightIcon,
    link: { text: 'Reddit Marketing', href: '/reddit-marketing-for-devtools' },
  },
  {
    title: 'Hacker News',
    description: 'Posts timed and written the way HN readers expect.',
    examples: ['Show HN', 'Launch HN'],
    Icon: FireIcon,
  },
  {
    title: 'Syndication',
    description: 'Your articles, adapted per site, with canonical links.',
    examples: ['DEV', 'Hashnode', 'Medium'],
    Icon: ArrowPathRoundedSquareIcon,
  },
  {
    title: 'Organic social',
    description: 'LinkedIn and X posts written for developers, not marketers.',
    examples: ['LinkedIn', 'X'],
    Icon: ShareIcon,
  },
]

export function Channels() {
  return (
    <section
      id="channels"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[#f4f1f8] py-12 sm:py-16"
    >
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 -z-10 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl"
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className={`${sectionTitle} text-center`}>
          Every Channel Developers Use, Run by One Team
        </h2>
        <ul
          role="list"
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {channels.map(({ title, description, examples, Icon, link }) => (
            <li
              key={title}
              className={`${card} relative flex flex-col p-6 transition ${
                link ? 'hover:ring-[#5e5285]/30' : ''
              }`}
            >
              {/* Icon beside the title, two lines reserved, so every
                    description in a row starts at the same height */}
              <div className="flex items-center gap-x-4">
                <span className={iconTile}>
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <h3 className="font-code flex min-h-[2lh] flex-1 items-center text-lg/snug font-semibold text-gray-900">
                  {title}
                </h3>
              </div>
              {/* Two lines reserved, so short copy never leaves a row uneven */}
              <p className="mt-4 min-h-[2lh] text-base text-gray-600">
                {description}
              </p>

              {/* Example outlets, pinned to the bottom of every card */}
              <div className="mt-auto flex min-h-15 items-end justify-between gap-3 pt-6">
                <ul role="list" className="flex flex-wrap gap-2">
                  {examples.map((e) => (
                    <li key={e} className={chip}>
                      {e}
                    </li>
                  ))}
                </ul>
                {link && (
                  // The whole card is the link; the arrow shows it
                  <Link
                    href={link.href}
                    className="group text-primary flex size-9 shrink-0 items-center justify-center rounded-full bg-[#f4f1f8] transition before:absolute before:inset-0 before:rounded-2xl hover:bg-amber-400 hover:text-gray-900"
                  >
                    <span className="sr-only">{link.text}</span>
                    <ArrowRightIcon
                      aria-hidden="true"
                      className="size-4 transition group-hover:translate-x-0.5"
                    />
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* 4. How it works -------------------------------------------------------- */

const steps = [
  {
    title: 'Pick the channels',
    body: 'We match each piece to the 2 or 3 channels its readers use.',
  },
  {
    title: 'Adapt the content',
    body: 'Each channel gets its own version, never a copy-paste.',
  },
  {
    title: 'Distribute',
    body: 'We place, post and syndicate, and our network shares it.',
  },
  {
    title: 'Report',
    body: 'Every live link, plus traffic, signups and AI citations.',
  },
]

export function HowItWorks() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className={`${sectionTitle} text-center`}>
          From Published to Seen in Weeks
        </h2>
        <ol className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className={`${card} p-6`}>
              <span className={`${bigNumber} text-4xl`}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="font-code mt-4 text-lg font-semibold text-gray-900">
                {step.title}
              </h3>
              <p className="mt-2 min-h-[2lh] text-base text-gray-600">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* 5. Proof --------------------------------------------------------------- */

// How the network works: three per-piece numbers, then one launch as proof.
// Labels say which is which, so no number reads as a result it isn't.
const proofStats = [
  { value: '7,000+', label: 'Developers in our network' },
  { value: '300–500', label: 'Matched to each piece' },
  { value: '25+', label: 'Shares we aim for per piece' },
  { value: '60+', label: 'Placements for one launch' },
]

export function ProofStats() {
  return (
    <section className="bg-[#f4f1f8] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className={`${sectionTitle} text-center`}>
          How Our Network Spreads Your Content
        </h2>
        <dl className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {proofStats.map((s) => (
            <div
              key={s.value}
              className={`${card} flex flex-col-reverse items-center justify-end p-6 text-center`}
            >
              <dt className="mt-1 text-base text-gray-600">{s.label}</dt>
              <dd className={`${bigNumber} text-4xl xl:text-5xl`}>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* 6. Testimonials -------------------------------------------------------- */

const testimonials = [
  {
    body: 'They have helped us double our audience, attract more trial users, and increase our trial conversion rate.',
    name: 'Henry Poydar',
    company: 'Founder & CEO, Status Hero',
    imageUrl: '/media/testimonials-lg/henry_poydar_steady_draft_dev.jpg',
  },
  {
    body: "It's given us a steadier flow of content, which has helped our brand's visibility, and some of the posts are among the most popular ones we've published.",
    name: 'Rich Burroughs',
    company: 'Developer Advocate, Loft Labs',
    imageUrl: '/media/testimonials-lg/rich_burroughs_loft_labs_draft_dev.jpg',
  },
  {
    body: 'Having previously worked with draft.dev, I reached out to them within weeks of starting to help us accelerate our content creation. Our first pieces were published within weeks and ranked within the first month.',
    name: 'Dawn Parzych',
    company: 'Head of Marketing, Shorebird',
    imageUrl: '/media/testimonials-lg/dawn_parzych_shorebird_draft_dev.jpeg',
  },
]

// Client proof in one white band: this heading, the shared case study card
// (rendered by the page), then the testimonial row
export function ClientsHeading() {
  return (
    <div className="mx-auto max-w-7xl px-6 pt-12 sm:pt-16 lg:px-8">
      <h2 className={`${sectionTitle} text-center`}>What Clients Say</h2>
    </div>
  )
}

export function Testimonials() {
  return (
    <div className="mx-auto max-w-7xl px-6 pt-1 pb-12 sm:pb-16 lg:px-8">
      <TestimonialSlider cards={testimonials} />
    </div>
  )
}
