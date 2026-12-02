// Draft.dev vs Campfire Labs: everything on /compare/campfire-labs.
// Campfire Labs facts come from campfirelabs.co, checked on the date in
// `checked`.

import type { Competitor } from '../data'
import {
  draftAiAnswer,
  draftGtmAnswer,
  draftResultsAnswer,
  draftWhoAnswer,
} from '../shared'

export const campfireLabs: Competitor = {
  slug: 'campfire-labs',
  name: 'Campfire Labs',
  category: 'Other agencies',
  tagline: 'A Campfire Labs alternative for developer tool companies',
  verdict:
    'Draft.dev draws on 300+ engineers to write and check developer content. Campfire Labs is a 12-person B2B content agency offering research reports and earned media.',
  summary: {
    draft:
      'A GTM agency for developer tools and AI platforms since 2020, trusted by 100+ companies including Docker, JetBrains and Cloudflare.',
    them: 'A B2B content agency founded in 2018, with 12 full-time employees. It offers content strategy, content creation, research reports and earned media, with prices on its site.',
  },
  facts: {
    who: 'Senior strategists, ex-journalists and writers',
    network: '12 full-time employees',
    based: 'A distributed team across the US and Canada',
    builtFor: 'B2B brands',
    content: '2, 4 or 6 pieces a month, by plan',
    docs: null,
    video: null,
    aeo: 'Yes, SEO and GEO built into its content',
    aiTracking: 'AI-citation and visibility tracking on the $15,000 plan',
    paid: null,
    distribution:
      'Owned channels, LinkedIn and newsletter, syndication and earned media',
    pricing: 'Retainers from $5,000 to $15,000 a month',
    minTerm: '3 months',
    start: null,
    revisions: null,
  },
  pickThem: [
    'You want original research reports, from $28,000 per report.',
    'You want earned media and byline placements.',
    'You want writers with a journalism background.',
    'You are a B2B company outside developer tools.',
  ],
  pickDraft: [
    'You sell to developers and want every piece checked by an engineer.',
    'You want paid ads, sponsorships and a 7,000+ developer network.',
    'You need technical documentation or video.',
    'You want AI citations tracked on every plan, not only the top one.',
  ],
  faqs: [
    {
      question: 'How is Draft.dev different from Campfire Labs?',
      answer:
        'Campfire Labs is a 12-person B2B content agency offering research reports and earned media. Draft.dev is built for developer tools and AI platforms: an engineer checks every piece, and we also run paid ads, sponsorships and a 7,000+ developer network.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        'Campfire Labs publishes retainers from $5,000 to $15,000 a month, with a 3-month minimum, and research reports from $28,000. Draft.dev plans start at $9,000 a month, with a 3-month minimum, then month to month.',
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
        them: 'From $5,000 to $15,000 a month, by plan',
      },
      {
        label: 'Team',
        draft: 'A network of 300+ engineers and subject matter experts',
        them: '12 full-time employees',
      },
      {
        label: 'Who checks the content',
        draft: 'An engineer checks every piece and tests the code',
        them: 'Not stated; written by strategists and ex-journalists',
      },
    ],
    reasons: [
      {
        title: 'Engineers check every piece',
        body: "Campfire Labs' team is made up of strategists, ex-journalists and writers. At Draft.dev, an engineer checks every piece and tests the code before a technical editor polishes it.",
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
        body: 'Campfire Labs has 12 full-time employees. Our network of 300+ engineers and subject matter experts lets us add capacity as your plan grows.',
        quote: {
          text: 'Their capacity to deliver high-quality, specialized articles allows us to consistently engage our audience with valuable material.',
          by: 'Nicholas DeWald, Prove',
        },
        href: '/content-production',
        cta: 'See content production',
      },
      {
        title: 'Built for developer tools',
        body: 'Campfire Labs works with B2B brands broadly and lists 50+ clients. We specialize in developer tools and AI platforms, and have worked with 100+ of them since 2020.',
        stat: {
          value: '100+',
          label:
            'Client companies since 2020, including Docker, JetBrains and Cloudflare',
        },
        href: '/technical-content-examples',
        cta: 'See work we did for clients',
      },
      {
        title: 'Paid ads and a developer network',
        body: 'Campfire Labs distributes through owned channels and earned media. We also run paid ads and sponsorships, and shortlist 300 to 500 developers from our 7,000+ network to share each piece.',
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
        body: "Campfire Labs doesn't list documentation or video. We create docs, including API reference docs, and run a full video marketing service.",
        quote: {
          text: 'Draft.dev has been an amazing partner, helping us scale our content program by creating thoughtful and technically-sound developer content and training materials.',
          by: 'Randall Degges, Snyk',
        },
        href: '/technical-documentation-for-devtools',
        cta: 'See documentation services',
      },
      {
        title: 'AI citations tracked on every plan',
        body: 'Campfire Labs tracks AI citations on its $15,000 plan. We track them every month across ChatGPT, Claude, Perplexity and Google AI Overviews, on every plan.',
        stat: {
          value: '8 weeks',
          label:
            'For a business banking platform to get cited by AI assistants, on a brand new blog',
        },
        href: '/case-studies/business-banking-platform',
        cta: 'Read the case study',
      },
    ],
    keyRows: ['who', 'network', 'builtFor', 'paid', 'aiTracking', 'pricing'],
    quotes: ['Abhishek Iyer', 'Dawn Parzych', 'Jenny Medeiros'],
  },
  sources: [
    'https://www.campfirelabs.co/',
    'https://www.campfirelabs.co/services',
    'https://www.campfirelabs.co/company',
  ],
  checked: 'December 1, 2026',
}
