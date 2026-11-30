// Draft.dev vs Discovered Labs: everything on /compare/discovered-labs.
// Discovered Labs facts come from discoveredlabs.com, checked on the date in
// `checked`.

import type { Competitor } from '../data'
import {
  draftAiAnswer,
  draftGtmAnswer,
  draftResultsAnswer,
  draftWhoAnswer,
} from '../shared'

export const discoveredLabs: Competitor = {
  slug: 'discovered-labs',
  name: 'Discovered Labs',
  category: 'Other agencies',
  tagline: 'A Discovered Labs alternative for developer tool companies',
  verdict:
    'Draft.dev pairs engineer-checked developer content with paid ads and sponsorships. Discovered Labs sells SEO and AEO retainers for B2B SaaS.',
  summary: {
    draft:
      'A GTM agency for developer tools and AI platforms since 2020, trusted by 100+ companies including Docker, JetBrains and Cloudflare.',
    them: 'An organic search agency for B2B SaaS, founded in 2024, combining SEO and AEO. It publishes its prices and tracks AI visibility with its own tool.',
  },
  facts: {
    who: 'A pod of SEOs, off-page specialists, editors and AI/ML engineers',
    network: 'A 4-person pod on the entry plan',
    based: null,
    builtFor: 'Series A+ B2B SaaS companies',
    content:
      'Up to 20 content units a month on the entry plan: new blogs and refreshes',
    docs: null,
    video: null,
    aeo: 'Yes, the core service',
    aiTracking:
      'Own AI Visibility Tracker across ChatGPT, Claude, Perplexity, Gemini and Google AI Overviews, reported monthly',
    paid: null,
    distribution:
      'Reddit engagement (10 mentions a month on the entry plan) and link building',
    pricing:
      'From €6,995 a month on a 6-month commitment, or €7,995 month to month',
    minTerm: 'Month to month, or 3 or 6 months for a lower rate',
    start: null,
    revisions: null,
  },
  pickThem: [
    'You want published prices before the first call.',
    'You want month-to-month terms.',
    "You want AI visibility tracked with the agency's own tool.",
    'You want an agency focused only on organic search: SEO, AEO and Reddit.',
  ],
  pickDraft: [
    'You sell to developers and want every piece checked by an engineer.',
    'You want paid ads and newsletter, podcast and community sponsorships alongside organic search.',
    'You want 300 to 500 developers from our 7,000+ network lined up to share each piece.',
    'You need technical documentation or video.',
  ],
  faqs: [
    {
      question: 'How is Draft.dev different from Discovered Labs?',
      answer:
        'Discovered Labs focuses on SEO and AEO for B2B SaaS. Draft.dev is built for developer tools and AI platforms: an engineer checks every piece, and we also run paid ads, sponsorships, documentation and a 7,000+ developer network.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        'Discovered Labs publishes plans from €6,995 a month on a 6-month commitment, or €7,995 month to month. Draft.dev plans start at $9,000 a month for strategy, content and distribution, with a 3-month minimum, then month to month.',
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
        them: 'From €6,995 a month on a 6-month commitment',
      },
      {
        label: 'Who checks the content',
        draft: 'An engineer checks every piece and tests the code',
        them: 'Editors, working with SEOs and AI/ML engineers',
      },
      {
        label: 'Track record',
        draft: '100+ client companies since 2020, with 3,000+ pieces published',
        them: 'Founded in 2024',
      },
    ],
    reasons: [
      {
        title: 'Engineers check every piece',
        body: 'Discovered Labs uses editors and its own content framework. At Draft.dev, an engineer checks every piece and tests the code before a technical editor polishes it.',
        stat: {
          value: '17',
          label:
            "Articles we wrote for a developer API platform now rank on Google's first page",
        },
        href: '/case-studies/developer-api-platform',
        cta: 'Read the case study',
      },
      {
        title: 'More than organic search',
        body: 'Discovered Labs focuses on organic search. We run SEO and AI search too, and add paid ads and newsletter, podcast and community sponsorships.',
        stat: {
          value: '211%',
          label:
            'More blog traffic for Status Hero, with 40 hours saved every week',
        },
        href: '/case-studies/status-hero',
        cta: 'Read the case study',
      },
      {
        title: 'A developer network on every piece',
        body: "Discovered Labs' plans include 10 to 20 Reddit mentions a month. We share every piece on Reddit, Hacker News, DEV, Hashnode and LinkedIn, and shortlist 300 to 500 developers from our 7,000+ network to share it.",
        stat: {
          value: '60+',
          label:
            'Placements for one product launch, shared by developers in our network',
        },
        href: '/influencer-distribution-for-devtools',
        cta: 'See influencer distribution',
      },
      {
        title: 'Six years of client results',
        body: 'Discovered Labs was founded in 2024. We have published 3,000+ pieces for 100+ developer tool and AI companies since 2020.',
        stat: {
          value: '100+',
          label:
            'Client companies since 2020, including Docker, JetBrains and Cloudflare',
        },
        href: '/technical-content-examples',
        cta: 'See work we did for clients',
      },
      {
        title: 'Docs and video too',
        body: "Discovered Labs doesn't list documentation or video. We create docs, including API reference docs, and run a full video marketing service.",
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
    keyRows: ['who', 'paid', 'distribution', 'docs', 'video', 'pricing'],
    quotes: ['Dawn Parzych', 'Jenny Medeiros', 'Nicholas DeWald'],
  },
  sources: [
    'https://discoveredlabs.com/',
    'https://discoveredlabs.com/about',
    'https://discoveredlabs.com/llms.txt',
    'https://discoveredlabs.com/pricing',
    'https://discoveredlabs.com/technology/ai-visibility-tracker',
  ],
  checked: 'November 30, 2026',
}
