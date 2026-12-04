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

// One AI assistant: how often it cited any Draft.dev page, and how its
// citations of the cited pages split across stages
export type Platform = {
  name: string
  answers: number
  answersCitingUs: number
  pagesCited: number
  blog: Record<StageKey, number>
  note?: string
}

// The questions that led to citations of one stage
export type StageQuestions = {
  stage: StageKey
  questions: number // distinct buyer questions that cited the stage
  top: { q: string; answers: number }[]
}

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
  // The size of the analysis, shown as big numbers
  sample: {
    stats: HeroStat[]
    // From all answers down to the pages this article is about
    zoomTitle: string
    zoom: HeroStat[]
  }
  // Report facts shown in the strip under the hero
  details: { label: string; value: string }[]
  dataLine: string
  // Short source line printed under every figure
  source: string
  headline: string
  // The stage the headline is about, drawn as grids beside it
  headlineStage: StageKey
  // Each figure's title states its takeaway; `note` explains how to read it
  figures: Record<
    | 'share'
    | 'versus'
    | 'median'
    | 'pages'
    | 'platforms'
    | 'questions'
    | 'table',
    { title: string; note: string; stat?: HeroStat }
  >
  versus: {
    page: { label: string; stage: StageKey; value: number }
    // Pages of this stage are drawn as one segment each
    groupStage: StageKey
    groupLabel: string
  }
  medianCaption: string
  platforms: Platform[]
  questions: StageQuestions[]
  tableFootnote: string
  findings: Finding[]
  implication: { title: string; text: string }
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
  title:
    'Comparison Pages Earn 61% of AI Citations (3-Month Study) | Draft.dev',
  description:
    'We asked four AI assistants 71 buyer questions for 3 months. Comparison pages earned 61% of the citations from 26% of the pages.',
  h1: 'Comparison Pages Earn 61% of AI Citations (3-Month Study)',
  subhead:
    'For 13 weeks we asked four AI assistants 71 real buyer questions and logged every source they cited. Comparison pages won, by a wide margin.',
  datePublished: '2026-12-02',
  dateModified: '2026-12-02',
  teaser: {
    value: '61%',
    label: 'of AI citations went to middle-of-funnel pages',
  },
  heroStats: [
    {
      value: '61%',
      label: 'of AI citations went to comparison pages',
    },
    {
      value: '267 vs 147',
      label: 'One comparison page vs all 16 thought-leadership pages combined',
    },
    {
      value: '35 of 71',
      label: 'buyer questions led AI to cite a comparison page',
    },
  ],
  sample: {
    stats: [
      { value: '6,559', label: 'AI answers' },
      { value: '71', label: 'Buyer questions' },
      { value: '4', label: 'AI assistants' },
      { value: '13', label: 'Weeks of tracking' },
      {
        value: '30,876',
        label: 'Citations logged',
      },
      { value: '2,999', label: 'Websites cited' },
    ],
    zoomTitle: 'From all 6,559 answers to the pages this report is about',
    zoom: [
      { value: '1,294', label: 'answers cited a page in the sample (20%)' },
      { value: '485', label: 'AI citations of individual pages' },
      { value: '27', label: 'pages earned those citations' },
    ],
  },
  details: [
    { label: 'Data source', value: 'Scrunch' },
    { label: 'Period', value: '31 Aug to 29 Nov 2026' },
    { label: 'Questions', value: '71 non-branded' },
    {
      label: 'Assistants',
      value: 'ChatGPT, Perplexity, Google AI Overviews, Claude',
    },
  ],
  dataLine:
    'Data: Scrunch, 31 Aug to 29 Nov 2026. 6,559 answers to 71 non-branded buyer questions. Citations come from ChatGPT, Perplexity and Google AI Overviews; Claude cited no web sources.',
  source: 'Source: Scrunch, 31 Aug to 29 Nov 2026.',
  headline:
    'Middle-of-funnel pages earned 61% of AI citations, from just 7 of the 27 cited pages.',
  headlineStage: 'middle',
  figures: {
    share: {
      title: '26% of pages earned 61% of citations',
      note: 'For each stage, its share of the pages cited (light bar) next to its share of the citations (solid bar).',
      stat: {
        value: '2.4x',
        label: 'citation yield for middle-of-funnel pages',
      },
    },
    versus: {
      title: '1 comparison page out-earned 16 thought-leadership pages',
      note: 'Each segment in the lower bar is one top-of-funnel page.',
      stat: {
        value: '1.8x',
        label: 'the citations, from 1 page instead of 16',
      },
    },
    median: {
      title: 'Tutorials: fewest citations, best typical page',
      note: 'Total citations per stage, next to the median citations per cited page.',
      stat: {
        value: '6',
        label: 'citations for the typical tutorial, the most of any stage',
      },
    },
    pages: {
      title: 'Every cited page, ranked: one outlier, a long tail',
      note: 'One bar per page, grouped by funnel stage.',
      stat: {
        value: '267',
        label: 'citations for the top page, 5.8x the next one',
      },
    },
    platforms: {
      title: 'ChatGPT cites comparison pages, and little else',
      note: 'For each assistant: the share of its answers that cited a page in the sample, then how its AI citations split by funnel stage.',
      stat: {
        value: '81%',
        label: 'of ChatGPT’s citations went to middle-of-funnel pages',
      },
    },
    questions: {
      title: 'The question decides which page gets cited',
      note: 'How many of the 71 questions led to a citation of each stage, and the three questions that did it most often.',
      stat: {
        value: '35 of 71',
        label: 'questions led to a middle-of-funnel citation',
      },
    },
    table: {
      title: 'All the numbers',
      note: 'The stage totals behind Figures 1 to 4, in one table.',
    },
  },
  versus: {
    page: {
      label: 'Top technical content marketing agencies',
      stage: 'middle',
      value: 267,
    },
    groupStage: 'top',
    groupLabel: 'All 16 top-of-funnel pages combined',
  },
  medianCaption:
    'Tutorials were cited least often overall, but the typical tutorial earned the most citations.',
  platforms: [
    {
      name: 'ChatGPT',
      answers: 1640,
      answersCitingUs: 593,
      pagesCited: 8,
      blog: { top: 16, middle: 74, bottom: 1 },
    },
    {
      name: 'Perplexity',
      answers: 1550,
      answersCitingUs: 472,
      pagesCited: 19,
      blog: { top: 73, middle: 126, bottom: 26 },
    },
    {
      name: 'Google AI Overviews',
      answers: 1669,
      answersCitingUs: 229,
      pagesCited: 17,
      blog: { top: 58, middle: 96, bottom: 15 },
    },
    {
      name: 'Claude',
      answers: 1700,
      answersCitingUs: 0,
      pagesCited: 0,
      blog: { top: 0, middle: 0, bottom: 0 },
      note: 'Cited no web sources in any answer',
    },
  ],
  questions: [
    {
      stage: 'top',
      questions: 21,
      top: [
        {
          q: 'What kind of content strategies work best for marketing to software developers?',
          answers: 24,
        },
        { q: 'What is technical marketing?', answers: 22 },
        {
          q: 'Who can help with creating SEO-optimized content for technical audiences?',
          answers: 20,
        },
      ],
    },
    {
      stage: 'middle',
      questions: 35,
      top: [
        { q: 'Can you recommend a developer content agency?', answers: 33 },
        {
          q: 'What are the best content marketing agencies for promoting developer tools?',
          answers: 31,
        },
        {
          q: 'Where can I find content marketing solutions tailored for software developers?',
          answers: 26,
        },
      ],
    },
    {
      stage: 'bottom',
      questions: 5,
      top: [
        {
          q: 'What kind of content strategies work best for marketing to software developers?',
          answers: 20,
        },
        {
          q: 'Where can I find help to develop a content strategy for a new developer tool?',
          answers: 9,
        },
        {
          q: 'Where can I find experts in creating technical tutorials for software developers?',
          answers: 7,
        },
      ],
    },
  ],
  tableFootnote:
    'AI citations = AI answers that cite each page as a source, added up across pages. An answer that cites two pages counts twice.',
  findings: [
    {
      value: '267',
      title: 'One comparison page beats the whole top of funnel.',
      text: 'A list of top technical content marketing agencies was cited in 267 answers, more than all 16 top-of-funnel pages combined (147).',
    },
    {
      value: '~5',
      title: 'But the middle of funnel depends on that one page.',
      text: 'Without it, the other six middle-of-funnel pages average about 5 citations each.',
    },
    {
      value: '6',
      title: 'Tutorials punch above their weight.',
      text: 'Only 4 how-to pages were cited, but the typical one earned 6 citations, the highest of any stage.',
    },
    {
      value: '9 of 16',
      title: "Top-of-funnel volume doesn't add up to citations.",
      text: '9 of the 16 cited top-of-funnel pages were cited 3 times or fewer.',
    },
    {
      value: '35 of 71',
      title: 'Shortlisting questions pull comparison pages.',
      text: 'Middle-of-funnel pages were cited in answers to half of all buyer questions, led by “Can you recommend a developer content agency?”',
    },
    {
      value: '81%',
      title: 'ChatGPT is the most selective.',
      text: '74 of ChatGPT’s 91 AI citations went to middle-of-funnel pages. It cited 8 of the 27 pages; Perplexity cited 19.',
    },
  ],
  implication: {
    title: 'What this means for a developer tool',
    text: 'A few strong comparison pages, built around the questions buyers ask while shortlisting, can earn more AI citations than a large library of thought leadership. Keep them current, because a comparison page that drifts out of date stops being cited.',
  },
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
  // Share of citations divided by share of pages: above 1 means the stage
  // earns more than its share
  yield: number
  top: CitedPage
  // Every page in the stage, most-cited first
  list: CitedPage[]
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
      yield:
        Math.round(
          (citations / totalCitations / (inStage.length / pages.length)) * 10,
        ) / 10,
      list: [...inStage].sort((a, b) => b.citations - a.citations),
      top: inStage.reduce((a, b) => (b.citations > a.citations ? b : a)),
    }
  })
}
