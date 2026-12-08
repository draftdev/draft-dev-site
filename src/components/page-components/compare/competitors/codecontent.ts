// Draft.dev vs CodeContent: everything on /compare/codecontent.
// CodeContent facts come from codecontent.net, checked on the date in `checked`.

import type { Competitor } from '../data'
import {
  draftAiAnswer,
  draftGtmAnswer,
  draftResultsAnswer,
  draftWhoAnswer,
} from '../shared'

export const codecontent: Competitor = {
  slug: 'codecontent',
  name: 'CodeContent',
  category: 'More DevTool agencies',
  tagline: 'A CodeContent alternative for developer tool companies',
  verdict:
    'Draft.dev turns engineer-checked content into a full program, from AI search to distribution. CodeContent sells engineer-written blogs and tutorials from $1,250 a month.',
  summary: {
    draft:
      'A GTM agency for developer tools and AI platforms since 2020, trusted by 100+ companies including Docker, JetBrains and Cloudflare.',
    them: 'A technical content agency whose writers are software engineers. It has published 300+ articles in 3 years, for clients such as Weights & Biases, Roboflow and SuperTokens.',
  },
  facts: {
    who: 'Software engineers who install your product and run the code',
    network: 'A team of software engineers',
    based: null,
    builtFor: 'Developer-first companies',
    content: '4 blogs or 3 tutorials a month on the $1,250 plan',
    docs: 'Developer education and onboarding content',
    video: null,
    aeo: null,
    aiTracking: null,
    paid: null,
    distribution: null,
    pricing: 'From $1,250 a month; single tutorials $1,500 to $2,500',
    minTerm: null,
    start: 'A paid pilot article first',
    revisions: null,
  },
  pickThem: [
    'You only need blogs and tutorials, from $1,250 a month.',
    'You want a paid pilot article before committing.',
    'You want every writer to be a software engineer.',
    'You want tutorials with working code and a companion repo.',
  ],
  pickDraft: [
    'You want SEO, AI search and monthly AI citation tracking alongside your content.',
    'You want paid ads, sponsorships and a 7,000+ developer network.',
    'You need API docs or video.',
    'You want a team that has published 3,000+ pieces for 100+ companies.',
  ],
  faqs: [
    {
      question: 'How is Draft.dev different from CodeContent?',
      answer:
        'CodeContent sells blogs and tutorials written by software engineers. Draft.dev creates engineer-checked content too, and runs the program around it: SEO, AI search, paid ads, sponsorships and a 7,000+ developer network.',
    },
    {
      question: 'How does pricing compare?',
      answer:
        'CodeContent publishes plans from $1,250 a month for 4 blogs, and starts with a paid pilot article. Draft.dev plans start at $9,000 a month for strategy, content and distribution, with a 3-month minimum, then month to month.',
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
        them: 'From $1,250 a month for 4 blogs',
      },
      {
        label: 'What you get',
        draft: 'Strategy, content, SEO, AI search, paid ads and distribution',
        them: 'Technical blogs and tutorials, with SEO and content strategy',
      },
      {
        label: 'Track record',
        draft: '3,000+ pieces for 100+ client companies since 2020',
        them: '300+ articles in 3 years',
      },
    ],
    reasons: [
      {
        title: 'More than articles',
        body: 'CodeContent sells blogs and tutorials. We run the program around them: SEO, AI search, paid ads, Reddit and newsletter, podcast and community sponsorships.',
        stat: {
          value: '211%',
          label:
            'More blog traffic for Status Hero, with 40 hours saved every week',
        },
        href: '/case-studies/status-hero',
        cta: 'Read the case study',
      },
      {
        title: 'Found in AI answers',
        body: "CodeContent doesn't list AI search services. We plan content for AI answers from the first piece, then track citations every month across ChatGPT, Claude, Perplexity and Google AI Overviews.",
        stat: {
          value: '8 weeks',
          label:
            'For a business banking platform to get cited by AI assistants, on a brand new blog',
        },
        href: '/case-studies/business-banking-platform',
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
        title: 'A longer track record',
        body: 'CodeContent has published 300+ articles in 3 years. We have published 3,000+ pieces for 100+ developer tool and AI companies since 2020.',
        stat: {
          value: '3,000+',
          label: 'Pieces published for 100+ client companies since 2020',
        },
        href: '/technical-content-examples',
        cta: 'See work we did for clients',
      },
      {
        title: 'Docs and video too',
        body: "CodeContent doesn't list API docs or video. We create docs, including API reference docs, and run a full video marketing service.",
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
    keyRows: ['aeo', 'aiTracking', 'distribution', 'paid', 'video', 'pricing'],
    quotes: ['Abhishek Iyer', 'Dawn Parzych', 'Jenny Medeiros'],
  },
  sources: [
    'https://codecontent.net/',
    'https://codecontent.net/about',
    'https://codecontent.net/services',
    'https://codecontent.net/pricing',
  ],
  checked: 'December 1, 2026',
}
