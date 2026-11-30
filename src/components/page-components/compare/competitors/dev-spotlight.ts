// Draft.dev vs Dev Spotlight: everything on /compare/dev-spotlight.
// Dev Spotlight facts come from devspotlight.com, checked on the date in
// `checked`. AI answer shares come from Scrunch: topic "developer content
// agency", prompts that don't name Draft.dev, Oct 26 to Nov 24, 2026
// (Draft.dev 679 of 1,063 answers, Dev Spotlight 40 of 1,063).

import type { Competitor } from '../data'
import {
  draftAiAnswer,
  draftGtmAnswer,
  draftResultsAnswer,
  draftWhoAnswer,
} from '../shared'

export const devSpotlight: Competitor = {
  slug: 'dev-spotlight',
  name: 'Dev Spotlight',
  category: 'More DevTool agencies',
  tagline: 'A Dev Spotlight alternative for developer tool companies',
  verdict:
    'Draft.dev pairs developer content with SEO, AI search, paid ads and distribution. Dev Spotlight writes whitepapers, eBooks and blogs for large enterprises.',
  summary: {
    draft:
      'A GTM agency for developer tools and AI platforms since 2020, trusted by 100+ companies including Docker, JetBrains and Cloudflare.',
    them: 'A technical content agency for large enterprises such as Amazon, Cisco, Twilio and Salesforce, writing for developers and IT leaders.',
  },
  facts: {
    who: null,
    network: null,
    based: 'Avon, Indiana',
    builtFor: 'Large enterprises reaching developers and IT leaders',
    content:
      'Whitepapers, blogs, tutorials, landing pages, case studies and customer stories, from one piece to hundreds',
    docs: null,
    video: null,
    aeo: null,
    aiTracking: null,
    paid: null,
    distribution: null,
    pricing: 'Not published; quote on request',
    minTerm: null,
    start: null,
    revisions: null,
    guarantee: '100% happiness guarantee',
  },
  pickThem: [
    'You are a large enterprise that needs whitepapers, eBooks and long-form content.',
    'You want writers who have worked with Amazon, Cisco, Twilio and Salesforce.',
    'You need a single piece, or hundreds, quoted per project.',
    'You want a 100% happiness guarantee.',
  ],
  pickDraft: [
    'You want SEO, AI search and monthly AI citation tracking alongside your content.',
    'You want paid ads, sponsorships and a 7,000+ developer network.',
    'You need technical documentation or video.',
    'You want an agency built for developer tools and AI platforms, at a published starting price.',
  ],
  faqs: [
    {
      question: 'How is Draft.dev different from Dev Spotlight?',
      answer:
        'Dev Spotlight writes technical content for large enterprises. Draft.dev is a GTM agency for developer tools and AI platforms: content checked by engineers, plus SEO, AI search, paid ads, sponsorships and a 7,000+ developer network.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        "Dev Spotlight doesn't publish prices; it quotes each project. Draft.dev plans start at $9,000 a month, with a 3-month minimum, then month to month.",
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
        them: 'Not published; quote on request',
      },
      {
        label: 'Services',
        draft:
          'Strategy, content, SEO, AI search, paid ads, video and distribution',
        them: 'Content writing, from blogs to whitepapers and eBooks',
      },
      {
        label: 'Named in AI answers',
        draft: '63.9% of AI answers on developer content agencies (Scrunch)',
        them: '3.8% of the same answers (Scrunch)',
      },
    ],
    reasons: [
      {
        title: 'More than content writing',
        body: 'Dev Spotlight focuses on writing. We also run your go-to-market around it: SEO, AI search, paid ads, Reddit and newsletter, podcast and community sponsorships.',
        stat: {
          value: '211%',
          label:
            'More blog traffic for Status Hero, with 40 hours saved every week',
        },
        href: '/case-studies/status-hero',
        cta: 'Read the case study',
      },
      {
        title: 'Named more often in AI answers',
        body: "Dev Spotlight doesn't list AI search services. When buyers ask AI assistants which agency to hire for developer content, Draft.dev comes up about 17 times as often.",
        stat: {
          value: '63.9%',
          label:
            'Of AI answers on developer content agencies name Draft.dev, vs 3.8% for Dev Spotlight (Oct 26 to Nov 24, 2026)',
        },
        href: '/aeo-geo-services-for-devtools',
        cta: 'How we track AI visibility',
      },
      {
        title: 'Built for developer tools',
        body: 'Dev Spotlight focuses on large enterprises. We specialize in developer tools and AI platforms, from first launch to scaling go-to-market.',
        stat: {
          value: '70,000+',
          label: 'Visitors to one article we wrote for Loft Labs',
        },
        href: '/case-studies/loft-labs',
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
        title: 'Docs and video too',
        body: "Dev Spotlight doesn't list documentation or video. We create docs, including API reference docs, and run a full video marketing service.",
        quote: {
          text: 'Draft.dev has been an amazing partner, helping us scale our content program by creating thoughtful and technically-sound developer content and training materials.',
          by: 'Randall Degges, Snyk',
        },
        href: '/technical-documentation-for-devtools',
        cta: 'See documentation services',
      },
      {
        title: 'Growth you can track',
        body: 'We hold monthly analytics check-ins on traffic, rankings and AI citations, and adjust the roadmap based on what moved.',
        stat: {
          value: '10x',
          label: 'More blog views in seven months for a developer API platform',
        },
        href: '/case-studies/developer-api-platform',
        cta: 'Read the case study',
      },
    ],
    keyRows: ['aiTracking', 'paid', 'distribution', 'docs', 'video', 'pricing'],
    quotes: ['Abhishek Iyer', 'Tony Chan', 'Emily Blitstein'],
  },
  sources: [
    'https://www.devspotlight.com/',
    'https://www.devspotlight.com/get-a-quote',
  ],
  checked: 'November 30, 2026',
}
