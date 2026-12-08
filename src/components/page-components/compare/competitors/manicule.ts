// Draft.dev vs Manicule: everything on /compare/manicule.
// Manicule facts come from manicule.com, checked on the date in `checked`.

import type { Competitor } from '../data'
import {
  draftAiAnswer,
  draftGtmAnswer,
  draftResultsAnswer,
  draftWhoAnswer,
} from '../shared'

export const manicule: Competitor = {
  slug: 'manicule',
  name: 'Manicule',
  category: 'More DevTool agencies',
  tagline: 'A Manicule alternative for developer tool companies',
  verdict:
    'Draft.dev goes beyond AI search, with paid ads, sponsorships, video and a 7,000+ developer network. Manicule focuses on AI search for developer tools.',
  summary: {
    draft:
      'A GTM agency for developer tools and AI platforms since 2020, trusted by 100+ companies including Docker, JetBrains and Cloudflare.',
    them: 'An AI-search agency for developer tools. Its team writes docs, technical content and benchmarks, and it also sells software that tracks how AI assistants describe your brand.',
  },
  facts: {
    who: null,
    network: null,
    based: null,
    builtFor: 'Developer tools',
    content:
      'Content strategy, technical blogs, tutorials, customer stories and original benchmarks',
    docs: 'Yes, guides, working examples and API docs, written and maintained',
    video: null,
    aeo: 'Yes, the core service',
    aiTracking:
      'Its own software tracks how ChatGPT, Claude and Gemini describe your brand',
    paid: null,
    distribution: 'Search, Reddit, X, LinkedIn and developer communities',
    pricing: 'Services from $6,999 a month; software from $79 a month',
    minTerm: null,
    start: null,
    revisions: null,
  },
  pickThem: [
    'You want AI-search visibility as the main goal.',
    'You want software to track how AI assistants describe you, from $79 a month.',
    'You want your docs rebuilt and checked against your live API.',
    'You want to see how coding agents like Claude Code use your tool.',
  ],
  pickDraft: [
    'You want paid ads and newsletter, podcast and community sponsorships alongside content.',
    'You want 300 to 500 developers from our 7,000+ network lined up to share each piece.',
    'You want video tutorials and a full video marketing service.',
    'You want a team that has worked with 100+ companies since 2020.',
  ],
  faqs: [
    {
      question: 'How is Draft.dev different from Manicule?',
      answer:
        'Manicule focuses on AI search for developer tools: docs, content, benchmarks and its own tracking software. Draft.dev runs that work too, and adds paid ads, sponsorships, video and a 7,000+ developer network.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        'Manicule publishes services from $6,999 a month and tracking software from $79 a month. Draft.dev plans start at $9,000 a month, with a 3-month minimum, then month to month.',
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
        them: 'Services from $6,999 a month; software from $79 a month',
      },
      {
        label: 'Track record',
        draft: '100+ client companies since 2020, with 3,000+ pieces published',
        them: 'Case studies from 1 client, Supermemory',
      },
      {
        label: 'Paid and sponsorships',
        draft: 'Paid ads, plus newsletter, podcast and community sponsorships',
        them: 'Not listed among its services',
      },
    ],
    reasons: [
      {
        title: 'More than AI search',
        body: 'Manicule focuses on AI search and organic growth. We run those too, and add paid ads and newsletter, podcast and community sponsorships.',
        stat: {
          value: '211%',
          label:
            'More blog traffic for Status Hero, with 40 hours saved every week',
        },
        href: '/case-studies/status-hero',
        cta: 'Read the case study',
      },
      {
        title: '6 years of client results',
        body: 'Manicule publishes case studies from 1 client, Supermemory. We have published 3,000+ pieces for 100+ developer tool and AI companies since 2020.',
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
        body: 'Manicule distributes on Reddit, X and LinkedIn. We share every piece there too, and shortlist 300 to 500 developers from our 7,000+ network to share it.',
        stat: {
          value: '60+',
          label:
            'Placements for 1 product launch, shared by developers in our network',
        },
        href: '/influencer-distribution-for-devtools',
        cta: 'See influencer distribution',
      },
      {
        title: 'Engineers check every piece',
        body: 'An engineer checks every piece, from blog posts to tutorials, and tests the code before a technical editor polishes it.',
        stat: {
          value: '17',
          label:
            "Articles we wrote for a developer API platform now rank on Google's first page",
        },
        href: '/case-studies/developer-api-platform',
        cta: 'Read the case study',
      },
      {
        title: 'Capacity that grows with you',
        body: 'Our network of 300+ engineers and subject matter experts lets us add capacity as your plan grows.',
        quote: {
          text: 'Their capacity to deliver high-quality, specialized articles allows us to consistently engage our audience with valuable material.',
          by: 'Nicholas DeWald, Prove',
        },
        href: '/content-production',
        cta: 'See content production',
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
      'paid',
      'distribution',
      'video',
      'network',
      'aiTracking',
      'pricing',
    ],
    quotes: ['Rich Burroughs', 'Tony Chan', 'Emily Blitstein'],
  },
  sources: [
    'https://manicule.com/',
    'https://manicule.com/services',
    'https://manicule.com/pricing',
  ],
  checked: 'December 1, 2026',
}
