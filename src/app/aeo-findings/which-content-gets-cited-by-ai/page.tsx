import AeoArticlePage from '@/components/page-components/aeo-findings/article-page'
import { getAeoArticle } from '@/components/page-components/aeo-findings/data'
import type { Metadata } from 'next'

const article = getAeoArticle('which-content-gets-cited-by-ai')!
const url = `https://draft.dev/aeo-findings/${article.slug}`
const image = '/draft/og/aeo_geo_og_draft_dev.jpg'

export const metadata: Metadata = {
  metadataBase: new URL('https://draft.dev'),
  title: article.title,
  description: article.description,
  authors: [{ name: article.author.name, url: 'https://draft.dev/about' }],
  openGraph: {
    type: 'article',
    url,
    siteName: 'Draft.dev',
    locale: 'en_US',
    title: article.title,
    description: article.description,
    publishedTime: article.datePublished,
    modifiedTime: article.dateModified,
    images: [{ url: image, width: 1200, height: 630, alt: article.h1 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: article.title,
    description: article.description,
    images: [image],
    creator: '@draftdev',
    site: '@draftdev',
  },
  alternates: { canonical: url },
  robots: { index: true, follow: true },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: article.h1,
  description: article.description,
  datePublished: article.datePublished,
  dateModified: article.dateModified,
  url,
  mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  image: `https://draft.dev${image}`,
  author: {
    '@type': 'Person',
    name: article.author.name,
    jobTitle: `${article.author.role}, Draft.dev`,
    url: 'https://draft.dev/about',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Draft.dev',
    url: 'https://draft.dev',
    logo: {
      '@type': 'ImageObject',
      url: 'https://draft.dev/draft/logos/draftlogo_badge_filled.svg',
    },
  },
  isPartOf: {
    '@type': 'CollectionPage',
    name: 'AEO Findings',
    url: 'https://draft.dev/aeo-findings',
  },
}

export default function WhichContentGetsCitedByAi() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AeoArticlePage article={article} />
    </>
  )
}
