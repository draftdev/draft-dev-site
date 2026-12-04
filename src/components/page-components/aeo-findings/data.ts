// AEO Findings articles. Each entry holds the article's metadata and its
// card on the /aeo-findings hub; the article body lives in its page component.

export type AeoArticle = {
  slug: string
  title: string // <title> and og:title
  description: string // meta description
  h1: string
  datePublished: string // ISO date
  dateModified: string
  // The big number and line on the hub card
  teaser: { value: string; label: string }
}

const whichContentGetsCited: AeoArticle = {
  slug: 'which-content-gets-cited-by-ai',
  title:
    'Comparison Pages Earn 61% of AI Citations (3-Month Study) | Draft.dev',
  description:
    'We asked four AI assistants 71 buyer questions for 3 months. Comparison pages earned 61% of the citations from 26% of the pages.',
  h1: 'Comparison Pages Earn 61% of AI Citations (3-Month Study)',
  datePublished: '2026-12-02',
  dateModified: '2026-12-02',
  teaser: {
    value: '61%',
    label: 'of AI citations went to comparison pages',
  },
}

export const aeoArticles: AeoArticle[] = [whichContentGetsCited]

export const getAeoArticle = (slug: string) =>
  aeoArticles.find((a) => a.slug === slug)
