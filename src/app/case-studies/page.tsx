import FAQ from '@/components/global/faq'
import {
  CaseStudiesHero,
  CaseStudiesTestimonials,
  FeaturedCaseStudy,
  MoreCaseStudies,
} from '@/components/media/case-studies/featured'
import BookCall from '@/components/page-components/service-landing/book-call'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://draft.dev'),
  title: 'Developer Marketing Case Studies - Draft.dev',
  description:
    'Read a developer marketing case study from Sinch Mailgun, Loft Labs or Earthly, and see how tech companies grew traffic and AI citations with Draft.dev.',
  authors: [{ name: 'Draft.dev Team', url: 'https://draft.dev/about' }],
  openGraph: {
    type: 'website',
    url: 'https://draft.dev/case-studies',
    siteName: 'Draft.dev',
    locale: 'en_US',
    title: 'Developer Marketing Case Studies - Draft.dev',
    description:
      'Read a developer marketing case study from Sinch Mailgun, Loft Labs or Earthly, and see how tech companies grew traffic and AI citations with Draft.dev.',
    images: [
      {
        url: '/draft/og/case_studies_og_draft_dev.jpg',
        width: 1200,
        height: 630,
        alt: 'Developer marketing case studies from Draft.dev',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Developer Marketing Case Studies - Draft.dev',
    description:
      'Read a developer marketing case study from Sinch Mailgun, Loft Labs or Earthly, and see how tech companies grew traffic and AI citations with Draft.dev.',
    images: ['/draft/og/case_studies_og_draft_dev.jpg'],
    creator: '@draftdev',
    site: '@draftdev',
  },
  alternates: { canonical: 'https://draft.dev/case-studies' },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function CaseStudyIndexPage() {
  return (
    <>
      <CaseStudiesHero
        title="Developer Marketing Case Studies"
        descriptionOne="See how developer tool and AI companies grew their traffic, rankings and AI citations with Draft.dev."
      />
      <FeaturedCaseStudy />
      <MoreCaseStudies />
      <CaseStudiesTestimonials />
      <FAQ
        className="bg-[#f4f1f8] py-12 sm:py-16"
        callHref="#book-a-call"
        headingClassName="subheader-mobile-gradient sm:subheader-gradient"
        masonry
        centered
      />
      <BookCall />
    </>
  )
}
