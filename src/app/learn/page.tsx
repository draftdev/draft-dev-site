import { generateBlogListingSchemas, stringifySchemas } from '@/app/lib/schema'
import { getSchemaPostsData, getWpPost, getWpPosts } from '@/app/lib/wordpress'
import FAQ from '@/components/global/faq'
import { assistants } from '@/components/page-components/aeo-findings/charts/study-charts'
import { getAeoArticle } from '@/components/page-components/aeo-findings/data'
import type { Metadata } from 'next'
import Link from 'next/link'
import LoadMorePostsClient from './load-more-posts-client'

export const metadata: Metadata = {
  metadataBase: new URL('https://draft.dev'),
  title: 'Technical Content Marketing Blog - Draft.dev',
  description:
    'Expert insights on technical content marketing, developer relations, software development tutorials, and content strategy for reaching technical audiences.',
  authors: [{ name: 'Draft.dev Team', url: 'https://draft.dev/about' }],
  openGraph: {
    type: 'website',
    url: 'https://draft.dev/learn',
    siteName: 'Draft.dev',
    locale: 'en_US',
    title: 'Draft.dev Blog - Technical Content Marketing Resources',
    description:
      'Expert insights on technical content marketing, developer relations, software development tutorials, and content strategy for reaching technical audiences.',
    images: [
      {
        url: 'https://draft.dev/site/med-landscape/write_draft_dev.jpg',
        width: 1200,
        height: 630,
        alt: 'Draft.dev Technical Content Marketing Blog',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Draft.dev Blog - Technical Content Marketing Resources',
    description:
      'Expert insights on technical content marketing, developer relations, and content strategy for technical audiences.',
    images: ['https://draft.dev/site/med-landscape/write_draft_dev.jpg'],
    creator: '@draftdev',
    site: '@draftdev',
  },

  alternates: {
    canonical: 'https://draft.dev/learn',
    types: {
      'application/rss+xml': [
        {
          title: 'Draft.dev Blog',
          url: 'https://draft.dev/learn/feed.xml',
        },
      ],
    },
  },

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

export const revalidate = 3600 // Revalidate every hour with ISR
// The comparison pages report, promoted under the article grid
const finding = getAeoArticle('which-content-gets-cited-by-ai')!

const blogFaqs = [
  {
    question: 'What does the Draft.dev blog cover?',
    answer:
      'Guides for marketing to developers: technical content, SEO, AI search (AEO and GEO), demand generation and paid channels for DevTool and AI companies.',
  },
  {
    question: 'What are AEO Findings?',
    answer: (
      <>
        Our own research on which content ChatGPT, Perplexity and Google AI
        Overviews cite, measured on real pages.{' '}
        <Link
          href="/aeo-findings"
          className="text-primary font-semibold underline"
        >
          See all AEO Findings
        </Link>
        .
      </>
    ),
  },
  {
    question: 'How do I get new articles?',
    answer: (
      <>
        Subscribe to{' '}
        <Link
          href="/newsletter"
          className="text-primary font-semibold underline"
        >
          our weekly newsletter
        </Link>{' '}
        for resources, tips and case studies on reaching developers.
      </>
    ),
  },
  {
    question: 'Can Draft.dev write for us?',
    answer: (
      <>
        Yes. Our network of 300+ engineers writes technical content for 100+
        DevTool and AI companies.{' '}
        <Link href="/call" className="text-primary font-semibold underline">
          Book a discovery call
        </Link>{' '}
        to see what we would publish first.
      </>
    ),
  },
]

// Pinned at the top of the page
const FEATURED_SLUG = 'aeo-geo-for-dev-tools'

// 1 featured article + 9 in the 3-column grid
const POSTS_PER_PAGE = 10
const SCHEMA_POST_LIMIT = 10

export default async function BlogPage() {
  // Fetch initial posts + schema payload in parallel to reduce TTFB
  const [firstPage, schemaPostsData] = await Promise.all([
    getWpPosts(POSTS_PER_PAGE, null, 1),
    getSchemaPostsData(SCHEMA_POST_LIMIT),
  ])
  let postsResult = firstPage
  // The pinned article leads the page; the grid shows the 9 newest others.
  // If it has dropped off the first page, fetch it on its own and take 9
  // newest posts, so the load-more cursor still lines up.
  let pinned = postsResult.posts.find((p) => p.slug === FEATURED_SLUG)
  if (!pinned) {
    const [pinnedPost, nine] = await Promise.all([
      getWpPost(FEATURED_SLUG),
      getWpPosts(POSTS_PER_PAGE - 1, null, 1),
    ])
    if (pinnedPost) {
      // Only the fields the card needs, not the article body
      const { id, slug, title, excerpt, date, featuredImage, categories } =
        pinnedPost
      pinned = { id, slug, title, excerpt, date, featuredImage, categories }
      postsResult = nine
    }
  }
  const pageInfo = postsResult.pageInfo
  const initialPosts = pinned
    ? [pinned, ...postsResult.posts.filter((p) => p.id !== pinned.id)]
    : postsResult.posts
  const schemaJsonLd = stringifySchemas(
    generateBlogListingSchemas(schemaPostsData),
  )

  return (
    <>
      {schemaJsonLd.map((schema, index) => (
        <script
          key={`schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: schema }}
        />
      ))}

      {/* Compact hero, so the featured article shows above the fold */}
      <section className="bg-gradient-brand relative isolate overflow-hidden pt-10 pb-28 sm:pt-12">
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-32 -z-10 h-96 w-96 rounded-full bg-amber-300/20 blur-3xl"
        />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h1 className="font-code text-3xl/tight font-semibold text-balance text-white sm:text-[2.25rem]/tight lg:text-[2.85rem]/tight">
            Technical Content Marketing Blog
          </h1>
          <p className="mt-3 max-w-3xl text-lg text-pretty text-gray-100">
            Guides on reaching developers with content, SEO &amp; AI search.
          </p>
        </div>
      </section>

      <section className="bg-[#f4f1f8] pb-12 sm:pb-16">
        <div className="relative z-10 mx-auto -mt-20 max-w-7xl px-6 lg:px-8">
          <LoadMorePostsClient
            initialPosts={initialPosts}
            initialPageInfo={pageInfo}
          />

          {/* AEO Findings report: headline stat plus its per-assistant bars */}
          <div className="mt-12 grid overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#5e5285]/10 sm:mt-16 md:grid-cols-[2fr_3fr]">
            <div className="bg-gradient-brand relative isolate flex flex-col justify-center overflow-hidden p-6 sm:p-10">
              <div
                aria-hidden="true"
                className="absolute -top-16 -right-16 -z-10 h-48 w-48 rounded-full bg-amber-300/20 blur-2xl"
              />
              <p className="font-code text-5xl font-semibold text-amber-300">
                {finding.teaser.value}
              </p>
              <p className="mt-2 text-base text-pretty text-white/85">
                {finding.teaser.label}
              </p>
              <ul
                role="list"
                className="mt-6 space-y-4 border-t border-white/15 pt-6"
              >
                {assistants.map((a) => (
                  <li key={a.name}>
                    <div className="flex items-baseline justify-between gap-x-3 text-sm">
                      <span className="text-white/85">{a.name}</span>
                      <span className="font-code font-semibold text-white">
                        {a.pct}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 rounded-full bg-white/15">
                      <div
                        className="h-2 rounded-full bg-amber-300"
                        style={{ width: `${a.pct}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <p className="text-primary text-sm font-semibold">AEO finding</p>
              <h2 className="font-code mt-3 text-2xl/tight font-semibold text-pretty text-gray-900">
                {finding.h1}
              </h2>
              <p className="mt-3 text-base text-pretty text-gray-600">
                {finding.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  href={`/aeo-findings/${finding.slug}`}
                  className="rounded-md bg-amber-400 px-5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-amber-300"
                >
                  Read the finding
                </Link>
                <Link
                  href="/aeo-findings"
                  className="text-primary py-2 text-sm font-semibold"
                >
                  See all AEO findings <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQ
        className="pt-12 pb-8 sm:pt-16"
        title="Common Questions We Get Asked"
        headingClassName="subheader-mobile-gradient sm:subheader-gradient text-balance"
        masonry
        standardFaqs={false}
        pageFaqs={blogFaqs}
      />
    </>
  )
}
