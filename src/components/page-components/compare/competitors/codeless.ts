// Draft.dev vs Codeless: everything on /compare/codeless.
// Codeless facts come from codeless.io, checked on the date in `checked`.

import type { Competitor } from '../data'
import {
  draftAiAnswer,
  draftGtmAnswer,
  draftResultsAnswer,
  draftWhoAnswer,
} from '../shared'

export const codeless: Competitor = {
  slug: 'codeless',
  name: 'Codeless',
  category: 'Other agencies',
  tagline: 'A Codeless alternative for developer tool companies',
  verdict:
    'Draft.dev runs your developer content program for as long as you need it. Codeless builds a growth system for large SaaS teams, then hands it to them.',
  summary: {
    draft:
      'A GTM agency for developer tools and AI platforms since 2020, trusted by 100+ companies including Docker, JetBrains and Cloudflare.',
    them: 'A growth agency for SaaS companies with $10M to $500M+ ARR. It builds content and growth systems inside your accounts, runs them, then hands them to your team.',
  },
  facts: {
    who: 'Strategists, editors and writer managers',
    network: null,
    based: 'Koloa, Hawaii',
    builtFor: 'SaaS companies with $10M to $500M+ ARR',
    content: 'Blog posts, landing pages, social and video scripts',
    docs: null,
    video: 'Video scripts',
    aeo: null,
    aiTracking: null,
    paid: 'Paid media operators and paid efficiency systems',
    distribution: 'Email nurture, social, paid promotion and partnerships',
    pricing: '$1,000 diagnostic; retainer not published',
    minTerm: null,
    start: 'Diagnostic in 1 to 2 weeks',
    revisions: null,
  },
  pickThem: [
    'You want a content system built, run, then handed to your own team.',
    'You are a SaaS company with $10M to $500M+ ARR.',
    'You want a $1,000 diagnostic before committing.',
    'You want help cutting wasted paid spend and agency dependency.',
  ],
  pickDraft: [
    'You sell to developers and want every piece checked by an engineer.',
    'You want newsletter, podcast and community sponsorships and a 7,000+ developer network.',
    'You need technical documentation.',
    'You want first pieces within 3 weeks of starting.',
  ],
  faqs: [
    {
      question: 'How is Draft.dev different from Codeless?',
      answer:
        'Codeless builds content and growth systems for large SaaS companies and hands them to your team. Draft.dev is built for developer tools: an engineer checks every piece, and we run sponsorships, documentation and a 7,000+ developer network for as long as you need.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        'Codeless publishes a $1,000 diagnostic but not its retainer. Draft.dev plans start at $9,000 a month, with a 3-month minimum, then month to month.',
    },
    draftGtmAnswer,
    draftResultsAnswer,
    draftAiAnswer,
    {
      question: 'Does Draft.dev create technical documentation?',
      answer:
        'Yes. We create documentation, API reference docs, product guides and tested code samples, each reviewed by a subject matter expert, and keep them up to date as your product changes.',
    },
    draftWhoAnswer,
  ],
  pitch: {
    heroRows: [
      {
        label: 'Price',
        draft: 'From $9,000 a month for strategy, content and distribution',
        them: '$1,000 diagnostic; retainer not published',
      },
      {
        label: 'Built for',
        draft: 'Developer tools and AI platforms, from launch to scale',
        them: 'SaaS companies with $10M to $500M+ ARR',
      },
      {
        label: 'Who checks the content',
        draft: 'An engineer checks every piece and tests the code',
        them: 'Strategists, editors and writer managers',
      },
    ],
    reasons: [
      {
        title: 'Built for developer tools',
        body: 'Codeless works with SaaS companies broadly. We specialize in developer tools and AI platforms, and have published 3,000+ pieces for 100+ of them since 2020.',
        stat: {
          value: '100+',
          label:
            'Client companies since 2020, including Docker, JetBrains and Cloudflare',
        },
        href: '/technical-content-examples',
        cta: 'See work we did for clients',
      },
      {
        title: 'Engineers check every piece',
        body: "Codeless's content is run by strategists, editors and writer managers. At Draft.dev, an engineer checks every piece and tests the code before a technical editor polishes it.",
        stat: {
          value: '17',
          label:
            "Articles we wrote for a developer API platform now rank on Google's first page",
        },
        href: '/case-studies/developer-api-platform',
        cta: 'Read the case study',
      },
      {
        title: 'A developer network on every piece',
        body: 'Codeless builds distribution through email, social and paid promotion. We also share every piece on Reddit, Hacker News, DEV and Hashnode, and shortlist 300 to 500 developers from our 7,000+ network to share it.',
        stat: {
          value: '60+',
          label:
            'Placements for 1 product launch, shared by developers in our network',
        },
        href: '/influencer-distribution-for-devtools',
        cta: 'See influencer distribution',
      },
      {
        title: 'Technical documentation too',
        body: "Codeless doesn't list documentation. We create docs, API reference docs and tested code samples, and keep them up to date as your product changes.",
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
      {
        title: 'Content that turns readers into users',
        body: 'We plan each piece around what developers search for when they are choosing a tool, so the readers we bring in are ready to try your product.',
        stat: {
          value: '6%',
          label:
            "Of Earthly's blog readers convert, with 1,500 visitors every workday",
        },
        href: '/case-studies/earthly',
        cta: 'Read the case study',
      },
    ],
    keyRows: [
      'builtFor',
      'who',
      'distribution',
      'docs',
      'aiTracking',
      'pricing',
    ],
    quotes: ['Rich Burroughs', 'Jenny Medeiros', 'Nicholas DeWald'],
  },
  sources: [
    'https://codeless.io/',
    'https://codeless.io/about',
    'https://codeless.io/services',
    'https://codeless.io/methodology',
  ],
  checked: 'December 1, 2026',
}
