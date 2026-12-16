import { Container } from '@/components/global/container'
import { HideOnPaths } from '@/components/global/hide-on-paths'
import { Link } from '@/components/global/link'
import { EnvelopeIcon, MapPinIcon } from '@heroicons/react/24/outline'
import clsx from 'clsx'
import Image from 'next/image'

// CTA card at the top of the footer: the same discovery call prompt on every page
function CallToAction() {
  return (
    <div className="pt-14 sm:pt-16">
      <div className="relative isolate overflow-hidden rounded-3xl bg-white/10 px-6 py-8 shadow-2xl ring-1 ring-white/20 sm:px-10 sm:py-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-16 -z-10 h-64 w-64 rounded-full bg-amber-300/20 blur-3xl"
        />
        <div>
          <div className="font-code text-2xl/tight font-semibold text-balance text-white sm:text-3xl/tight">
            Want to learn more about how we work?
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
          <Link
            href="/call"
            className="rounded-md bg-amber-400 px-5 py-3 text-base font-semibold text-gray-900 shadow-sm transition hover:bg-amber-300"
          >
            Book a Discovery Call
          </Link>
          <a
            href="mailto:support@draft.dev"
            className="rounded-md px-5 py-3 text-base font-semibold text-white ring-1 ring-white/60 transition ring-inset hover:bg-white/10"
          >
            Email us
          </a>
        </div>
      </div>
    </div>
  )
}

// Footer link columns: service landing pages first, then navigation
const sitemap = [
  // Same labels as the nav. Two columns of six, read top to bottom.
  {
    title: 'DevTool Services',
    split: true,
    links: [
      { name: 'Content Strategy', href: '/content-strategy-services' },
      { name: 'Content Production', href: '/content-production' },
      {
        name: 'Technical Documentation',
        href: '/technical-documentation-for-devtools',
      },
      {
        name: 'Search Engine Optimization',
        href: '/seo-services-for-devtools',
      },
      {
        name: 'Answer Engine Optimization',
        href: '/aeo-geo-services-for-devtools',
      },
      { name: 'Content Distribution', href: '/content-distribution' },
      {
        name: 'Influencer Distribution',
        href: '/influencer-distribution-for-devtools',
      },
      {
        name: 'Developer Newsletters',
        href: '/newsletter-services-for-devtools',
      },
      { name: 'Reddit Marketing', href: '/reddit-marketing-for-devtools' },
      { name: 'Video Marketing', href: '/video-marketing-for-devtools' },
      { name: 'Paid Sponsorships', href: '/paid-sponsorships-for-devtools' },
      { name: 'Pay-Per-Click Advertising', href: '/ppc-for-devtools' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { name: 'Blog', href: '/learn' },
      { name: 'AEO Findings', href: '/aeo-findings' },
      { name: 'Guides and Templates', href: '/resources' },
      { name: 'Newsletter', href: '/newsletter' },
      { name: 'For Marketers', href: '/for-marketers' },
      { name: 'For DevRels', href: '/for-dev-rels' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About', href: '/about' },
      { name: 'Case Studies', href: '/case-studies' },
      { name: 'Write for Draft.dev', href: '/write' },
      { name: 'Join Our Developer Network', href: '/developer-network' },
      { name: 'Book a Discovery Call', href: '/call' },
    ],
  },
  {
    title: 'Compare',
    links: [
      { name: 'vs. DevTool Agencies', href: '/compare' },
      { name: 'vs. Freelancers', href: '/draft-dev-vs-freelancers' },
      { name: 'vs. SEO Agencies', href: '/draft-dev-vs-seo-agency' },
      {
        name: 'vs. AI Generated Content',
        href: '/draft-dev-vs-ai-gen-content',
      },
    ],
  },
]

const offices = ['Chicago, IL', 'Naperville, IL']

function Sitemap() {
  return (
    // On wide screens the columns size to their longest link, so none wrap
    <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 lg:grid-cols-4 xl:flex xl:justify-between xl:gap-x-6">
      {sitemap.map((column) => (
        <div
          key={column.title}
          // The services list runs in two lists of six under one heading
          className={clsx('split' in column && 'col-span-2')}
        >
          <div className="font-code text-base/6 font-semibold text-white">
            {column.title}
          </div>
          <ul
            className={clsx(
              'mt-4 text-[15px]/6 xl:whitespace-nowrap',
              'split' in column
                ? 'space-y-2.5 sm:grid sm:grid-flow-col sm:grid-rows-6 sm:space-y-0 sm:gap-x-8 sm:gap-y-2.5'
                : 'space-y-2.5',
            )}
          >
            {column.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-white/75 transition hover:text-white"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <Contact />
    </div>
  )
}

function NewsletterSignup() {
  return (
    <div className="flex w-full flex-col gap-4 rounded-2xl bg-white/10 px-6 py-5 ring-1 ring-white/20 sm:flex-row sm:items-center sm:justify-between sm:gap-8 lg:max-w-2xl">
      <div>
        <div className="font-code text-base font-semibold text-white">
          Get our weekly newsletter
        </div>
        <p className="mt-1 text-[15px]/6 text-white/75">
          Resources, tips and case studies to help you reach developers. Join
          3,000+ subscribers.
        </p>
      </div>
      <Link
        href="/newsletter"
        className="shrink-0 self-start rounded-md bg-amber-400 px-5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-amber-300 sm:self-center"
      >
        Subscribe
      </Link>
    </div>
  )
}

// Contact email first, then the office locations
function Contact() {
  return (
    <div>
      <div className="font-code text-base/6 font-semibold text-white">
        Contact
      </div>
      <ul className="mt-4 space-y-2.5 text-[15px]/6 text-white/75">
        <li>
          <a
            href="mailto:support@draft.dev"
            className="flex items-center gap-x-1.5 transition hover:text-white"
          >
            <EnvelopeIcon
              aria-hidden="true"
              className="size-4 text-amber-300"
            />
            support@draft.dev
          </a>
        </li>
        {offices.map((office) => (
          <li key={office} className="flex items-center gap-x-1.5">
            <MapPinIcon aria-hidden="true" className="size-4 text-amber-300" />
            {office}
          </li>
        ))}
      </ul>
    </div>
  )
}

function SocialIconX(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" {...props}>
      <path d="M12.6 0h2.454l-5.36 6.778L16 16h-4.937l-3.867-5.594L2.771 16H.316l5.733-7.25L0 0h5.063l3.495 5.114L12.6 0zm-.86 14.376h1.36L4.323 1.539H2.865l8.875 12.837z" />
    </svg>
  )
}

function SocialIconFacebook(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 8.05C16 3.603 12.418 0 8 0S0 3.604 0 8.05c0 4.016 2.926 7.346 6.75 7.95v-5.624H4.718V8.05H6.75V6.276c0-2.017 1.194-3.131 3.022-3.131.875 0 1.79.157 1.79.157v1.98h-1.008c-.994 0-1.304.62-1.304 1.257v1.51h2.219l-.355 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.95z"
      />
    </svg>
  )
}

function SocialIconLinkedIn(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" {...props}>
      <path d="M14.82 0H1.18A1.169 1.169 0 000 1.154v13.694A1.168 1.168 0 001.18 16h13.64A1.17 1.17 0 0016 14.845V1.15A1.171 1.171 0 0014.82 0zM4.744 13.64H2.369V5.996h2.375v7.644zm-1.18-8.684a1.377 1.377 0 11.52-.106 1.377 1.377 0 01-.527.103l.007.003zm10.075 8.683h-2.375V9.921c0-.885-.015-2.025-1.234-2.025-1.218 0-1.425.966-1.425 1.968v3.775H6.233V5.997H8.51v1.05h.032c.317-.601 1.09-1.235 2.246-1.235 2.405-.005 2.851 1.578 2.851 3.63v4.197z" />
    </svg>
  )
}

function SocialIconYouTube(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" {...props}>
      <path d="M15.665 4.124a2.01 2.01 0 0 0-1.415-1.423C13.003 2.364 8 2.364 8 2.364s-5.003 0-6.25.337A2.01 2.01 0 0 0 .335 4.124C0 5.380 0 8 0 8s0 2.620.335 3.876a2.010 2.010 0 0 0 1.415 1.423c1.247.337 6.250.337 6.250.337s5.003 0 6.250-.337a2.010 2.010 0 0 0 1.415-1.423C16 10.620 16 8 16 8s0-2.620-.335-3.876zM6.364 10.380V5.620L10.545 8l-4.181 2.380z" />
    </svg>
  )
}

const socials = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/draft-dev',
    Icon: SocialIconLinkedIn,
  },
  { name: 'X', href: 'https://x.com/draftdev', Icon: SocialIconX },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@Draftdev',
    Icon: SocialIconYouTube,
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/draftdev/',
    Icon: SocialIconFacebook,
  },
]

function SocialLinks() {
  return (
    <div className="flex items-center gap-x-5">
      {socials.map(({ name, href, Icon }) => (
        <Link
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit us on ${name}`}
          className="text-white/75 transition hover:text-white"
        >
          <Icon className="size-5" />
        </Link>
      ))}
    </div>
  )
}

export function Footer() {
  return (
    <footer className="bg-gradient-brand relative isolate overflow-hidden text-white">
      {/* Soft glow for depth, same as the case study hero */}
      <div
        aria-hidden="true"
        className="absolute -top-40 -right-40 -z-10 h-[32rem] w-[32rem] rounded-full bg-amber-300/15 blur-3xl"
      />
      <Container className="relative">
        {/* These pages replace the call prompt or don't speak to buyers */}
        <HideOnPaths paths={['/developer-network', '/newsletter', '/call']}>
          <CallToAction />
        </HideOnPaths>
        <div className="pt-14 pb-14">
          <Sitemap />
        </div>
        {/* Brand and email list side by side */}
        <div className="border-t border-white/20 pt-12 pb-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <Link href="/" title="Home" className="inline-block">
                <Image
                  src="/draft/logos/draftlogo_clean_white.svg"
                  alt="Draft.dev"
                  width={160}
                  height={64}
                />
              </Link>
              <p className="mt-4 max-w-xs text-[15px]/6 text-white/75">
                Technical content and growth marketing for developer tools.
              </p>
            </div>
            <NewsletterSignup />
          </div>
        </div>
      </Container>
      <div className="border-t border-white/20">
        <Container>
          <div className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
            <p className="text-sm/6 text-white/75">
              &copy; {new Date().getFullYear()} Draft.dev ·{' '}
              <Link
                href="/privacy-policy"
                className="transition hover:text-white"
              >
                Privacy Policy
              </Link>
            </p>
            <SocialLinks />
          </div>
        </Container>
      </div>
    </footer>
  )
}
