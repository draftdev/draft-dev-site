// Draft.dev vs DevTools Academy: everything on /compare/devtools-academy.
// DevTools Academy facts come from devtoolsacademy.com, checked on the date in `checked`.

import type { Competitor } from '../data'
import {
  draftAiAnswer,
  draftGtmAnswer,
  draftResultsAnswer,
  draftWhoAnswer,
} from '../shared'

export const devtoolsAcademy: Competitor = {
  slug: 'devtools-academy',
  name: 'DevTools Academy',
  category: 'More DevTool agencies',
  tagline: 'A DevTools Academy alternative for developer tool companies',
  verdict:
    'Draft.dev creates the content developers find through search and AI answers. DevTools Academy reaches developers through campaigns with 1,000+ technical creators.',
  summary: {
    draft:
      'A GTM agency for developer tools and AI platforms since 2020, trusted by 100+ companies including Docker, JetBrains and Cloudflare.',
    them: 'A creator-led GTM agency for funded DevTools and AI startups. It runs creator campaigns, launches and hackathons with a network of 1,000+ technical creators.',
  },
  facts: {
    who: 'Independent technical creators from its network',
    network: '1,000+ curated technical creators',
    based: null,
    builtFor: 'Funded DevTools and AI startups',
    content: 'Creator posts and videos, plus launches and hackathons',
    docs: null,
    video: 'Yes, creator videos on YouTube',
    aeo: null,
    aiTracking: null,
    paid: 'Paid creator partnerships, with 0% markup on creator fees',
    distribution:
      'YouTube, X, LinkedIn, Instagram, TikTok, Reddit, Hacker News and newsletters',
    pricing: 'Retainer not published; creator fees passed through at 0% markup',
    minTerm: 'At least a quarter',
    start:
      'Strategy and creator shortlist in 4 to 5 working days; first creator content in week 1 or 2',
    revisions: null,
  },
  pickThem: [
    'You want to reach developers through technical creators and influencers.',
    'You want creator fees passed through at 0% markup, or to pay creators directly.',
    'You want launch campaigns and hackathons.',
    'You want a strategy and creator shortlist within 4 to 5 working days.',
  ],
  pickDraft: [
    'You want content on your own site that keeps ranking and getting cited by AI.',
    'You want every piece checked by an engineer who tests the code.',
    'You want SEO, AI search and monthly AI citation tracking.',
    'You need technical documentation and tutorials.',
  ],
  faqs: [
    {
      question: 'How is Draft.dev different from DevTools Academy?',
      answer:
        'DevTools Academy reaches developers through campaigns with technical creators. Draft.dev creates the content itself, checked by engineers, publishes it on your site, and runs SEO, AI search, paid ads, sponsorships and a 7,000+ developer network.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        "DevTools Academy doesn't publish its retainer; creator fees come on top, passed through at 0% markup, and campaigns last at least a quarter. Draft.dev plans start at $9,000 a month, with a 3-month minimum, then month to month.",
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
        them: 'Retainer not published; creator fees on top, at 0% markup',
      },
      {
        label: 'What you get',
        draft:
          'Engineer-checked articles, tutorials and docs, plus SEO and AI search',
        them: 'Creator campaigns on YouTube, X, LinkedIn, Reddit and newsletters',
      },
      {
        label: 'Where the work lives',
        draft: 'On your own site, where it keeps ranking and getting cited',
        them: "On each creator's own channels",
      },
    ],
    reasons: [
      {
        title: 'Content you own',
        body: "Creator posts live on the creators' channels. Our articles, tutorials and docs live on your site, where they keep bringing in readers long after launch.",
        stat: {
          value: '70,000+',
          label: 'Visitors to 1 article we wrote for Loft Labs',
        },
        href: '/case-studies/loft-labs',
        cta: 'Read the case study',
      },
      {
        title: 'Found in search and AI answers',
        body: "DevTools Academy doesn't list SEO or AI search. We plan every piece for search and AI answers, then track citations every month across ChatGPT, Claude, Perplexity and Google AI Overviews.",
        stat: {
          value: '8 weeks',
          label:
            'For a business banking platform to get cited by AI assistants, on a brand new blog',
        },
        href: '/case-studies/business-banking-platform',
        cta: 'Read the case study',
      },
      {
        title: 'Engineers check every piece',
        body: 'An engineer checks every piece and tests the code before a technical editor polishes it.',
        stat: {
          value: '17',
          label:
            "Articles we wrote for a developer API platform now rank on Google's first page",
        },
        href: '/case-studies/developer-api-platform',
        cta: 'Read the case study',
      },
      {
        title: 'Technical documentation too',
        body: "DevTools Academy doesn't list documentation. We create docs, API reference docs and tested code samples, and keep them up to date as your product changes.",
        quote: {
          text: 'Draft.dev has been an amazing partner, helping us scale our content program by creating thoughtful and technically-sound developer content and training materials.',
          by: 'Randall Degges, Snyk',
        },
        href: '/technical-documentation-for-devtools',
        cta: 'See documentation services',
      },
      {
        title: 'Developer distribution included',
        body: 'Every piece is shared on Reddit, Hacker News, DEV, Hashnode and LinkedIn, and we shortlist 300 to 500 developers from our 7,000+ network to share it, as part of the plan.',
        stat: {
          value: '60+',
          label:
            'Placements for 1 product launch, shared by developers in our network',
        },
        href: '/influencer-distribution-for-devtools',
        cta: 'See influencer distribution',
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
      'content',
      'docs',
      'aeo',
      'aiTracking',
      'distribution',
      'pricing',
    ],
    quotes: ['Abhishek Iyer', 'Dawn Parzych', 'Jenny Medeiros'],
  },
  sources: [
    'https://www.devtoolsacademy.com/',
    'https://www.devtoolsacademy.com/services',
  ],
  checked: 'December 1, 2026',
}
