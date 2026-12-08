import { getAeoArticle } from '@/components/page-components/aeo-findings/data'
import DifferentPagesPage from '@/components/page-components/aeo-findings/different-pages-page'
import {
  articleJsonLd,
  articleMetadata,
} from '@/components/page-components/aeo-findings/meta'
import type { Metadata } from 'next'

const article = getAeoArticle('ai-assistants-cite-different-pages')!

export const metadata: Metadata = articleMetadata(article)

export default function AiAssistantsCiteDifferentPages() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd(article)),
        }}
      />
      <DifferentPagesPage article={article} />
    </>
  )
}
