import type { ReactNode } from 'react'

// The five charts of the first AEO Findings study, drawn in HTML so they stay
// sharp and readable on any screen. One system for all of them:
// - one highlight (brand purple, comparison pages) against neutral tints,
//   and each page type keeps its color in every chart
// - bars are h-12 (h-14 from sm), labels sit above each bar, values sit
//   beside it in the same type size
// - every value is printed as text, so nothing depends on color alone

const PURPLE = '#544b84' // comparison pages, the highlight
const PURPLE_LIGHT = '#a49ccb' // comparison share in a non-highlighted row
const TOP = '#ddd8ea' // thought leadership
const BOTTOM = '#aaa5bb' // tutorials

// The same names everywhere on the page
export const TYPES = {
  top: 'Thought leadership',
  middle: 'Comparison pages',
  bottom: 'Tutorials',
}

export const SOURCE =
  'Source: Scrunch data, 71 buyer questions and 6,559 AI answers, 31 Aug to 29 Nov 2026'

const BAR = 'h-12 sm:h-14'
const VALUE = 'font-code block text-2xl font-semibold text-gray-900'
const NOTE = 'block text-xs text-gray-500 sm:text-sm'
const LABEL = 'text-sm font-semibold text-gray-700'
// Light bars get a hairline so they hold their edge on the tinted card
const EDGE = 'ring-1 ring-[#5e5285]/10 ring-inset'

// The frame every chart sits in, in the site card style: a brand-gradient
// header with the figure label, title and subtitle, the chart on white, then
// the source and the draft.dev mark on a lavender footer
export const ChartCard = ({
  label,
  title,
  subtitle,
  children,
  footer = SOURCE,
}: {
  label: string
  title: string
  subtitle: string
  children: ReactNode
  footer?: string
}) => (
  <figure className="my-12 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-[#5e5285]/10 lg:-mx-12">
    <div className="bg-gradient-brand relative isolate overflow-hidden px-6 py-6 sm:px-10 sm:py-7">
      <div
        aria-hidden="true"
        className="absolute -top-16 -right-16 -z-10 h-48 w-48 rounded-full bg-amber-300/20 blur-2xl"
      />
      <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-semibold text-white ring-1 ring-white/20">
        {label}
      </span>
      <p className="font-code mt-3 text-xl font-semibold text-balance text-white sm:text-2xl">
        {title}
      </p>
      <p className="mt-1.5 text-sm text-white/80 sm:text-base">{subtitle}</p>
    </div>
    <div className="px-6 py-8 sm:px-10">{children}</div>
    <figcaption className="flex items-center justify-between gap-x-4 border-t border-[#5e5285]/10 bg-[#f8f6fb] px-6 py-3 sm:px-10">
      <span className="text-xs text-gray-500">{footer}</span>
      <span className="font-code text-primary shrink-0 text-sm font-semibold">
        draft.dev
      </span>
    </figcaption>
  </figure>
)

const Legend = () => (
  <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-600">
    {(
      [
        [TYPES.top, TOP],
        [TYPES.middle, PURPLE],
        [TYPES.bottom, BOTTOM],
      ] as const
    ).map(([name, color]) => (
      <span key={name} className="flex items-center gap-x-2">
        <span
          aria-hidden="true"
          className={`size-3 shrink-0 rounded-sm ${EDGE}`}
          style={{ backgroundColor: color }}
        />
        {name}
      </span>
    ))}
  </div>
)

// 1. Share of citations vs share of pages, as two 100% stacked bars
const shareRows = [
  { label: 'Share of AI citations', values: [30, 61, 9] },
  { label: 'Share of cited pages', values: [59, 26, 15] },
]
const shareParts = [
  { name: TYPES.top, color: TOP },
  { name: TYPES.middle, color: PURPLE },
  { name: TYPES.bottom, color: BOTTOM },
]

export const ShareStack = () => (
  <div>
    <Legend />
    <div className="mt-6 space-y-6">
      {shareRows.map((r) => (
        <div
          key={r.label}
          role="img"
          aria-label={`${r.label}: ${shareParts
            .map((p, i) => `${p.name} ${r.values[i]}%`)
            .join(', ')}`}
        >
          <p className={LABEL}>{r.label}</p>
          <div className={`mt-2 flex gap-x-0.5 ${BAR}`}>
            {shareParts.map((p, i) => {
              const on = p.color === PURPLE
              return (
                <div
                  key={p.name}
                  className={`flex min-w-0 items-center px-2.5 sm:px-3 ${
                    i === 0 ? `rounded-l-md ${EDGE}` : ''
                  } ${i === shareParts.length - 1 ? 'rounded-r-md' : ''}`}
                  style={{
                    width: `${r.values[i]}%`,
                    backgroundColor: p.color,
                  }}
                >
                  <span
                    className={`font-code text-lg font-semibold ${
                      on ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    {r.values[i]}%
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  </div>
)

// 2. One comparison page vs all thought leadership pages combined, on a
// track that leaves room for the value beside the longest bar
const TRACK = 0.72
const versus = [
  {
    label: 'The top comparison page',
    value: 267,
    note: '55% of all citations',
    color: PURPLE,
  },
  {
    label: 'All 16 thought leadership pages, combined',
    value: 147,
    note: '30% of all citations',
    color: TOP,
  },
]

export const OneVsAll = () => (
  <ul className="space-y-6">
    {versus.map((v) => (
      <li
        key={v.label}
        aria-label={`${v.label}: ${v.value} citations, ${v.note}`}
      >
        <p className={LABEL}>{v.label}</p>
        <div className="mt-2 flex items-center gap-x-3">
          <div
            className={`shrink-0 rounded-r-md ${BAR} ${
              v.color === TOP ? EDGE : ''
            }`}
            style={{
              width: `${(v.value / 267) * TRACK * 100}%`,
              backgroundColor: v.color,
            }}
          />
          <p className="min-w-0 leading-tight">
            <span className={VALUE}>{v.value}</span>
            <span className={NOTE}>{v.note}</span>
          </p>
        </div>
      </li>
    ))}
  </ul>
)

// 3. Share of each assistant's citations that went to comparison pages, on
// a 0-100% scale with a dashed guide at 50%
const assistants = [
  { name: 'ChatGPT', pct: 81, of: '74 of 91 citations' },
  { name: 'Google AI Overviews', pct: 57, of: '96 of 169 citations' },
  { name: 'Perplexity', pct: 56, of: '126 of 225 citations' },
]

const Half = () => (
  <span
    aria-hidden="true"
    className="absolute -inset-y-1.5 border-l border-dashed border-gray-500"
    style={{ left: `${50 * TRACK}%` }}
  />
)

export const AssistantShare = () => (
  <div>
    <ul className="space-y-6">
      {assistants.map((a) => (
        <li
          key={a.name}
          aria-label={`${a.name}: ${a.pct}% of its citations went to comparison pages, ${a.of}`}
        >
          <p className={LABEL}>{a.name}</p>
          <div className="relative mt-2 flex items-center gap-x-3">
            <Half />
            <div
              className={`shrink-0 rounded-r-md ${BAR}`}
              style={{
                width: `${a.pct * TRACK}%`,
                backgroundColor: a.name === 'ChatGPT' ? PURPLE : PURPLE_LIGHT,
              }}
            />
            <p className="min-w-0 leading-tight">
              <span className={VALUE}>{a.pct}%</span>
              <span className={`${NOTE} whitespace-nowrap`}>{a.of}</span>
            </p>
          </div>
        </li>
      ))}
      <li>
        <p className={LABEL}>Claude</p>
        <p
          className={`mt-2 flex w-full items-center rounded-md border border-dashed border-gray-400 px-4 text-sm text-gray-600 sm:w-[72%] ${BAR}`}
        >
          No web sources cited in 1,700 answers
        </p>
      </li>
    </ul>
    <p className="mt-6 flex items-center gap-x-2 text-xs text-gray-500 sm:text-sm">
      <span
        aria-hidden="true"
        className="h-4 border-l border-dashed border-gray-500"
      />
      Dashed line marks 50%
    </p>
  </div>
)

// 4. Buyer questions, out of 71, that cited each page type at least once
const questionCols = [
  { name: TYPES.top, value: 21, color: TOP },
  { name: TYPES.middle, value: 35, color: PURPLE },
  { name: TYPES.bottom, value: 5, color: BOTTOM },
]

export const QuestionColumns = () => (
  <div
    role="img"
    aria-label={`Buyer questions, out of 71, that led AI to cite each type of page: ${questionCols
      .map((c) => `${c.name} ${c.value}`)
      .join(', ')}`}
  >
    <div className="grid h-64 grid-cols-3 items-end gap-x-4 border-b border-gray-300 sm:h-72 sm:gap-x-10">
      {questionCols.map((c) => (
        <div key={c.name} className="flex h-full flex-col justify-end">
          <span className="font-code text-center text-2xl font-semibold text-gray-900">
            {c.value}
          </span>
          <div
            className={`mt-2 rounded-t-md ${c.color === TOP ? EDGE : ''}`}
            style={{
              height: `${(c.value / 40) * 85}%`,
              backgroundColor: c.color,
            }}
          />
        </div>
      ))}
    </div>
    <div className="mt-3 grid grid-cols-3 gap-x-4 text-center sm:gap-x-10">
      {questionCols.map((c) => (
        <span key={c.name} className={LABEL}>
          {c.name}
        </span>
      ))}
    </div>
  </div>
)

// 5. The framework: three stages, comparison pages highlighted
const framework = [
  {
    stage: 'Top of funnel',
    name: TYPES.top,
    content: 'Informational posts and opinion pieces',
    example: 'Why our inference platform is different',
    color: TOP,
  },
  {
    stage: 'Middle of funnel',
    name: TYPES.middle,
    content: 'Listicles, roundups and “X vs Y” pages',
    example: 'Best agentic AI platforms',
    color: PURPLE,
  },
  {
    stage: 'Bottom of funnel',
    name: TYPES.bottom,
    content: 'How-to guides, usually with tested code',
    example: 'How to use an MCP server to do a task',
    color: BOTTOM,
  },
]

export const FrameworkCards = () => (
  <ol className="grid grid-cols-1 gap-3 sm:grid-cols-3">
    {framework.map((f) => {
      const on = f.color === PURPLE
      return (
        <li
          key={f.stage}
          className={`flex flex-col rounded-xl p-5 ${
            on
              ? 'bg-[#544b84] text-white shadow-md'
              : 'bg-[#f8f6fb] ring-1 ring-[#5e5285]/10'
          }`}
        >
          <p className="flex items-center gap-x-2">
            <span
              aria-hidden="true"
              className={`size-3 shrink-0 rounded-sm ${on ? 'ring-1 ring-white/60' : EDGE}`}
              style={{ backgroundColor: f.color }}
            />
            <span
              className={`text-xs font-semibold tracking-wide uppercase ${
                on ? 'text-amber-300' : 'text-secondary'
              }`}
            >
              {f.stage}
            </span>
          </p>
          <p
            className={`font-code mt-3 text-lg font-semibold ${
              on ? 'text-white' : 'text-gray-900'
            }`}
          >
            {f.name}
          </p>
          <p
            className={`mt-1 mb-4 text-sm ${on ? 'text-white/85' : 'text-gray-600'}`}
          >
            {f.content}
          </p>
          <p
            className={`mt-auto border-t pt-3 text-sm ${
              on
                ? 'border-white/20 text-white/85'
                : 'border-gray-200 text-gray-600'
            }`}
          >
            <span className={on ? 'text-white/60' : 'text-gray-500'}>
              Example:{' '}
            </span>
            &ldquo;{f.example}&rdquo;
          </p>
        </li>
      )
    })}
  </ol>
)
