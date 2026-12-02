// Facts for the /compare pages. Draft.dev facts are confirmed by the team;
// competitor facts come only from each vendor's own site, with the date checked.
// A null value means the vendor does not say, and renders as a dash.

import { animalz } from './competitors/animalz'
import { argot } from './competitors/argot'
import { campfireLabs } from './competitors/campfire-labs'
import { catchy } from './competitors/catchy'
import { codecontent } from './competitors/codecontent'
import { codeless } from './competitors/codeless'
import { contentTurbine } from './competitors/content-turbine'
import { devSpotlight } from './competitors/dev-spotlight'
import { devmarklab } from './competitors/devmarklab'
import { devtoolsAcademy } from './competitors/devtools-academy'
import { discoveredLabs } from './competitors/discovered-labs'
import { ercule } from './competitors/ercule'
import { everyDeveloper } from './competitors/everydeveloper'
import { firstPageSage } from './competitors/first-page-sage'
import { graphite } from './competitors/graphite'
import { growAndConvert } from './competitors/grow-and-convert'
import { growthx } from './competitors/growthx'
import { hackmamba } from './competitors/hackmamba'
import { infrasity } from './competitors/infrasity'
import { literallyDev } from './competitors/literally-dev'
import { manicule } from './competitors/manicule'
import { nogood } from './competitors/nogood'
import { omniscientDigital } from './competitors/omniscient-digital'
import { optimist } from './competitors/optimist'
import { ritza } from './competitors/ritza'
import { studio1 } from './competitors/studio1'
import { wizardOnDemand } from './competitors/wizard-on-demand'

export type FactKey =
  | 'who'
  | 'network'
  | 'based'
  | 'builtFor'
  | 'content'
  | 'docs'
  | 'video'
  | 'aeo'
  | 'aiTracking'
  | 'paid'
  | 'distribution'
  | 'pricing'
  | 'minTerm'
  | 'start'
  | 'revisions'
  | 'guarantee'

// Guarantee is optional: its table row only shows for competitors we have
// checked it for, so unchecked pages don't show a misleading "Not stated"
export type Facts = Record<Exclude<FactKey, 'guarantee'>, string | null> & {
  guarantee?: string | null
}

export const rowGroups: {
  title: string
  rows: { key: FactKey; label: string }[]
}[] = [
  {
    title: 'Team',
    rows: [
      { key: 'who', label: 'Who creates the content' },
      { key: 'network', label: 'Expert network' },
      { key: 'based', label: 'Where the team is based' },
      { key: 'builtFor', label: 'Built for' },
    ],
  },
  {
    title: 'Content',
    rows: [
      { key: 'content', label: 'Content delivery' },
      { key: 'docs', label: 'Technical documentation' },
      { key: 'video', label: 'Video' },
    ],
  },
  {
    title: 'AI visibility',
    rows: [
      { key: 'aeo', label: 'AEO and GEO service' },
      { key: 'aiTracking', label: 'How AI visibility is measured' },
    ],
  },
  {
    title: 'Marketing and distribution',
    rows: [
      { key: 'paid', label: 'Marketing channels' },
      { key: 'distribution', label: 'Distribution' },
    ],
  },
  {
    title: 'Working together',
    rows: [
      { key: 'pricing', label: 'Pricing' },
      { key: 'minTerm', label: 'Minimum term' },
      { key: 'guarantee', label: 'Guarantee' },
      { key: 'start', label: 'Time to first pieces' },
      { key: 'revisions', label: 'Revisions' },
    ],
  },
]

export const draftFacts: Facts = {
  who: 'Researched in-house, checked by one of our engineers who tests the code, then polished by a technical editor',
  network:
    '300+ engineers and subject matter experts, about the top 3% of 9,000+ developers in our talent pool',
  based: 'Chicago, IL and Naperville, IL',
  builtFor:
    'Developer tools and AI platforms, from first launch to scaling go-to-market',
  content:
    'Ready-to-publish content every week: blog posts, tutorials, comparison pages, landing pages, lead magnets and more. 3,000+ pieces published so far',
  docs: 'Yes, including API reference docs, kept up to date as your product changes',
  video: 'Yes, video tutorials plus a full video marketing service',
  aeo: 'Yes, a dedicated AEO and GEO service',
  aiTracking:
    'A baseline before work starts, then monthly AI citation tracking and a report across ChatGPT, Claude, Perplexity and Google AI Overviews',
  paid: 'Paid ads, Reddit marketing, newsletter, podcast and community sponsorships, and developer influencer distribution',
  distribution:
    'Every piece shared on Reddit, Hacker News, DEV, Hashnode, LinkedIn and newsletters, plus 300 to 500 developers shortlisted from our own 7,000+ network, included',
  pricing: 'From $9,000 a month for strategy, content and distribution',
  minTerm:
    '3 months to set your strategy and build momentum, then month to month',
  start:
    'Starts within 1 to 2 weeks, first pieces within 3 weeks, with strategy included',
  revisions: 'Unlimited',
  guarantee: 'Guaranteed delivery schedule',
}

// One labelled row on the hero cards, with each side's value
export type HeroRow = { label: string; draft: string; them: string }

export type Competitor = {
  slug: string
  name: string
  // Section on the hub page
  // Top section, devtool specialists in the lower section, then general agencies
  category:
    | 'DevTool content and marketing agencies'
    | 'More DevTool agencies'
    | 'Other agencies'
  // One line for the hub card
  tagline: string
  // One-sentence verdict under the H1
  verdict: string
  // Short, fair summary of each side
  summary: { draft: string; them: string }
  facts: Facts
  // Who should pick which
  pickThem: string[]
  pickDraft: string[]
  faqs: { question: string; answer: string }[]
  sources: string[]
  checked: string
  // Optional pitch: when set, the page leads with why buyers choose Draft.dev,
  // shows client results next, and lists "Pick Draft.dev" first
  pitch?: {
    // Short points on the Draft.dev hero card, in place of the default facts
    heroPoints?: string[]
    // Labelled rows shown on both hero cards in the same order, so the buyer
    // can compare line for line. Replaces the bullets on both cards.
    heroRows?: HeroRow[]
    reasons: {
      title: string
      body: string
      // A measured client result that backs up the reason
      stat?: { value: string; label: string }
      // A client quote, shown in the same box when no stat fits the reason
      quote?: { text: string; by: string }
      href?: string
      cta?: string
    }[]
    // The six cards under "Key Differences": rows where the two really differ
    keyRows: FactKey[]
    // Named client quotes to show, by the person's name in the shared
    // testimonials list (components/media/testimonials/testimonials-group)
    quotes?: string[]
  }
}

// Competitors whose rebuilt page is ready. Every other competitor shows as
// "Coming soon" on the hub, with no link and no page, until it is added here.
const live = new Set(
  [
    literallyDev,
    hackmamba,
    ritza,
    catchy,
    wizardOnDemand,
    argot,
    infrasity,
    studio1,
    devmarklab,
    ercule,
    everyDeveloper,
    devSpotlight,
    animalz,
    discoveredLabs,
    firstPageSage,
    graphite,
    nogood,
    omniscientDigital,
    optimist,
    campfireLabs,
    devtoolsAcademy,
    manicule,
    codecontent,
    contentTurbine,
    growthx,
    growAndConvert,
    codeless,
  ].map((c) => c.slug),
)
export const isLive = (c: Competitor) => live.has(c.slug)

export const competitors: Competitor[] = [
  literallyDev,
  hackmamba,
  everyDeveloper,
  ritza,
  ercule,
  catchy,
  wizardOnDemand,
  argot,
  infrasity,
  devSpotlight,
  animalz,
  discoveredLabs,
  firstPageSage,
  graphite,
  nogood,
  omniscientDigital,
  optimist,
  campfireLabs,
  devtoolsAcademy,
  studio1,
  devmarklab,
  manicule,
  codecontent,
  contentTurbine,
  growthx,
  growAndConvert,
  codeless,
]
