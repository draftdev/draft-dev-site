// Every link in the site header, in one place, so the desktop menus and the
// mobile menu always show the same items.

export type NavItem = {
  name: string
  href: string
  // Shown under the name in the desktop Services menu; hidden on mobile
  description?: string
}

export type ServiceStep = {
  name: string
  tagline: string
  items: NavItem[]
}

// Services follow one flow: plan, create, get found, distribute, convert
export const serviceSteps: ServiceStep[] = [
  {
    name: 'Plan',
    tagline: 'Know what to publish and why',
    items: [
      {
        name: 'Content Strategy',
        href: '/content-strategy-services',
        description: 'A plan built on your buyers and competitors',
      },
      {
        name: 'Content Audit',
        href: '/content-audit-for-devtools',
        description: "Find what's working and what's outdated",
      },
    ],
  },
  {
    name: 'Create',
    tagline: 'Content developers trust',
    items: [
      {
        name: 'Content Production',
        href: '/content-production',
        description: 'Engineer-written articles and tutorials',
      },
      {
        name: 'Technical Documentation',
        href: '/technical-documentation-for-devtools',
        description: 'Docs that stay accurate and discoverable',
      },
      {
        name: 'Technical Editing',
        href: '/technical-editing-services',
        description: 'Polish content your team writes',
      },
      {
        name: 'Video Marketing',
        href: '/video-marketing-for-devtools',
        description: 'Video tutorials and explainers',
      },
    ],
  },
  {
    name: 'Get found',
    tagline: 'Show up in Google and AI answers',
    items: [
      {
        name: 'Search Engine Optimization',
        href: '/seo-services-for-devtools',
        description: 'Rank for what your buyers search for',
      },
      {
        name: 'Answer Engine Optimization',
        href: '/aeo-geo-services-for-devtools',
        description: 'Get cited by ChatGPT, Claude and Perplexity',
      },
    ],
  },
  {
    name: 'Distribute',
    tagline: 'Get in front of developers',
    items: [
      {
        name: 'Influencer Distribution',
        href: '/influencer-distribution-for-devtools',
        description: 'Developers who share your content',
      },
      {
        name: 'Reddit Marketing',
        href: '/reddit-marketing-for-devtools',
        description: 'Join the conversations developers trust',
      },
      {
        name: 'Developer Newsletters',
        href: '/newsletter-services-for-devtools',
        description: 'News roundups that keep you top of mind',
      },
      {
        name: 'Paid Sponsorships',
        href: '/paid-sponsorships-for-devtools',
        description: 'Newsletters, podcasts and communities',
      },
    ],
  },
  {
    name: 'Convert',
    tagline: 'Turn attention into pipeline',
    items: [
      {
        name: 'B2B Demand Generation',
        href: '/demand-generation-for-devtools',
        description: 'Campaigns that turn readers into leads',
      },
      {
        name: 'Pay-Per-Click Advertising',
        href: '/ppc-for-devtools',
        description: 'Paid search and social for developer tools',
      },
    ],
  },
]

// Shown at the bottom of the Services menu, side by side, each with a small
// image. Same shape for both so the bar stays balanced.
export type Promo = {
  label: string
  title: string
  href: string
  image: string
}

export const servicesPromos: Promo[] = [
  {
    label: 'Report',
    title: '2026 Developer Marketing Survey',
    href: '/2026-developer-marketing-survey',
    image:
      '/site/med-landscape/2026_developer_marketing_survey_og_draftdev.jpg',
  },
  {
    label: 'Case study',
    title: 'How a developer API platform won 72% of its AI citations',
    href: '/case-studies/developer-api-platform',
    image: '/draft/og/case_studies_og_draft_dev.jpg',
  },
]

export const callHref = '/call'
export const caseStudiesHref = '/case-studies'

// The simple dropdowns, in header order
export const menus: { name: string; items: NavItem[] }[] = [
  {
    name: 'Resources',
    items: [
      { name: 'Blog', href: '/learn' },
      { name: 'AEO Findings', href: '/aeo-findings' },
      { name: 'Guides and Templates', href: '/resources' },
      { name: 'Newsletter', href: '/newsletter' },
      { name: 'For Marketers', href: '/for-marketers' },
      { name: 'For DevRels', href: '/for-dev-rels' },
    ],
  },
  {
    name: 'Compare',
    items: [
      { name: 'vs. DevTool Agencies', href: '/compare' },
      { name: 'vs. Freelancers', href: '/draft-dev-vs-freelancers' },
      { name: 'vs. SEO Agencies', href: '/draft-dev-vs-seo-agency' },
      {
        name: 'vs. AI-Generated Content',
        href: '/draft-dev-vs-ai-gen-content',
      },
    ],
  },
  {
    name: 'Company',
    items: [
      { name: 'About', href: '/about' },
      { name: 'Write for Draft.dev', href: '/write' },
      { name: 'Join Our Developer Network', href: '/developer-network' },
      { name: 'Contact', href: 'mailto:support@draft.dev' },
    ],
  },
]
