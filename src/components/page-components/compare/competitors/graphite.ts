// Draft.dev vs Graphite Growth: everything on /compare/graphite.
// Graphite facts come from graphite.io, checked on the date in `checked`.
// This page is about the SEO and AEO agency, not the Graphite code review tool.

import type { Competitor } from '../data'
import {
  draftAiAnswer,
  draftGtmAnswer,
  draftResultsAnswer,
  draftWhoAnswer,
} from '../shared'

export const graphite: Competitor = {
  slug: 'graphite',
  name: 'Graphite Growth',
  category: 'Other agencies',
  tagline: 'A Graphite alternative for developer tool companies',
  verdict:
    'Draft.dev specializes in developer tools, from tested docs to developer distribution. Graphite Growth is a research-led SEO and AEO agency for leading brands.',
  summary: {
    draft:
      'A GTM agency for developer tools and AI platforms since 2020, trusted by 100+ companies including Docker, JetBrains and Cloudflare.',
    them: 'A research-driven growth agency with 120+ team members across 15+ countries, running SEO, AEO and performance marketing for brands such as Webflow, n8n and Hinge Health.',
  },
  facts: {
    who: 'Writers who specialize in your category',
    network: '120+ team members across 15+ countries',
    based: 'Remote, across 15+ countries',
    builtFor: 'Category-leading brands, such as Webflow, n8n and Hinge Health',
    content: 'Long-form, primary-research pieces',
    docs: null,
    video: null,
    aeo: 'Yes, a full-service AEO team',
    aiTracking:
      'Data from your tracking tool, plus its own manual tracking, tied to clicks and conversions',
    paid: 'Performance marketing, listed alongside SEO and AEO',
    distribution: 'Offsite content aimed at AI citations',
    pricing: 'Not published',
    minTerm: null,
    start: null,
    revisions: null,
  },
  pickThem: [
    'You are a large brand and want research-led SEO and AEO.',
    'You want an in-house AI research team with data scientists.',
    'You want programmatic SEO or help recovering from an AI content penalty.',
    'You want a team of 120+ that has worked with 100+ clients, such as Webflow and n8n.',
  ],
  pickDraft: [
    'You sell to developers and want every piece checked by an engineer.',
    'You want newsletter, podcast and community sponsorships plus a 7,000+ developer network.',
    'You need technical documentation or video.',
    'You want to see the price before the first call: from $9,000 a month.',
  ],
  faqs: [
    {
      question: 'How is Draft.dev different from Graphite?',
      answer:
        'Graphite runs research-led SEO, AEO and performance marketing for large brands across industries. Draft.dev is built for developer tools and AI platforms: an engineer checks every piece, and we also run sponsorships, documentation and a 7,000+ developer network.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        "Graphite doesn't publish prices. Draft.dev plans start at $9,000 a month, with a 3-month minimum, then month to month.",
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
        them: 'Not published',
      },
      {
        label: 'Who checks the content',
        draft: 'An engineer checks every piece and tests the code',
        them: 'Not stated; its writers specialize in your category',
      },
      {
        label: 'Built for',
        draft: 'Developer tools and AI platforms, from launch to scale',
        them: 'Category-leading brands across industries',
      },
    ],
    reasons: [
      {
        title: 'Engineers check every piece',
        body: 'Graphite uses writers who specialize in your category. At Draft.dev, an engineer checks every piece and tests the code before a technical editor polishes it.',
        stat: {
          value: '17',
          label:
            "Articles we wrote for a developer API platform now rank on Google's first page",
        },
        href: '/case-studies/developer-api-platform',
        cta: 'Read the case study',
      },
      {
        title: 'Built for developer tools',
        body: 'Graphite works with leading brands across industries. We specialize in developer tools and AI platforms, and have published 3,000+ pieces for 100+ of them since 2020.',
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
            'Placements for 1 product launch, shared by developers in our network',
        },
        href: '/influencer-distribution-for-devtools',
        cta: 'See influencer distribution',
      },
      {
        title: 'Technical documentation too',
        body: "Graphite doesn't list documentation. We create docs, API reference docs and tested code samples, and keep them up to date as your product changes.",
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
    keyRows: ['who', 'builtFor', 'distribution', 'docs', 'video', 'pricing'],
    quotes: ['Abhishek Iyer', 'Rich Burroughs', 'Emily Blitstein'],
  },
  sources: [
    'https://graphite.io/',
    'https://graphite.io/aeo',
    'https://graphite.io/seo',
    'https://graphite.io/careers',
  ],
  checked: 'December 1, 2026',
}
