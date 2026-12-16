import { getAeoArticle } from '@/components/page-components/aeo-findings/data'
import {
  articleJsonLd,
  articleMetadata,
} from '@/components/page-components/aeo-findings/meta'
import PageTurnoverPage from '@/components/page-components/aeo-findings/page-turnover-page'
import type { Metadata } from 'next'

const article = getAeoArticle('ai-cited-pages-drop-out')!

export const metadata: Metadata = articleMetadata(article)

export default function AiCitedPagesDropOut() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd(article)),
        }}
      />
      <PageTurnoverPage article={article} />
    </>
  )
}
