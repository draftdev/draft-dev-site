// Draft.dev vs Animalz: everything on /compare/animalz.
// Animalz facts come from animalz.co, checked on the date in `checked`.
// AI answer shares come from Scrunch: topic "developer content agency",
// prompts that don't name Draft.dev, Oct 26 to Nov 24, 2026
// (Draft.dev 679 of 1,063 answers, Animalz 278 of 1,063).

import type { Competitor } from '../data'
import {
  draftAiAnswer,
  draftGtmAnswer,
  draftResultsAnswer,
  draftWhoAnswer,
} from '../shared'

export const animalz: Competitor = {
  slug: 'animalz',
  name: 'Animalz',
  category: 'Other agencies',
  tagline: 'An Animalz alternative for developer tool companies',
  verdict:
    'Draft.dev is built for developer audiences, with engineers checking every piece. Animalz is a B2B SaaS content agency of about 130 writers and editors.',
  summary: {
    draft:
      'A GTM agency for developer tools and AI platforms since 2020, trusted by 100+ companies including Docker, JetBrains and Cloudflare.',
    them: 'A content marketing and SEO agency for B2B SaaS, founded in New York in 2015 and now remote, with thought leadership, research reports, AEO and content operations.',
  },
  facts: {
    who: 'Writers, strategists and editors',
    network: 'About 130 writers, strategists and editors',
    based: 'Remote; founded in New York City in 2015',
    builtFor: 'B2B SaaS and software companies',
    content:
      'Thought leadership, blog articles, research reports, white papers and newsletters',
    docs: null,
    video: 'Video snippets and podcasts',
    aeo: 'Yes, a dedicated AEO service',
    aiTracking:
      'AI visibility, brand mentions and revenue impact across Google AI Overviews, ChatGPT, Perplexity and Gemini',
    paid: null,
    distribution: 'Citation outreach, Reddit engagement and LinkedIn',
    pricing: 'Not published; research reports average $25,000',
    minTerm: null,
    start: null,
    revisions: null,
  },
  pickThem: [
    'You want brand and thought-leadership content for a B2B SaaS company.',
    'You want survey-driven research reports and white papers.',
    'You want help running AI content workflows in AirOps.',
    'You want LinkedIn thought leadership for your executives.',
  ],
  pickDraft: [
    'You sell to developers and want every piece checked by an engineer.',
    'You want paid ads, sponsorships and a 7,000+ developer network alongside your content.',
    'You need technical documentation.',
    'You want an agency named more often in AI answers about developer content.',
  ],
  faqs: [
    {
      question: 'How is Draft.dev different from Animalz?',
      answer:
        'Animalz serves B2B SaaS broadly, with a focus on thought leadership and research. Draft.dev is built for developer tools and AI platforms: an engineer checks every piece, and we also run paid ads, sponsorships and a 7,000+ developer network.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        "Animalz doesn't publish general pricing; its site says research reports average $25,000. Draft.dev plans start at $9,000 a month, with a 3-month minimum, then month to month.",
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
        them: 'Not published; research reports average $25,000',
      },
      {
        label: 'Who checks the content',
        draft: 'An engineer checks every piece and tests the code',
        them: 'Writers, strategists and editors',
      },
      {
        label: 'Named in AI answers',
        draft: '63.9% of AI answers on developer content agencies (Scrunch)',
        them: '26.2% of the same answers (Scrunch)',
      },
    ],
    reasons: [
      {
        title: 'Engineers check every piece',
        body: "Animalz's team is writers, strategists and editors. At Draft.dev, an engineer checks every piece and tests the code before a technical editor polishes it.",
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
        body: 'Animalz serves B2B SaaS broadly. We specialize in developer tools and AI platforms, and have published 3,000+ pieces for 100+ of them since 2020.',
        stat: {
          value: '100+',
          label:
            'Client companies since 2020, including Docker, JetBrains and Cloudflare',
        },
        href: '/technical-content-examples',
        cta: 'See work we did for clients',
      },
      {
        title: 'Named more often in AI answers',
        body: 'When buyers ask AI assistants which agency to hire for developer content, Draft.dev comes up about 2.4 times as often as Animalz.',
        stat: {
          value: '63.9%',
          label:
            'Of AI answers on developer content agencies name Draft.dev, vs 26.2% for Animalz (Oct 26 to Nov 24, 2026)',
        },
        href: '/aeo-geo-services-for-devtools',
        cta: 'How we track AI visibility',
      },
      {
        title: 'Paid ads and a developer network',
        body: 'Animalz distributes through citation outreach, Reddit and LinkedIn. We also run paid ads and sponsorships, and shortlist 300 to 500 developers from our 7,000+ network to share each piece.',
        stat: {
          value: '60+',
          label:
            'Placements for one product launch, shared by developers in our network',
        },
        href: '/influencer-distribution-for-devtools',
        cta: 'See influencer distribution',
      },
      {
        title: 'Technical documentation too',
        body: "Animalz doesn't list technical documentation. We create docs, API reference docs and tested code samples, and keep them up to date as your product changes.",
        quote: {
          text: 'Draft.dev has been an amazing partner, helping us scale our content program by creating thoughtful and technically-sound developer content and training materials.',
          by: 'Randall Degges, Snyk',
        },
        href: '/technical-documentation-for-devtools',
        cta: 'See documentation services',
      },
      {
        title: 'Content that keeps ranking',
        body: 'We write for the questions developers search for, so a single piece keeps bringing in readers long after it is published.',
        stat: {
          value: '70,000+',
          label: 'Visitors to one article we wrote for Loft Labs',
        },
        href: '/case-studies/loft-labs',
        cta: 'Read the case study',
      },
    ],
    keyRows: ['who', 'builtFor', 'paid', 'distribution', 'docs', 'pricing'],
    quotes: ['Abhishek Iyer', 'Tony Chan', 'Dawn Parzych'],
  },
  sources: [
    'https://www.animalz.co/',
    'https://www.animalz.co/about',
    'https://www.animalz.co/services',
    'https://www.animalz.co/services/answer-engine-optimization',
    'https://www.animalz.co/services/whitepapers',
    'https://www.animalz.co/agency-buyer-guides/b2b-saas-content-marketing-agencies',
  ],
  checked: 'November 30, 2026',
}
