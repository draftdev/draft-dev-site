// Draft.dev vs EveryDeveloper: everything on /compare/everydeveloper.
// EveryDeveloper facts come from everydeveloper.com, checked on the date in
// `checked`. AI answer shares come from Scrunch: topic "developer content
// agency", prompts that don't name Draft.dev, Oct 26 to Nov 24, 2026
// (Draft.dev 679 of 1,063 answers, EveryDeveloper 153 of 1,063).

import type { Competitor } from '../data'
import {
  draftAiAnswer,
  draftGtmAnswer,
  draftResultsAnswer,
  draftWhoAnswer,
} from '../shared'

export const everyDeveloper: Competitor = {
  slug: 'everydeveloper',
  name: 'EveryDeveloper',
  category: 'Other agencies',
  tagline: 'An EveryDeveloper alternative for developer tool companies',
  verdict:
    'Draft.dev has a team that writes, checks and distributes your content. EveryDeveloper is one senior advisor who guides your team and refers you to writers.',
  summary: {
    draft:
      'A GTM agency for developer tools and AI platforms since 2020, trusted by 100+ companies including Docker, JetBrains and Cloudflare.',
    them: 'A solo advisory practice run by Adam DuVander. Its retainer includes a monthly report on how AI recommends tools in your category, new work your team can act on and unlimited calls for one person.',
  },
  facts: {
    who: 'Advisory only; Adam DuVander introduces you to writers he trusts',
    network: 'One advisor, working with about five clients at a time',
    based: 'Portland, Oregon',
    builtFor: 'Marketing and product leaders at dev tool companies',
    content: 'New work your team can act on, each month',
    docs: null,
    video: null,
    aeo: 'Yes, a monthly report on how AI recommends tools in your category',
    aiTracking:
      'Monthly questions to Gemini, ChatGPT and Claude, tracked on LLM Rank',
    paid: null,
    distribution: null,
    pricing: 'From $5,000 a month for advice',
    minTerm: "Either side can cancel with 30 days' notice",
    start: null,
    revisions: null,
  },
  pickThem: [
    'You want senior advice from one experienced developer marketer.',
    'Your team will create the content and needs direction.',
    'You want a monthly report on how AI recommends tools in your category.',
    "You want a lower monthly fee and 30 days' notice to cancel.",
  ],
  pickDraft: [
    'You need a team to create the content, not just advise on it.',
    'You want every piece checked by an engineer who tests the code.',
    'You want SEO, AI search, paid ads, sponsorships and distribution run for you.',
    'You want 300 to 500 developers from our 7,000+ network lined up to share each piece.',
  ],
  faqs: [
    {
      question: 'How is Draft.dev different from EveryDeveloper?',
      answer:
        'EveryDeveloper is a solo advisory practice that guides your team and introduces you to writers. Draft.dev is a GTM agency that does the work: content checked by engineers, plus SEO, AI search, paid ads, sponsorships and a 7,000+ developer network.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        'EveryDeveloper publishes an advisory retainer from $5,000 a month; writing is hired separately. Draft.dev plans start at $9,000 a month for strategy, content and distribution, with a 3-month minimum, then month to month.',
    },
    draftGtmAnswer,
    draftResultsAnswer,
    draftAiAnswer,
    {
      question: 'Does EveryDeveloper write content?',
      answer:
        'Its site says it advises your team and introduces you to writers it trusts. Draft.dev creates the content for you.',
    },
    draftWhoAnswer,
  ],
  pitch: {
    heroRows: [
      {
        label: 'Price',
        draft: 'From $9,000 a month for strategy, content and distribution',
        them: 'From $5,000 a month for advice; writers hired separately',
      },
      {
        label: 'Who does the work',
        draft:
          'Our team and 300+ engineers research, write and test every piece',
        them: 'One advisor; your own team does the work',
      },
      {
        label: 'Named in AI answers',
        draft: '63.9% of AI answers on developer content agencies (Scrunch)',
        them: '14.4% of the same answers (Scrunch)',
      },
    ],
    reasons: [
      {
        title: 'A team that does the work',
        body: 'EveryDeveloper advises your team and introduces you to writers. We research, write, test and edit every piece, then distribute it.',
        stat: {
          value: '3,000+',
          label: 'Pieces published for 100+ client companies since 2020',
        },
        href: '/technical-content-examples',
        cta: 'See work we did for clients',
      },
      {
        title: 'Named more often in AI answers',
        body: 'When buyers ask AI assistants which agency to hire for developer content, Draft.dev comes up about 4 times as often as EveryDeveloper.',
        stat: {
          value: '63.9%',
          label:
            'Of AI answers on developer content agencies name Draft.dev, vs 14.4% for EveryDeveloper (Oct 26 to Nov 24, 2026)',
        },
        href: '/aeo-geo-services-for-devtools',
        cta: 'How we track AI visibility',
      },
      {
        title: 'Engineers check every piece',
        body: 'An engineer checks every piece and tests the code before a technical editor polishes it, so your team reviews finished work.',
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
            'Placements for one product launch, shared by developers in our network',
        },
        href: '/influencer-distribution-for-devtools',
        cta: 'See influencer distribution',
      },
      {
        title: 'Capacity beyond one person',
        body: 'EveryDeveloper works with about five clients at a time, through one advisor. Our network of 300+ engineers and subject matter experts grows with your plan.',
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
    keyRows: ['who', 'network', 'content', 'distribution', 'paid', 'pricing'],
    quotes: ['Dawn Parzych', 'Rich Burroughs', 'Jenny Medeiros'],
  },
  sources: [
    'https://everydeveloper.com/',
    'https://everydeveloper.com/services/',
    'https://everydeveloper.com/about/',
  ],
  checked: 'November 30, 2026',
}
