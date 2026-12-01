// Draft.dev vs Optimist: everything on /compare/optimist.
// Optimist facts come from yesoptimist.com, checked on the date in `checked`.

import type { Competitor } from '../data'
import {
  draftAiAnswer,
  draftGtmAnswer,
  draftResultsAnswer,
  draftWhoAnswer,
} from '../shared'

export const optimist: Competitor = {
  slug: 'optimist',
  name: 'Optimist',
  category: 'Other agencies',
  tagline: 'An Optimist alternative for developer tool companies',
  verdict:
    'Draft.dev writes, tests and ships the content itself. Optimist is a founder-led SEO and AEO consultancy that equips your team and refers production to partners.',
  summary: {
    draft:
      'A GTM agency for developer tools and AI platforms since 2020, trusted by 100+ companies including Docker, JetBrains and Cloudflare.',
    them: 'A founder-led SEO and AEO consultancy for B2B tech and SaaS, in business since 2016. Its founder leads strategy, your team does the work, and it refers done-for-you production to partners.',
  },
  facts: {
    who: 'Founder-led strategy; your team or its partners do the production',
    network: 'A network of freelance strategists, operators and creators',
    based: null,
    builtFor: 'B2B tech and SaaS, from Series A to IPO',
    content: 'Strategy, briefs, roadmaps and frameworks for your team',
    docs: null,
    video: null,
    aeo: 'Yes, in every engagement',
    aiTracking: 'Weekly AI visibility tracking on retainers',
    paid: null,
    distribution: null,
    pricing: 'Consulting from $3,000 a month',
    minTerm: 'Month to month, with no long-term contract',
    start: null,
    revisions: null,
  },
  pickThem: [
    'You want to work directly with the founder, who has nearly 20 years in SEO.',
    'Your own team will write and needs strategy, briefs and frameworks.',
    'You want month-to-month consulting from $3,000 a month.',
    'You are in fintech, retail tech, HR tech or health tech.',
  ],
  pickDraft: [
    'You want a team to write and publish the content for you, checked by engineers.',
    'You want paid ads, sponsorships and a 7,000+ developer network.',
    'You need technical documentation or video.',
    'You want ready-to-publish content every week.',
  ],
  faqs: [
    {
      question: 'How is Draft.dev different from Optimist?',
      answer:
        'Optimist is a founder-led consultancy that equips your team and refers done-for-you production to partners. Draft.dev creates the content for you, checked by engineers, and runs SEO, AI search, paid ads, sponsorships and distribution.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        'Optimist publishes consulting from $3,000 a month, month to month; writing is done by your team or its partners. Draft.dev plans start at $9,000 a month for strategy, content and distribution, with a 3-month minimum, then month to month.',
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
        them: 'From $3,000 a month for consulting; writing not included',
      },
      {
        label: 'Who does the work',
        draft:
          'Our team and 300+ engineers research, write and test every piece',
        them: 'Your team, or partners it refers you to',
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
        title: 'A team that does the work',
        body: 'Optimist says it is a strategic operator, not a production vendor, and refers done-for-you work to partners. We research, write, test and edit every piece, then distribute it.',
        stat: {
          value: '3,000+',
          label: 'Pieces published for 100+ client companies since 2020',
        },
        href: '/technical-content-examples',
        cta: 'See work we did for clients',
      },
      {
        title: 'Engineers check every piece',
        body: 'An engineer checks every piece and tests the code before a technical editor polishes it, so your team reviews finished work, not briefs.',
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
        title: 'More than organic search',
        body: 'Optimist focuses on SEO and AEO. We run those too, and add paid ads and newsletter, podcast and community sponsorships.',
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
        body: "Optimist doesn't list documentation or video. We create docs, including API reference docs, and run a full video marketing service.",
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
    keyRows: ['who', 'content', 'distribution', 'paid', 'docs', 'pricing'],
    quotes: ['Rich Burroughs', 'Tony Chan', 'Emily Blitstein'],
  },
  sources: [
    'https://www.yesoptimist.com/about/',
    'https://www.yesoptimist.com/full-service-seo/',
    'https://www.yesoptimist.com/seo-consulting/',
  ],
  checked: 'December 1, 2026',
}
