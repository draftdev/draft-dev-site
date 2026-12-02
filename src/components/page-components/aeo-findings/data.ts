// Data for AEO Findings articles. Each article is plain data; the page
// template and charts compute totals, shares and medians from `pages`, so a
// new article only needs a new entry here.

import { stageOrder, type StageKey } from './stages'

export type CitedPage = {
  stage: StageKey
  path: string
  title: string // the live page title on draft.dev
  citations: number
}

export type HeroStat = { value: string; label: string }

export type Finding = { value: string; title: string; text: string }

export type AeoArticle = {
  slug: string
  title: string // <title> and og:title
  description: string // meta description
  h1: string
  subhead: string
  datePublished: string // ISO date
  dateModified: string
  // One line for the hub card
  teaser: { value: string; label: string }
  heroStats: HeroStat[]
  dataLine: string
  headline: string
  versus: {
    title: string
    page: { label: string; sub: string; stage: StageKey; value: number }
    group: { label: string; sub: string; stage: StageKey; value: number }
  }
  medianCaption: string
  tableFootnote: string
  findings: Finding[]
  implication: { title: string; text: string }
  limits: string[]
  cta: {
    title: string
    secondary: { label: string; href: string }
  }
  pages: CitedPage[]
}

const p = (
  stage: StageKey,
  slug: string,
  title: string,
  citations: number,
): CitedPage => ({ stage, path: `/learn/${slug}`, title, citations })

const whichContentGetsCited: AeoArticle = {
  slug: 'which-content-gets-cited-by-ai',
  title: 'Which Content Gets Cited by AI? AEO Findings | Draft.dev',
  description:
    'We tracked which of our pages ChatGPT, Claude, Perplexity and Google AI Overviews cite. Comparison pages earned 61% of citations.',
  h1: 'Which content gets cited by AI? What 27 of our own pages show',
  subhead:
    'We tracked which Draft.dev pages AI assistants cite when buyers ask real questions. Comparison pages won, by a wide margin.',
  datePublished: '2026-12-02',
  dateModified: '2026-12-02',
  teaser: {
    value: '61%',
    label: 'of our AI citations came from middle-of-funnel pages',
  },
  heroStats: [
    {
      value: '61%',
      label: 'of our AI citations came from middle-of-funnel pages',
    },
    {
      value: '267 vs 147',
      label: 'One comparison page vs all 16 thought-leadership pages combined',
    },
    {
      value: '27',
      label:
        'Pages cited by AI, across ChatGPT, Claude, Perplexity and Google AI Overviews',
    },
  ],
  dataLine:
    'Data: Scrunch, 31 Aug to 29 Nov 2026. Non-branded buyer questions across ChatGPT, Claude, Perplexity and Google AI Overviews. 27 Draft.dev blog pages cited at least once.',
  headline:
    'Middle-of-funnel pages earned 61% of our AI citations, from just 7 of the 27 cited pages.',
  versus: {
    title: 'One page vs a whole stage',
    page: {
      label: 'Top technical content marketing agencies',
      sub: '1 page',
      stage: 'middle',
      value: 267,
    },
    group: {
      label: 'All 16 top-of-funnel pages combined',
      sub: '16 pages',
      stage: 'top',
      value: 147,
    },
  },
  medianCaption:
    'Tutorials were cited least often overall, but the typical tutorial earned the most citations.',
  tableFootnote:
    'AI citations = AI answers that cite each page as a source, added up across pages. An answer that cites two pages counts twice.',
  findings: [
    {
      value: '267',
      title: 'One comparison page beats our whole top of funnel.',
      text: 'Our list of top technical content marketing agencies was cited in 267 answers, more than all 16 top-of-funnel pages combined (147).',
    },
    {
      value: '~5',
      title: 'But the middle of funnel depends on that one page.',
      text: 'Without it, our other six middle-of-funnel pages average about 5 citations each.',
    },
    {
      value: '6',
      title: 'Tutorials punch above their weight.',
      text: 'Only 4 how-to pages were cited, but the typical one earned 6 citations, the highest of any stage.',
    },
    {
      value: '9 of 16',
      title: "Top-of-funnel volume doesn't add up to citations.",
      text: '9 of our 16 cited top-of-funnel pages were cited 3 times or fewer.',
    },
  ],
  implication: {
    title: 'What this means for a developer tool',
    text: 'A few strong comparison pages, built around the questions buyers ask while shortlisting, can earn more AI citations than a large library of thought leadership. Keep them current, because a comparison page that drifts out of date stops being cited.',
  },
  limits: [
    'The questions we track are buyer questions about agencies, which naturally favor listicles. Client data will test whether the pattern holds beyond our own site.',
    'It covers one quarter, and one page drives most of the middle-of-funnel total.',
    "Service pages and the homepage are left out of the three stages. They earn citations too (the homepage appears in 563 answers), but they aren't content in this framework.",
    "Seven cited pages that didn't fit one stage cleanly, such as our technical ebooks page (51 citations), are left out of the totals.",
  ],
  cta: {
    title: 'Want to know which of your pages AI cites?',
    secondary: {
      label: 'See our AEO and GEO services',
      href: '/aeo-geo-services-for-devtools',
    },
  },
  pages: [
    // Top of funnel: 16 pages, 147 citations
    p('top', 'developer-marketing', 'Hands on with Developer Marketing', 46),
    p(
      'top',
      'a-complete-introduction-to-technical-marketing',
      'Complete Guide to Technical Marketing for B2B',
      23,
    ),
    p(
      'top',
      'seo-strategies-and-best-practices-for-technical-audiences',
      'SEO for Technical Audiences: Strategies & Best Practices',
      22,
    ),
    p(
      'top',
      'developer-content-strategies-that-work-and-scale',
      'Developer Content Strategies That Work (and Scale)',
      13,
    ),
    p('top', 'content-marketing', 'Content Marketing Resources', 11),
    p(
      'top',
      'what-is-a-technical-marketing-manager',
      'What is a Technical Marketing Manager?',
      11,
    ),
    p(
      'top',
      'b2d-marketing-tips',
      'B2D Marketing: 6 Tips to Reach Software Developers',
      9,
    ),
    p(
      'top',
      '101-content-marketing-tips-and-resources',
      '101 Content Marketing Tips and Resources',
      3,
    ),
    p(
      'top',
      'optimized-developer-journey',
      'Designing an Optimized Developer Journey',
      2,
    ),
    p(
      'top',
      'developer-content-the-cornerstone-of-product-led-growth',
      'Developer Content for Product-Led Growth',
      1,
    ),
    p('top', 'engineering-blogs', 'The Best Engineering Blogs for 2026', 1),
    p(
      'top',
      'influencer-marketing-the-effective-use-of-dev-evangelists',
      'Developer Influencer Marketing: Working With Evangelists',
      1,
    ),
    p(
      'top',
      'scaling-developer-content',
      'Scaling Developer Content: Volume, Traffic & ROI Data',
      1,
    ),
    p(
      'top',
      'what-is-a-technical-seo-specialist',
      'What Is a Technical SEO Specialist?',
      1,
    ),
    p(
      'top',
      'whats-working-in-developer-marketing-today',
      "What's Working in Developer Marketing Today",
      1,
    ),
    p(
      'top',
      'writing',
      'Technical Writing Guides: 20+ Resources for Writers',
      1,
    ),
    // Middle of funnel: 7 pages, 296 citations
    p(
      'middle',
      'top-technical-content-marketing-agencies',
      'Top Technical Content Marketing Agencies for Dev Tools',
      267,
    ),
    p(
      'middle',
      'technical-blog-platforms',
      'The Best Technical Blogging Platforms',
      13,
    ),
    p(
      'middle',
      '5-technical-writing-services-compared',
      '5 Technical Writing Services Compared',
      6,
    ),
    p(
      'middle',
      'top-content-marketing-agencies',
      'How to Choose the Right Content Marketing Agency',
      4,
    ),
    p(
      'middle',
      'best-b2b-content-marketing-agencies-by-vertical',
      'Best B2B Content Marketing Agencies by Vertical',
      3,
    ),
    p(
      'middle',
      'the-best-technical-writing-blogs',
      'Best Technical Writing Blogs',
      2,
    ),
    p(
      'middle',
      'best-content-creation-agencies',
      'Best Content Creation Agencies',
      1,
    ),
    // Bottom of funnel: 4 pages, 42 citations
    p(
      'bottom',
      'generating-content-ideas-that-will-resonate-with-software-developers',
      'How to Generate Content Ideas That Developers Actually Want',
      29,
    ),
    p(
      'bottom',
      'technical-tutorials',
      'How to Write Technical Tutorials That Developers Love',
      8,
    ),
    p(
      'bottom',
      'great-technical-tutorials-address-the-why-and-how',
      'How to Write Technical Tutorials That Developers Actually Use',
      4,
    ),
    p(
      'bottom',
      'documentation-best-practices-for-developer-tools',
      'Documentation Best Practices for Developer Tools',
      1,
    ),
  ],
}

export const aeoArticles: AeoArticle[] = [whichContentGetsCited]

export const getAeoArticle = (slug: string) =>
  aeoArticles.find((a) => a.slug === slug)

// Per-stage totals, shares and medians, computed from the page list
export type StageSummary = {
  stage: StageKey
  pages: number
  citations: number
  citationShare: number // 0-100, rounded
  pageShare: number // 0-100, rounded
  median: number
  top: CitedPage
}

const median = (values: number[]) => {
  const s = [...values].sort((a, b) => a - b)
  const mid = Math.floor(s.length / 2)
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2
}

export const summarize = (pages: CitedPage[]): StageSummary[] => {
  const totalCitations = pages.reduce((n, x) => n + x.citations, 0)
  return stageOrder.map((stage) => {
    const inStage = pages.filter((x) => x.stage === stage)
    const citations = inStage.reduce((n, x) => n + x.citations, 0)
    return {
      stage,
      pages: inStage.length,
      citations,
      citationShare: Math.round((citations / totalCitations) * 100),
      pageShare: Math.round((inStage.length / pages.length) * 100),
      median: median(inStage.map((x) => x.citations)),
      top: inStage.reduce((a, b) => (b.citations > a.citations ? b : a)),
    }
  })
}
