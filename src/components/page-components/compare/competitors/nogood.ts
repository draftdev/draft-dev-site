// Draft.dev vs NoGood: everything on /compare/nogood.
// NoGood facts come from nogood.io, checked on the date in `checked`.

import type { Competitor } from '../data'
import {
  draftAiAnswer,
  draftGtmAnswer,
  draftResultsAnswer,
  draftWhoAnswer,
} from '../shared'

export const nogood: Competitor = {
  slug: 'nogood',
  name: 'NoGood',
  category: 'Other agencies',
  tagline: 'A NoGood alternative for developer tool companies',
  verdict:
    'Draft.dev focuses on developers, with engineer-checked content and a 7,000+ developer network. NoGood runs paid, organic and AEO growth across many industries.',
  summary: {
    draft:
      'A GTM agency for developer tools and AI platforms since 2020, trusted by 100+ companies including Docker, JetBrains and Cloudflare.',
    them: 'A growth marketing agency based in New York, LA and San Francisco, running paid social, paid search, content, creators and AEO for B2B, SaaS and consumer brands.',
  },
  facts: {
    who: 'A team of content creators, writers and content marketing specialists',
    network: 'Growth leads, creatives, creators and data scientists',
    based: 'New York, Los Angeles and San Francisco',
    builtFor: 'B2B, SaaS, eCommerce, healthcare and fintech brands',
    content: null,
    docs: null,
    video: 'Yes, through its creative, TikTok and creator studios',
    aeo: 'Yes, a dedicated AEO service',
    aiTracking:
      'Citations, AI referral traffic and revenue across ChatGPT, Google AI Overviews and AI Mode, Gemini, Perplexity, Claude and Copilot',
    paid: 'Paid search and paid social',
    distribution: 'Digital PR and social citations on YouTube and Reddit',
    pricing: 'Not published',
    minTerm: null,
    start: null,
    revisions: null,
  },
  pickThem: [
    'You want paid social, paid search and AEO from 1 large team.',
    'You are a consumer or eCommerce brand as well as B2B.',
    'You want creator and TikTok programs.',
    'You work in healthcare or fintech.',
  ],
  pickDraft: [
    'You sell to developers and want every piece checked by an engineer.',
    'You want newsletter, podcast and community sponsorships plus a 7,000+ developer network.',
    'You need technical documentation.',
    'You want to see the price before the first call: from $9,000 a month.',
  ],
  faqs: [
    {
      question: 'How is Draft.dev different from NoGood?',
      answer:
        'NoGood runs full-funnel growth marketing for B2B, SaaS and consumer brands. Draft.dev is built for developer tools and AI platforms: an engineer checks every piece, and we run sponsorships, documentation and a 7,000+ developer network alongside SEO, AI search and paid ads.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        "NoGood doesn't publish prices. Draft.dev plans start at $9,000 a month, with a 3-month minimum, then month to month.",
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
        label: 'Built for',
        draft: 'Developer tools and AI platforms, from launch to scale',
        them: 'B2B, SaaS, consumer, healthcare and fintech brands',
      },
      {
        label: 'Who checks the content',
        draft: 'An engineer checks every piece and tests the code',
        them: 'Not stated; content by creators, writers and specialists',
      },
    ],
    reasons: [
      {
        title: 'Built for developer audiences',
        body: 'NoGood works across B2B, SaaS, consumer, healthcare and fintech. We specialize in developer tools and AI platforms, and have published 3,000+ pieces for 100+ of them since 2020.',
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
        body: "NoGood's content team is made up of creators, writers and marketing specialists. At Draft.dev, an engineer checks every piece and tests the code before a technical editor polishes it.",
        stat: {
          value: '17',
          label:
            "Articles we wrote for a developer API platform now rank on Google's first page",
        },
        href: '/case-studies/developer-api-platform',
        cta: 'Read the case study',
      },
      {
        title: 'Developers sharing every piece',
        body: 'NoGood runs creator programs on TikTok and social. We share every piece where developers read, on Reddit, Hacker News, DEV and Hashnode, and line up 300 to 500 developers from our 7,000+ network to share it.',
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
        body: "NoGood doesn't list documentation. We create docs, API reference docs and tested code samples, and keep them up to date as your product changes.",
        quote: {
          text: 'Draft.dev has been an amazing partner, helping us scale our content program by creating thoughtful and technically-sound developer content and training materials.',
          by: 'Randall Degges, Snyk',
        },
        href: '/technical-documentation-for-devtools',
        cta: 'See documentation services',
      },
      {
        title: 'Content that keeps ranking',
        body: 'We write for the questions developers search for, so a single piece keeps bringing in readers long after it is published.',
        stat: {
          value: '70,000+',
          label: 'Visitors to 1 article we wrote for Loft Labs',
        },
        href: '/case-studies/loft-labs',
        cta: 'Read the case study',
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
    keyRows: ['who', 'builtFor', 'network', 'distribution', 'docs', 'pricing'],
    quotes: ['Dawn Parzych', 'Tony Chan', 'Jenny Medeiros'],
  },
  sources: [
    'https://nogood.io/',
    'https://nogood.io/llms.txt',
    'https://nogood.io/about-us/',
    'https://nogood.io/content-marketing/',
    'https://nogood.io/answer-engine-optimization-aeo/',
  ],
  checked: 'December 1, 2026',
}
