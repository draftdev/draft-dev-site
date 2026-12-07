import { LogoGrid, LogoMarquee } from '@/components/media/logo-strip'
import { testimonials } from '@/components/media/testimonials/testimonials-group'
import { ArrowRightIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'
import Link from 'next/link'
import { Fragment } from 'react'
import HeroPhoto from './hero-photo'
import TestimonialSlider from './testimonial-slider'

// Sections of the /case-studies index page, in page order. Styles follow the
// case study pages (hero), the service pages (featured card) and Related
// Services (cards on the lavender band).

type CaseLink = {
  company: string
  title: string
  stat: string
  statLabel: string
  slug: string
}

const featured = {
  title:
    'How Sinch Mailgun Revived Its Developer-First Content Strategy and Achieved 20–45% CTR with Draft.dev',
  dek: 'When internal engineering bandwidth was tight, Draft.dev delivered SME-reviewed tutorials, testing content, and editorial QA—fueling engagement while saving weeks of internal time.',
  image: {
    src: '/media/testimonials-lg/em_sinch_mailgun.jpg',
    alt: 'Em Blitstein',
  },
  href: '/case-studies/sinch-mailgun',
  secondary: {
    text: 'See how we publish within weeks',
    href: '/#how-we-work',
  },
}

// Cards lead with each case study's headline result.
const moreCaseStudies: CaseLink[] = [
  {
    company: 'GPU cloud platform',
    title: 'How a GPU Cloud Platform Got 10x More AI Traffic',
    stat: '10x',
    statLabel: 'AI traffic vs. refreshed legacy pages',
    slug: 'gpu-cloud-platform',
  },
  {
    company: 'Developer API platform',
    title: 'How a Developer API Platform Won 72% of Its AI Citations',
    stat: '72%',
    statLabel: "Of the site's AI citations come from our articles",
    slug: 'developer-api-platform',
  },
  {
    company: 'Business banking platform',
    title: 'How a Business Banking Platform Got AI Citations in 8 Weeks',
    stat: '8 weeks',
    statLabel: 'To AI citations, with zero domain history',
    slug: 'business-banking-platform',
  },
  {
    company: 'Status Hero',
    title: 'How Status Hero Grew Blog Traffic by 211%',
    stat: '211%',
    statLabel: 'Increase in blog traffic',
    slug: 'status-hero',
  },
  {
    company: 'Loft Labs',
    title: 'How Loft Labs Scaled Its Kubernetes Blog by 4x',
    stat: '4x',
    statLabel: 'Growth in blog traffic in one year',
    slug: 'loft-labs',
  },
  {
    company: 'Earthly',
    title: 'How Earthly Grew Monthly Blog Visitors by 346%',
    stat: '346%',
    statLabel: 'Increase in monthly readers',
    slug: 'earthly',
  },
]

// One light lavender tint for every card
const tint = { panel: 'from-[#ece6f6] to-[#f8f5fc]', button: 'bg-[#ece6f6]' }

const primaryCta =
  'inline-block rounded-md bg-amber-400 px-6 py-3.5 text-base font-semibold text-gray-900 shadow-lg shadow-black/20 transition hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:text-lg'

// Shared heading styles, so every section reads the same
const sectionTitle = 'subheader-mobile-gradient sm:subheader-gradient'
const sectionIntro = 'mx-auto mt-3 max-w-2xl text-lg text-gray-600'

export function CaseStudiesHero({
  title,
  descriptionOne,
  descriptionTwo,
}: {
  title: string
  descriptionOne: string
  descriptionTwo?: string
}) {
  return (
    <section className="bg-gradient-brand relative isolate overflow-hidden">
      {/* Soft glow for depth, same as the case study hero */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-amber-300/20 blur-3xl"
      />
      <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-20">
          <div>
            <h1 className="font-code sm:header-light text-3xl leading-tight font-semibold text-white">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-balance text-gray-100 sm:text-xl">
              {descriptionOne}
            </p>
            {descriptionTwo && (
              <p className="mt-4 text-lg font-semibold text-white sm:text-xl">
                {descriptionTwo}
              </p>
            )}
            <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              {/* Plain anchor: jumps to the booking section at the bottom */}
              <a href="#book-a-call" className={primaryCta}>
                Book a Discovery Call
              </a>
              {/* Plain anchor: jumps to the featured case study below */}
              <a
                href="#featured-case-study"
                className="py-2 text-base font-semibold text-white hover:text-gray-200 sm:text-lg"
              >
                See the results <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          {/* Photo with a rotating case study result */}
          <HeroPhoto />
        </div>

        {/* Client logos inside the hero, as on the service pages */}
        <div className="mt-12 lg:mt-16">
          <p className="text-sm font-medium text-white sm:text-base">
            Trusted by 100+ tech companies
          </p>
          <LogoGrid className="mt-4" />
          <LogoMarquee className="mt-4" />
        </div>
      </div>
    </section>
  )
}

export function FeaturedCaseStudy() {
  return (
    <section
      id="featured-case-study"
      className="scroll-mt-24 bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="bg-gradient-brand overflow-hidden rounded-4xl shadow-xl lg:grid lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="p-8 sm:p-12">
            <h2 className="font-code text-2xl leading-tight font-semibold text-balance text-white sm:text-3xl">
              {/* Keep "Developer-First" and "20–45%" from breaking mid-word */}
              {featured.title.split(' ').map((word, i) => (
                // The space sits outside the span so lines can still break
                <Fragment key={i}>
                  {i > 0 && ' '}
                  <span className="whitespace-nowrap">{word}</span>
                </Fragment>
              ))}
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-gray-100">
              {featured.dek}
            </p>
            <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <Link href={featured.href} className={primaryCta}>
                Read this case study
              </Link>
              <Link
                href={featured.secondary.href}
                className="py-2 text-base font-semibold text-white hover:text-gray-200 sm:text-lg"
              >
                {featured.secondary.text} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <Image
              alt={featured.image.alt}
              src={featured.image.src}
              fill
              priority
              sizes="380px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export function MoreCaseStudies() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f4f1f8] py-12 sm:py-16">
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 -z-10 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl"
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className={`${sectionTitle} text-center`}>More Case Studies</h2>
        <p className={`${sectionIntro} text-center`}>
          Hear from real clients to learn how they&apos;ve succeeded with
          Draft.dev.
        </p>
        <ul
          role="list"
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {moreCaseStudies.map((study) => {
            return (
              <li key={study.slug}>
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#5e5285]/10 transition hover:-translate-y-1 hover:shadow-lg hover:ring-[#5e5285]/30"
                >
                  {/* Tinted result panel */}
                  <div
                    className={`bg-linear-to-br ${tint.panel} px-6 pt-6 pb-5 sm:px-8 sm:pt-8 sm:pb-6`}
                  >
                    <p className="text-primary text-sm font-medium">
                      {study.company}
                    </p>
                    <p className="bg-gradient-brand text-gradient font-code mt-3 text-5xl font-semibold">
                      {study.stat}
                    </p>
                    {/* Two lines reserved so the panels end level across a row */}
                    <p className="mt-3 text-base text-gray-700 sm:min-h-[2lh]">
                      {study.statLabel}
                    </p>
                  </div>
                  <div className="flex flex-1 flex-col px-6 pt-5 pb-6 sm:px-8 sm:pt-6 sm:pb-8">
                    <p className="font-code text-base/snug font-semibold text-gray-900">
                      {study.title}
                    </p>
                    <div className="text-secondary mt-auto flex items-center justify-between pt-6 text-sm font-semibold">
                      Read the case study
                      <span
                        className={`flex size-9 items-center justify-center rounded-full ${tint.button} transition group-hover:bg-amber-400 group-hover:text-gray-900`}
                      >
                        <ArrowRightIcon
                          aria-hidden="true"
                          className="size-4 transition group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

// Spotlight quote first (short and full of results), then the other nine in
// a sliding row (see ./testimonial-slider).
const spotlight = {
  name: 'Robert Gibb',
  role: 'Content Marketing Manager',
  company: 'fabric',
  imageSrc: '/media/testimonials-lg/robert_gibb_fabric_draft_dev.jpg',
  facePosition: '50% 30%',
}
const gridOrder = [
  'Emily Blitstein',
  'Dawn Parzych',
  'Nicholas DeWald',
  'Randall Degges',
  'Jenny Medeiros',
  'Abhishek Iyer',
  'Rich Burroughs',
  'Ravi Dehar',
  'Tony Chan',
]

function QuoteMark() {
  return (
    <span
      aria-hidden="true"
      className="bg-gradient-brand text-gradient font-code block text-5xl leading-none font-semibold"
    >
      &ldquo;
    </span>
  )
}

export function CaseStudiesTestimonials() {
  const lead = testimonials.find((t) => t.author.name === spotlight.name)
  const cards = gridOrder
    .map((name) => testimonials.find((t) => t.author.name === name))
    .filter((t) => t !== undefined)

  return (
    <section id="testimonials" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className={`${sectionTitle} text-center`}>Testimonials</h2>
        <p className={`${sectionIntro} text-center`}>
          What our clients are saying
        </p>

        {lead && (
          <figure className="relative isolate mt-8 overflow-hidden rounded-4xl bg-[#f4f1f8] px-6 py-10 ring-1 ring-[#5e5285]/10 sm:px-12 sm:py-12">
            <div
              aria-hidden="true"
              className="absolute -right-20 -bottom-24 -z-10 h-64 w-64 rounded-full bg-amber-300/25 blur-3xl"
            />
            <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 text-center sm:flex-row sm:gap-12 sm:text-left">
              <div className="relative size-28 shrink-0 overflow-hidden rounded-full shadow-lg ring-4 ring-white sm:size-36">
                <Image
                  src={spotlight.imageSrc}
                  alt={spotlight.name}
                  fill
                  sizes="144px"
                  className="object-cover"
                  style={{ objectPosition: spotlight.facePosition }}
                />
              </div>
              <div>
                <QuoteMark />
                <blockquote className="font-code mt-2 text-lg/relaxed font-semibold text-gray-900 sm:text-2xl/relaxed">
                  <p>{lead.body}</p>
                </blockquote>
                <figcaption className="mt-6">
                  <p className="font-semibold text-gray-900">
                    {spotlight.name}
                  </p>
                  <p className="text-primary text-sm font-medium">
                    {spotlight.role}, {spotlight.company}
                  </p>
                </figcaption>
              </div>
            </div>
          </figure>
        )}

        <TestimonialSlider
          cards={cards.map((t) => ({
            body: t.body,
            name: t.author.name,
            company: t.author.company,
            imageUrl: t.author.imageUrl,
          }))}
        />
      </div>
    </section>
  )
}
