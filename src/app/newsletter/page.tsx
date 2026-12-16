import FAQ from '@/components/global/faq'
import {
  ClosingSignup,
  NewsletterHero,
  Readers,
  ResearchHook,
  SampleIssue,
  WhatYouGet,
} from '@/components/page-components/newsletter/sections'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  metadataBase: new URL('https://draft.dev'),
  title: 'DevTool Content Weekly: Developer Marketing and AI Search Newsletter',
  description:
    "A free weekly email on developer marketing and AI search: the week's key stories, what to do about each, and one result from a real developer tool campaign.",
  authors: [{ name: 'Draft.dev Team', url: 'https://draft.dev/about' }],
  openGraph: {
    type: 'website',
    url: 'https://draft.dev/newsletter',
    siteName: 'Draft.dev',
    locale: 'en_US',
    title:
      'DevTool Content Weekly: Developer Marketing and AI Search Newsletter',
    description:
      "A free weekly email on developer marketing and AI search: the week's key stories, what to do about each, and one result from a real developer tool campaign.",
    images: [
      {
        url: '/draft/og/newsletter_og_draft_dev.jpg',
        width: 1200,
        height: 630,
        alt: 'DevTool Content Weekly newsletter',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'DevTool Content Weekly: Developer Marketing and AI Search Newsletter',
    description:
      "A free weekly email on developer marketing and AI search: the week's key stories, what to do about each, and one result from a real developer tool campaign.",
    images: ['/draft/og/newsletter_og_draft_dev.jpg'],
    creator: '@draftdev',
    site: '@draftdev',
  },
  alternates: { canonical: 'https://draft.dev/newsletter' },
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

const faqs = [
  {
    question: 'How often will I get it?',
    answer: 'Every Thursday, one email.',
  },
  {
    question: 'Who is it for?',
    answer:
      'Marketing, DevRel and growth teams at developer tool and AI companies.',
  },
  {
    question: 'Is it a sales email?',
    answer:
      "No. It's news, results and resources. Each issue also has a short note on how Draft.dev can help, which you can skip.",
  },
  {
    question: 'Can I see past issues?',
    answer: (
      <>
        Yes.{' '}
        <Link
          href="#latest-issue"
          className="text-primary font-semibold underline"
        >
          Read the latest issue and earlier ones
        </Link>{' '}
        on this page.
      </>
    ),
  },
  {
    question: 'How do I unsubscribe?',
    answer: "There's a link at the bottom of every email.",
  },
]

export default function Newsletter() {
  return (
    <>
      <NewsletterHero />
      <WhatYouGet />
      <SampleIssue />
      <ResearchHook />
      <Readers />
      <FAQ
        pageFaqs={faqs}
        standardFaqs={false}
        className="bg-white py-12 sm:py-16"
        masonry
        centered
      />
      <ClosingSignup />
    </>
  )
}
