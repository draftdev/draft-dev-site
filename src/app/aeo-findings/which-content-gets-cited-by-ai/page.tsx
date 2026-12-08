import AeoArticlePage from '@/components/page-components/aeo-findings/article-page'
import { getAeoArticle } from '@/components/page-components/aeo-findings/data'
import {
  articleJsonLd,
  articleMetadata,
} from '@/components/page-components/aeo-findings/meta'
import type { Metadata } from 'next'

const article = getAeoArticle('which-content-gets-cited-by-ai')!

export const metadata: Metadata = articleMetadata(article)

export default function WhichContentGetsCitedByAi() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd(article)),
        }}
      />
      <AeoArticlePage article={article} />
    </>
  )
}
