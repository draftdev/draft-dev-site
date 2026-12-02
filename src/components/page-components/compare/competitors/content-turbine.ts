// Draft.dev vs Content Turbine: everything on /compare/content-turbine.
// Content Turbine facts come from contentturbine.com, checked on the date in `checked`.

import type { Competitor } from '../data'
import {
  draftAiAnswer,
  draftGtmAnswer,
  draftResultsAnswer,
  draftWhoAnswer,
} from '../shared'

export const contentTurbine: Competitor = {
  slug: 'content-turbine',
  name: 'Content Turbine',
  category: 'More DevTool agencies',
  tagline: 'A Content Turbine alternative for developer tool companies',
  verdict:
    'Draft.dev has engineers test every piece and a 7,000+ developer network to share it. Content Turbine drafts with AI, then has subject-matter experts review it.',
  summary: {
    draft:
      'A GTM agency for developer tools and AI platforms since 2020, trusted by 100+ companies including Docker, JetBrains and Cloudflare.',
    them: 'A technical content agency for B2B software and developer-tool companies. It creates guides, docs, sample apps and thought leadership, optimized for search and AI answers.',
  },
  facts: {
    who: 'AI drafts, checked by subject-matter experts and human editors',
    network: null,
    based: null,
    builtFor: 'B2B software and developer-tool companies',
    content:
      'Guides, tutorials, docs, sample apps, case studies and thought leadership',
    docs: 'Yes: quickstarts, tutorials, API docs and sample apps',
    video: null,
    aeo: 'Yes, a dedicated AEO service',
    aiTracking: 'Citation share and pipeline',
    paid: null,
    distribution: null,
    pricing: 'Not published; sold as packages',
    minTerm: null,
    start: null,
    revisions: null,
  },
  pickThem: [
    'You want quickstarts, API docs and sample apps.',
    'You want LinkedIn ghostwriting for your founders.',
    'You want interview-led customer case studies.',
    'You want to start with a free 30-minute discovery call.',
  ],
  pickDraft: [
    'You want every piece checked by an engineer who tests the code.',
    'You want 300 to 500 developers from our 7,000+ network lined up to share each piece.',
    'You want paid ads and newsletter, podcast and community sponsorships.',
    'You want video tutorials and a full video marketing service.',
  ],
  faqs: [
    {
      question: 'How is Draft.dev different from Content Turbine?',
      answer:
        'Content Turbine drafts with AI and has subject-matter experts review the work, then optimizes it for search and AI answers. Draft.dev has an engineer check every piece and test the code, and adds paid ads, sponsorships and a 7,000+ developer network.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        "Content Turbine doesn't publish prices; it sells packages. Draft.dev plans start at $9,000 a month, with a 3-month minimum, then month to month.",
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
        them: 'Not published; sold as packages',
      },
      {
        label: 'Who checks the content',
        draft: 'An engineer checks every piece and tests the code',
        them: 'Subject-matter experts and editors review AI drafts',
      },
      {
        label: 'Distribution',
        draft:
          'Reddit, Hacker News, newsletters and our 7,000+ developer network',
        them: 'Not listed among its services',
      },
    ],
    reasons: [
      {
        title: 'Engineers check every piece',
        body: 'Content Turbine uses AI for research and drafting, then experts review it. At Draft.dev, an engineer checks every piece and tests the code before a technical editor polishes it.',
        stat: {
          value: '17',
          label:
            "Articles we wrote for a developer API platform now rank on Google's first page",
        },
        href: '/case-studies/developer-api-platform',
        cta: 'Read the case study',
      },
      {
        title: 'Distribution on every piece',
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
        title: 'More than content',
        body: 'Content Turbine creates and optimizes content. We run your go-to-market around it: SEO, AI search, paid ads, Reddit and newsletter, podcast and community sponsorships.',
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
        body: 'We have published 3,000+ pieces for 100+ developer tool and AI companies since 2020.',
        stat: {
          value: '100+',
          label:
            'Client companies since 2020, including Docker, JetBrains and Cloudflare',
        },
        href: '/technical-content-examples',
        cta: 'See work we did for clients',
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
    keyRows: ['who', 'distribution', 'paid', 'video', 'network', 'pricing'],
    quotes: ['Rich Burroughs', 'Tony Chan', 'Emily Blitstein'],
  },
  sources: [
    'https://www.contentturbine.com/',
    'https://www.contentturbine.com/llms.txt',
  ],
  checked: 'December 1, 2026',
}
