// AEO Findings articles. Each entry holds the article's metadata and its
// card on the /aeo-findings hub; the article body lives in its page component.

export type AeoArticle = {
  slug: string
  title: string // <title> and og:title
  description: string // meta description
  h1: string
  author: { name: string; role: string }
  datePublished: string // ISO date
  dateModified: string
  // The big number and line on the hub card
  teaser: { value: string; label: string }
}

const whichContentGetsCited: AeoArticle = {
  slug: 'which-content-gets-cited-by-ai',
  title: 'Comparison Pages Earn 61% of AI Citations | Draft.dev',
  description:
    'We asked four AI assistants 71 buyer questions and tracked every page they cited. Comparison pages earned 61% of the citations from 26% of the pages.',
  h1: 'Comparison Pages Earn 61% of AI Citations',
  author: { name: 'Mushfiq Sarker', role: 'CEO' },
  datePublished: '2026-12-02',
  dateModified: '2026-12-16',
  teaser: {
    value: '61%',
    label: 'of AI citations went to comparison pages',
  },
}

const assistantsCiteDifferentPages: AeoArticle = {
  slug: 'ai-assistants-cite-different-pages',
  title:
    'ChatGPT, Perplexity & Google AI Overviews Cite Different Pages | Draft.dev',
  description:
    'We asked three AI assistants the same 71 buyer questions. 77% of the 2,999 websites they cited were cited by only one of them.',
  h1: 'ChatGPT, Perplexity & Google AI Overviews Cite Different Pages',
  author: { name: 'Mushfiq Sarker', role: 'CEO' },
  datePublished: '2026-12-08',
  dateModified: '2026-12-16',
  teaser: {
    value: '77%',
    label: 'of cited websites were cited by only one AI assistant',
  },
}

const citedPagesDropOut: AeoArticle = {
  slug: 'ai-cited-pages-drop-out',
  title: 'Half of AI’s Most-Cited Pages Drop Out in Two Months | Draft.dev',
  description:
    'We tracked the pages AI assistants cite most. Two months later, 24 of the top 50 had been replaced, and every one of them was still online.',
  h1: 'Half of AI’s Most-Cited Pages Drop Out in Two Months',
  author: { name: 'Mushfiq Sarker', role: 'CEO' },
  datePublished: '2026-12-16',
  dateModified: '2026-12-16',
  teaser: {
    value: '24 of 50',
    label: 'top cited pages were replaced within two months',
  },
}

// Oldest first, so the hub numbers them as reports 01, 02 and so on
export const aeoArticles: AeoArticle[] = [
  whichContentGetsCited,
  assistantsCiteDifferentPages,
  citedPagesDropOut,
]

export const getAeoArticle = (slug: string) =>
  aeoArticles.find((a) => a.slug === slug)
