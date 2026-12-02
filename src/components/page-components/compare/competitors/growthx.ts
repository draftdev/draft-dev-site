// Draft.dev vs GrowthX: everything on /compare/growthx.
// GrowthX facts come from growthx.ai, checked on the date in `checked`.

import type { Competitor } from '../data'
import {
  draftAiAnswer,
  draftGtmAnswer,
  draftResultsAnswer,
  draftWhoAnswer,
} from '../shared'

export const growthx: Competitor = {
  slug: 'growthx',
  name: 'GrowthX',
  category: 'Other agencies',
  tagline: 'A GrowthX alternative for developer tool companies',
  verdict:
    'Draft.dev is an agency that does the work, with an engineer testing every piece. GrowthX sells an AI growth platform that maps buyer questions and writes content.',
  summary: {
    draft:
      'A GTM agency for developer tools and AI platforms since 2020, trusted by 100+ companies including Docker, JetBrains and Cloudflare.',
    them: 'An AI growth platform for SEO, AI visibility, content workflows and reporting, with services run as AI workflows refined by experts. It says it learned from 100+ customers.',
  },
  facts: {
    who: 'AI-driven workflows, refined by its experts',
    network: null,
    based: 'Fully remote',
    builtFor: 'B2B companies',
    content: null,
    docs: null,
    video: null,
    aeo: 'Yes, SEO and AI visibility in one platform',
    aiTracking: 'AI visibility and reporting in its own platform',
    paid: null,
    distribution: null,
    pricing: 'Not published',
    minTerm: null,
    start: null,
    revisions: null,
  },
  pickThem: [
    'You want a platform your own team uses to plan, write and measure content.',
    'You want SEO, AI visibility, content workflows and reporting in one place.',
    'You would rather pay for a system than for hours.',
    'You want founders who ran growth at HashiCorp, Deepgram and Scale AI.',
  ],
  pickDraft: [
    'You want an agency to do the work, with an engineer testing the code in every piece.',
    'You want paid ads, sponsorships and a 7,000+ developer network.',
    'You need technical documentation or video.',
    'You want an agency built for developer tools and AI platforms.',
  ],
  faqs: [
    {
      question: 'How is Draft.dev different from GrowthX?',
      answer:
        'GrowthX sells an AI growth platform with services run as AI workflows. Draft.dev is an agency that does the work: an engineer tests the code in every piece, and we run SEO, AI search, paid ads, sponsorships and a 7,000+ developer network.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        "GrowthX doesn't publish prices. Draft.dev plans start at $9,000 a month, with a 3-month minimum, then month to month.",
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
        label: 'What you get',
        draft: 'A team that writes, tests and distributes your content',
        them: 'A platform for SEO, AI visibility, content and reporting',
      },
      {
        label: 'Who checks the content',
        draft: 'An engineer checks every piece and tests the code',
        them: 'AI workflows, refined by its experts',
      },
    ],
    reasons: [
      {
        title: 'Engineers check every piece',
        body: 'GrowthX runs content through AI workflows refined by experts. At Draft.dev, an engineer checks every piece and tests the code before a technical editor polishes it.',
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
        body: 'GrowthX serves B2B companies broadly. We specialize in developer tools and AI platforms, and have published 3,000+ pieces for 100+ of them since 2020.',
        stat: {
          value: '100+',
          label:
            'Client companies since 2020, including Docker, JetBrains and Cloudflare',
        },
        href: '/technical-content-examples',
        cta: 'See work we did for clients',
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
        title: 'More than organic search',
        body: 'GrowthX focuses on SEO and AI visibility. We run those too, and add paid ads and newsletter, podcast and community sponsorships.',
        stat: {
          value: '211%',
          label:
            'More blog traffic for Status Hero, with 40 hours saved every week',
        },
        href: '/case-studies/status-hero',
        cta: 'Read the case study',
      },
      {
        title: 'Docs and video too',
        body: "GrowthX doesn't list documentation or video. We create docs, including API reference docs, and run a full video marketing service.",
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
    keyRows: ['who', 'builtFor', 'distribution', 'paid', 'docs', 'pricing'],
    quotes: ['Abhishek Iyer', 'Dawn Parzych', 'Jenny Medeiros'],
  },
  sources: ['https://growthx.ai/', 'https://growthx.ai/about'],
  checked: 'December 1, 2026',
}
