// Draft.dev vs Grow and Convert: everything on /compare/grow-and-convert.
// Grow and Convert facts come from growandconvert.com, checked on the date in `checked`.

import type { Competitor } from '../data'
import {
  draftAiAnswer,
  draftGtmAnswer,
  draftResultsAnswer,
  draftWhoAnswer,
} from '../shared'

export const growAndConvert: Competitor = {
  slug: 'grow-and-convert',
  name: 'Grow and Convert',
  category: 'Other agencies',
  tagline: 'A Grow and Convert alternative for developer tool companies',
  verdict:
    "Draft.dev starts below Grow and Convert's price, with engineers checking every developer piece. Grow and Convert writes interview-based B2B SaaS articles from $10,000.",
  summary: {
    draft:
      'A GTM agency for developer tools and AI platforms since 2020, trusted by 100+ companies including Docker, JetBrains and Cloudflare.',
    them: 'A content, SEO and GEO agency for B2B SaaS, with around 20 writers and strategists across the US and Europe. It writes from interviews with your experts and also runs paid search.',
  },
  facts: {
    who: 'Its own trained writers, from interviews with your experts',
    network: 'Around 20 writers and strategists',
    based: 'Remote, across the US and Europe',
    builtFor: 'B2B SaaS',
    content: '3 to 5 articles a month',
    docs: null,
    video: null,
    aeo: 'Yes, SEO and GEO, plus AI citation outreach',
    aiTracking: 'Its own tool, Traqer AI',
    paid: 'Paid search management',
    distribution: 'Link building and AI citation outreach',
    pricing: 'From $10,000 a month',
    minTerm: null,
    start: 'Each article takes 3 to 4 weeks, from topic to publishing',
    revisions: null,
  },
  pickThem: [
    'You want a few deep, interview-based articles a month.',
    'You want to work directly with strategists.',
    'You want AI visibility tracked with its own tool, Traqer AI.',
    'You want paid search managed by the same team.',
  ],
  pickDraft: [
    'You want to start from $9,000 a month, with a 3-month minimum.',
    'You want every piece checked by an engineer who tests the code.',
    'You want newsletter, podcast and community sponsorships and a 7,000+ developer network.',
    'You need technical documentation or video.',
  ],
  faqs: [
    {
      question: 'How is Draft.dev different from Grow and Convert?',
      answer:
        'Grow and Convert writes 3 to 5 interview-based articles a month for B2B SaaS. Draft.dev is built for developer tools: an engineer checks every piece, and we run sponsorships, documentation and a 7,000+ developer network.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        'Grow and Convert starts at $10,000 a month. Draft.dev plans start at $9,000 a month, with a 3-month minimum, then month to month.',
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
        them: 'From $10,000 a month',
      },
      {
        label: 'Team',
        draft: 'A network of 300+ engineers and subject matter experts',
        them: 'Around 20 writers and strategists',
      },
      {
        label: 'Who checks the content',
        draft: 'An engineer checks every piece and tests the code',
        them: 'Not stated; written by its own trained writers',
      },
    ],
    reasons: [
      {
        title: 'Capacity that grows with you',
        body: 'Grow and Convert has around 20 writers and strategists. Our network of 300+ engineers and subject matter experts lets us add capacity as your plan grows.',
        quote: {
          text: 'Their capacity to deliver high-quality, specialized articles allows us to consistently engage our audience with valuable material.',
          by: 'Nicholas DeWald, Prove',
        },
        href: '/content-production',
        cta: 'See content production',
      },
      {
        title: 'Engineers check every piece',
        body: "Grow and Convert's writers work from interviews with your experts. At Draft.dev, an engineer checks every piece and tests the code before a technical editor polishes it.",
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
        body: 'Grow and Convert serves B2B SaaS. We specialize in developer tools and AI platforms, and have published 3,000+ pieces for 100+ of them since 2020.',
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
        body: 'Grow and Convert builds links and pitches for AI citations. We share every piece on Reddit, Hacker News, DEV, Hashnode and LinkedIn, and shortlist 300 to 500 developers from our 7,000+ network to share it.',
        stat: {
          value: '60+',
          label:
            'Placements for 1 product launch, shared by developers in our network',
        },
        href: '/influencer-distribution-for-devtools',
        cta: 'See influencer distribution',
      },
      {
        title: 'Docs and video too',
        body: "Grow and Convert doesn't list documentation or video. We create docs, including API reference docs, and run a full video marketing service.",
        quote: {
          text: 'Draft.dev has been an amazing partner, helping us scale our content program by creating thoughtful and technically-sound developer content and training materials.',
          by: 'Randall Degges, Snyk',
        },
        href: '/technical-documentation-for-devtools',
        cta: 'See documentation services',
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
    keyRows: ['content', 'who', 'builtFor', 'distribution', 'docs', 'pricing'],
    quotes: ['Abhishek Iyer', 'Tony Chan', 'Emily Blitstein'],
  },
  sources: [
    'https://www.growandconvert.com/about/',
    'https://www.growandconvert.com/seo-geo-service/',
    'https://www.growandconvert.com/services/saas-content-writing/',
    'https://www.growandconvert.com/paid-search-service-agency/',
  ],
  checked: 'December 1, 2026',
}
