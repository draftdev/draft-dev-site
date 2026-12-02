// The three funnel stages every AEO Findings article sorts content into.
// Colors are fixed per stage so each chart, card and table reads the same way.
// Middle uses the brand primary because it is the stage the first article
// highlights. Palette checked with the dataviz validator: colorblind
// separation passes; every mark also carries a text label, since the light
// top-stage color is below 3:1 against white.

export type StageKey = 'top' | 'middle' | 'bottom'

export type Stage = {
  key: StageKey
  name: string // "Top of funnel"
  short: string // "Top"
  role: string // "Awareness"
  content: string // "Thought leadership and informational posts"
  job: string
  example: string
  color: string
  // Text color that reads on top of the stage color
  onColor: string
}

export const stages: Record<StageKey, Stage> = {
  top: {
    key: 'top',
    name: 'Top of funnel',
    short: 'Top',
    role: 'Awareness',
    content: 'Thought leadership and informational posts',
    job: 'Builds awareness. Founders and CTOs share it to create buzz. Low buyer intent.',
    example: 'What is developer marketing?',
    color: '#9b8fd1',
    onColor: '#111827',
  },
  middle: {
    key: 'middle',
    name: 'Middle of funnel',
    short: 'Middle',
    role: 'Evaluation',
    content: 'Comparisons, listicles and roundups',
    job: 'Wins the shortlist. Buyers read X vs Y vs Z pages while they evaluate.',
    example: 'Top technical content marketing agencies',
    color: '#544b84',
    onColor: '#ffffff',
  },
  bottom: {
    key: 'bottom',
    name: 'Bottom of funnel',
    short: 'Bottom',
    role: 'Adoption',
    content: 'Tutorials and how-to guides',
    job: 'Drives adoption. Shows how to use the product, usually with tested code.',
    example: 'How to generate content ideas developers want',
    color: '#a8607f',
    onColor: '#ffffff',
  },
}

export const stageOrder: StageKey[] = ['top', 'middle', 'bottom']

// The standard opening, identical in every article
export const methodIntro = {
  lead: 'We sort content into three funnel stages, the same way we plan content for clients:',
  stages: [
    {
      key: 'top' as StageKey,
      label: 'Top of funnel:',
      text: 'thought leadership and informational posts. They build awareness and get shared, but buyers rarely act on them.',
    },
    {
      key: 'middle' as StageKey,
      label: 'Middle of funnel:',
      text: 'comparisons, listicles and roundups. Buyers read them while they build a shortlist.',
    },
    {
      key: 'bottom' as StageKey,
      label: 'Bottom of funnel:',
      text: 'tutorials and how-to guides. They show developers how to use a product, usually with tested code.',
    },
  ],
  close:
    'For each stage, we count how often AI assistants cite those pages as a source when they answer real buyer questions. We track ChatGPT, Claude, Perplexity and Google AI Overviews with Scrunch. We use our own data and, where noted, client data with no client named.',
}
