// Draft.dev vs Omniscient Digital: everything on /compare/omniscient-digital.
// Omniscient Digital facts come from beomniscient.com, checked on the date in
// `checked`.

import type { Competitor } from '../data'
import {
  draftAiAnswer,
  draftGtmAnswer,
  draftResultsAnswer,
  draftWhoAnswer,
} from '../shared'

export const omniscientDigital: Competitor = {
  slug: 'omniscient-digital',
  name: 'Omniscient Digital',
  category: 'Other agencies',
  tagline: 'An Omniscient Digital alternative for developer tool companies',
  verdict:
    'Draft.dev runs paid ads and sponsorships next to SEO and AI search for developer tools. Omniscient Digital does organic growth for B2B, from $120,000 a year.',
  summary: {
    draft:
      'A GTM agency for developer tools and AI platforms since 2020, trusted by 100+ companies including Docker, JetBrains and Cloudflare.',
    them: 'An organic growth agency for B2B brands, with 30+ people across 10 countries. It covers SEO, AEO, content, digital PR and original research.',
  },
  facts: {
    who: null,
    network: '30+ people across 10 countries',
    based: 'Austin and New York, with a remote team',
    builtFor: 'B2B software companies',
    content: 'No set volume; it says volume is an input, not a strategy',
    docs: null,
    video: null,
    aeo: 'Yes, a dedicated AEO service',
    aiTracking: 'Visibility, recommendations and citations, tied to pipeline',
    paid: 'Organic growth only; not for teams that mainly need paid media',
    distribution: 'Digital PR and authority building',
    pricing: 'From $120,000 a year; most engagements $250,000 to $500,000',
    minTerm: null,
    start: null,
    revisions: null,
  },
  pickThem: [
    'You want SEO and AEO tied closely to pipeline reporting.',
    'You want digital PR and original research in the same program.',
    'You are a mid-market or enterprise B2B company with $120,000+ a year to spend.',
    'You want a focused program built on a few high-impact moves, not a set content volume.',
  ],
  pickDraft: [
    'You want paid ads and newsletter, podcast and community sponsorships alongside organic growth.',
    'You want every piece checked by an engineer who tests the code.',
    'You want 300 to 500 developers from our 7,000+ network lined up to share each piece.',
    'You want to start from $9,000 a month, then go month to month after 3 months.',
  ],
  faqs: [
    {
      question: 'How is Draft.dev different from Omniscient Digital?',
      answer:
        'Omniscient Digital is an organic growth agency for B2B brands and says it is not the right fit if paid media is your main need. Draft.dev is built for developer tools and AI platforms: an engineer checks every piece, and we run paid ads, sponsorships and a 7,000+ developer network alongside SEO and AI search.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        'Omniscient Digital says full-service engagements start at $120,000 a year, and most run $250,000 to $500,000. Draft.dev plans start at $9,000 a month, with a 3-month minimum, then month to month.',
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
        them: 'From $120,000 a year; most run $250,000 to $500,000',
      },
      {
        label: 'Paid channels',
        draft: 'Paid ads, plus newsletter, podcast and community sponsorships',
        them: 'Organic growth only; not for teams that mainly need paid media',
      },
      {
        label: 'Who checks the content',
        draft: 'An engineer checks every piece and tests the code',
        them: 'Not stated on its site',
      },
    ],
    reasons: [
      {
        title: 'Paid and organic together',
        body: 'Omniscient Digital says it is not the right partner if paid media is your main need. We run SEO and AI search, and add paid ads and newsletter, podcast and community sponsorships.',
        stat: {
          value: '211%',
          label:
            'More blog traffic for Status Hero, with 40 hours saved every week',
        },
        href: '/case-studies/status-hero',
        cta: 'Read the case study',
      },
      {
        title: 'Engineers check every piece',
        body: "Omniscient Digital doesn't say who checks its content. At Draft.dev, an engineer checks every piece and tests the code before a technical editor polishes it.",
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
        body: 'Omniscient Digital works with B2B brands broadly. We specialize in developer tools and AI platforms, and have published 3,000+ pieces for 100+ of them since 2020.',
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
        body: 'Omniscient Digital builds authority through digital PR. We share every piece on Reddit, Hacker News, DEV, Hashnode and LinkedIn, and shortlist 300 to 500 developers from our 7,000+ network to share it.',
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
        body: "Omniscient Digital doesn't list documentation or video. We create docs, including API reference docs, and run a full video marketing service.",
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
    keyRows: ['paid', 'who', 'builtFor', 'distribution', 'docs', 'pricing'],
    quotes: ['Abhishek Iyer', 'Dawn Parzych', 'Jenny Medeiros'],
  },
  sources: [
    'https://beomniscient.com/',
    'https://beomniscient.com/about/',
    'https://beomniscient.com/ai-info/',
    'https://beomniscient.com/services/faqs/',
  ],
  checked: 'December 1, 2026',
}
