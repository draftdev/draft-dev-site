import type { Metadata } from 'next'
import type { AeoArticle } from './data'

// Page metadata and Article schema for an AEO Findings article, so every
// report ships the same tags

const IMAGE = '/draft/og/aeo_geo_og_draft_dev.jpg'

const articleUrl = (article: AeoArticle) =>
  `https://draft.dev/aeo-findings/${article.slug}`

export const articleMetadata = (article: AeoArticle): Metadata => {
  const url = articleUrl(article)
  return {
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
      images: [{ url: IMAGE, width: 1200, height: 630, alt: article.h1 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
      images: [IMAGE],
      creator: '@draftdev',
      site: '@draftdev',
    },
    alternates: { canonical: url },
    robots: { index: true, follow: true },
  }
}

export const articleJsonLd = (article: AeoArticle) => {
  const url = articleUrl(article)
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.h1,
    description: article.description,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: `https://draft.dev${IMAGE}`,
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
}
