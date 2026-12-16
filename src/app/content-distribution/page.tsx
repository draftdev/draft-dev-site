import FAQ from '@/components/global/faq'
import {
  Channels,
  ClientsHeading,
  HowItWorks,
  ProofStats,
  Testimonials,
} from '@/components/page-components/content-distribution/sections'
import BookCall from '@/components/page-components/service-landing/book-call'
import CaseStudy from '@/components/page-components/service-landing/case-study'
import Hero from '@/components/page-components/service-landing/hero'
import Link from 'next/link'

import type { Metadata } from 'next'

const title =
  'Content Distribution for Developer Tools and AI Platforms - Draft.dev'
const description =
  'Get every piece in front of developers where they already read: sponsored newsletters, Reddit, Hacker News, syndication sites, social and our network of 7,000+ developers.'

export const metadata: Metadata = {
  metadataBase: new URL('https://draft.dev'),
  title,
  description,
  authors: [{ name: 'Draft.dev Team', url: 'https://draft.dev/about' }],
  openGraph: {
    type: 'website',
    url: 'https://draft.dev/content-distribution',
    siteName: 'Draft.dev',
    locale: 'en_US',
    title,
    description,
    images: [
      {
        url: '/draft/og/content_distribution_draft_dev.jpg',
        width: 1200,
        height: 630,
        alt: 'Content Distribution for Developer Tools and AI Platforms',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/draft/og/content_distribution_draft_dev.jpg'],
    creator: '@draftdev',
    site: '@draftdev',
  },
  alternates: { canonical: 'https://draft.dev/content-distribution' },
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

export default function ContentDistribution() {
  return (
    <div>
      <Hero
        title="Content Distribution for Developer Tools"
        description={description}
        primaryCTA={{ text: 'Book a Discovery Call', href: '#book-a-call' }}
        secondaryCTA={{ text: 'See the channels', href: '#channels' }}
        guide={{
          badge: 'Free Checklist',
          title: 'The Big Blog Promotion Checklist',
          href: '/big-blog-promotion-checklist',
          imageSrc: '/site/med-portrait/blog-promotion-checklist_draftdev.jpg',
        }}
      />
      <main>
        <Channels />
        <HowItWorks />
        <ProofStats />
        {/* Case study and testimonials share one white band */}
        <div className="bg-white">
          <ClientsHeading />
          <CaseStudy
            className="pt-4"
            title="How Status Hero Grew Blog Traffic by 211%"
            summary="Status Hero wanted more trial users. We grew its blog traffic and its Medium audience, and saved the team 40 hours a week."
            stats={[
              { value: '211%', label: 'Increase in blog visitors' },
              { value: '50x', label: 'Growth in Medium audience' },
              { value: '40', label: 'Hours saved per week' },
            ]}
            href="/case-studies/status-hero"
            image={{
              src: '/site/med-portrait/dev_2.jpg',
              alt: 'Engineer presenting code to a developer audience',
            }}
          />
          <Testimonials />
        </div>
      </main>
      <FAQ
        className="bg-[#f4f1f8] py-12 sm:py-16"
        callHref="#book-a-call"
        title="Common Questions We Get Asked"
        headingClassName="subheader-mobile-gradient sm:subheader-gradient"
        masonry
        centered
        standardFaqs={false}
        pageFaqs={[
          {
            question: 'Which channels do you use?',
            answer:
              'Our developer network, sponsored developer newsletters, Reddit, Hacker News, syndication sites like DEV, Hashnode, HackerNoon, DZone and Medium, and organic social on LinkedIn and X.',
          },
          {
            question: 'How is this different from influencer distribution?',
            answer: (
              <>
                <Link
                  href="/influencer-distribution-for-devtools"
                  className="text-primary font-semibold underline"
                >
                  Influencer Distribution
                </Link>{' '}
                is one channel: our developer network sharing your content.
                Content Distribution covers all of them.
              </>
            ),
          },
          {
            question: 'Do you only distribute content you wrote?',
            answer: 'No. We can also distribute content your team wrote.',
          },
          {
            question: 'Will developers see it as spam?',
            answer:
              "Each channel gets its own native version, and we follow each community's rules.",
          },
          {
            question: 'How do you report results?',
            answer:
              'You get every live link, plus traffic, signups and AI citations by channel.',
          },
          {
            question: 'Can we start small and scale up later?',
            answer:
              'Yes. Many of our clients start small as a test, adding in paid growth options over time. We offer plans starting at $9,000/month with an initial minimum commitment of 3 months.',
          },
        ]}
      />
      <BookCall className="bg-white" />
    </div>
  )
}
