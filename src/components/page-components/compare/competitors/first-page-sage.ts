// Draft.dev vs First Page Sage: everything on /compare/first-page-sage.
// First Page Sage facts come from firstpagesage.com, checked on the date in
// `checked`. Its price range comes from its own GEO and AEO pricing report.

import type { Competitor } from '../data'
import {
  draftAiAnswer,
  draftGtmAnswer,
  draftResultsAnswer,
  draftWhoAnswer,
} from '../shared'

export const firstPageSage: Competitor = {
  slug: 'first-page-sage',
  name: 'First Page Sage',
  category: 'Other agencies',
  tagline: 'A First Page Sage alternative for developer tool companies',
  verdict:
    'Draft.dev writes for developers, with engineers checking every piece and a 7,000+ developer network. First Page Sage is a general SEO and GEO agency.',
  summary: {
    draft:
      'A GTM agency for developer tools and AI platforms since 2020, trusted by 100+ companies including Docker, JetBrains and Cloudflare.',
    them: 'An SEO and GEO agency with in-house writers, working mostly with midsized companies. It works month to month and delivers 6 to 7 pieces of content a month.',
  },
  facts: {
    who: 'In-house writers, briefed by your product leads each week',
    network: null,
    based: 'Fully remote across the US',
    builtFor: 'Mostly midsized companies, B2B and B2C',
    content: '6 to 7 pieces a month',
    docs: null,
    video: null,
    aeo: 'Yes, a GEO and AEO service',
    aiTracking: 'A GEO audit in month one, then AI visibility tracking',
    paid: 'Paid search management, including Google Ads',
    distribution: 'Outside PR placements',
    pricing: '$6,000 to $12,000 a month, per its own pricing report',
    minTerm: 'Month to month',
    start: 'Strategy in month one, content from month two',
    revisions: null,
  },
  pickThem: [
    'You want in-house writers rather than a network.',
    'You want month-to-month terms.',
    'You want SEO, GEO and paid search in one program.',
    'You are a midsized company outside developer tools.',
  ],
  pickDraft: [
    'You want first pieces within 3 weeks, not from month two.',
    'You want every piece checked by an engineer who tests the code.',
    'You want sponsorships, Reddit and a 7,000+ developer network alongside your content.',
    'You need technical documentation or video.',
  ],
  faqs: [
    {
      question: 'How is Draft.dev different from First Page Sage?',
      answer:
        'First Page Sage runs SEO and GEO programs for companies across many industries. Draft.dev is built for developer tools and AI platforms: an engineer checks every piece, and we also run sponsorships, documentation and a 7,000+ developer network.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        'First Page Sage has no pricing page; its own pricing report lists $6,000 to $12,000 a month. Draft.dev plans start at $9,000 a month, with a 3-month minimum, then month to month.',
    },
    {
      question: 'How fast can each one start?',
      answer:
        'First Page Sage spends month one on strategy and technical SEO, with content from month two. Draft.dev starts within 1 to 2 weeks, with first pieces within 3 weeks.',
    },
    draftGtmAnswer,
    draftResultsAnswer,
    draftAiAnswer,
    draftWhoAnswer,
  ],
  pitch: {
    heroRows: [
      {
        label: 'Price',
        draft: 'From $9,000 a month for strategy, content and distribution',
        them: '$6,000 to $12,000 a month, per its own pricing report',
      },
      {
        label: 'Who checks the content',
        draft: 'An engineer checks every piece and tests the code',
        them: 'In-house writers, briefed by your team each week',
      },
      {
        label: 'First content',
        draft: 'First pieces within 3 weeks, with strategy included',
        them: 'From month two, after a month of strategy',
      },
    ],
    reasons: [
      {
        title: 'Engineers check every piece',
        body: "First Page Sage's in-house writers are briefed by your product leads each week. At Draft.dev, an engineer checks every piece and tests the code before a technical editor polishes it.",
        stat: {
          value: '17',
          label:
            "Articles we wrote for a developer API platform now rank on Google's first page",
        },
        href: '/case-studies/developer-api-platform',
        cta: 'Read the case study',
      },
      {
        title: 'Content from week three',
        body: 'First Page Sage spends month one on strategy, with content from month two. We start within 1 to 2 weeks and deliver first pieces within 3 weeks.',
        quote: {
          text: 'Our first pieces were published within weeks and ranked within the first month.',
          by: 'Dawn Parzych, Shorebird',
        },
        href: '/content-production',
        cta: 'See content production',
      },
      {
        title: 'Built for developer tools',
        body: 'First Page Sage works mostly with midsized companies across many industries. We specialize in developer tools and AI platforms, and have worked with 100+ of them since 2020.',
        stat: {
          value: '100+',
          label:
            'Client companies since 2020, including Docker, JetBrains and Cloudflare',
        },
        href: '/technical-content-examples',
        cta: 'See work we did for clients',
      },
      {
        title: 'A developer network on every piece',
        body: 'Every piece is shared on Reddit, Hacker News, DEV, Hashnode and LinkedIn, and we shortlist 300 to 500 developers from our 7,000+ network to share it.',
        stat: {
          value: '60+',
          label:
            'Placements for one product launch, shared by developers in our network',
        },
        href: '/influencer-distribution-for-devtools',
        cta: 'See influencer distribution',
      },
      {
        title: 'Docs and video too',
        body: "First Page Sage doesn't list documentation writing or video. We create docs, including API reference docs, and run a full video marketing service.",
        quote: {
          text: 'Draft.dev has been an amazing partner, helping us scale our content program by creating thoughtful and technically-sound developer content and training materials.',
          by: 'Randall Degges, Snyk',
        },
        href: '/technical-documentation-for-devtools',
        cta: 'See documentation services',
      },
      {
        title: 'AI citations in as little as 8 weeks',
        body: 'We plan content for AI answers from the first piece, then track citations every month across ChatGPT, Claude, Perplexity and Google AI Overviews.',
        stat: {
          value: '8 weeks',
          label:
            'For a business banking platform to get cited by AI assistants, on a brand new blog',
        },
        href: '/case-studies/business-banking-platform',
        cta: 'Read the case study',
      },
    ],
    keyRows: ['who', 'start', 'builtFor', 'distribution', 'docs', 'pricing'],
    quotes: ['Abhishek Iyer', 'Rich Burroughs', 'Emily Blitstein'],
  },
  sources: [
    'https://firstpagesage.com/seo-services/',
    'https://firstpagesage.com/company/',
    'https://firstpagesage.com/b2b-saas-seo-geo-agency/',
    'https://firstpagesage.com/seo-blog/geo-aeo-pricing-statistics/',
  ],
  checked: 'November 30, 2026',
}
