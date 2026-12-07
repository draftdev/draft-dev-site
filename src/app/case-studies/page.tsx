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
  title: 'Case Studies - Draft.dev Success Stories',
  description:
    'Learn why clients like Supabase, JetBrains, Loft Labs, Earthly, Redpanda, Sinch Mailgun, and others choose Draft.dev for their technical content marketing needs.',
  authors: [{ name: 'Draft.dev Team', url: 'https://draft.dev/about' }],
  openGraph: {
    type: 'website',
    url: 'https://draft.dev/case-studies',
    siteName: 'Draft.dev',
    locale: 'en_US',
    title: 'Case Studies - Draft.dev Success Stories',
    description:
      'Learn why clients like Supabase, JetBrains, Loft Labs, Earthly, Redpanda, Sinch Mailgun, and others choose Draft.dev for their technical content marketing needs.',
    images: [
      {
        url: '/draft/og/case_studies_og_draft_dev.jpg',
        width: 1200,
        height: 630,
        alt: 'Draft.dev Case Studies and Success Stories',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Case Studies - Draft.dev Success Stories',
    description:
      'Learn why clients like Supabase, JetBrains, Loft Labs, Earthly, Redpanda, Sinch Mailgun, and others choose Draft.dev for their technical content marketing needs.',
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
        title="Delivering Results"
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
