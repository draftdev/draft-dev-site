import type { ReactNode } from 'react'

// The five charts of the first AEO Findings study, drawn in HTML so they stay
// sharp and readable on any screen. Every chart uses one highlight (brand
// purple, the comparison stage) against neutral tints, and every value is
// printed as text, so nothing depends on color alone.

const PURPLE = '#544b84'
const TOP = '#ddd8ea' // thought leadership, light neutral
const BOTTOM = '#aaa5bb' // tutorials, mid neutral
const PURPLE_LIGHT = '#a49ccb' // comparison share, not the highlight

export const SOURCE =
  'Source: Scrunch data, 71 buyer questions and 6,559 AI answers, 31 Aug to 29 Nov 2026'

// The frame every chart sits in: title, subtitle, chart, then the source and
// the draft.dev mark on a footer strip
export const ChartCard = ({
  title,
  subtitle,
  children,
  footer = SOURCE,
}: {
  title: string
  subtitle?: string
  children: ReactNode
  footer?: string
}) => (
  <figure className="not-prose my-10 overflow-hidden rounded-2xl bg-[#f8f6fb] ring-1 ring-[#5e5285]/10">
    <div className="px-5 pt-6 sm:px-8 sm:pt-8">
      <p className="font-code text-xl font-semibold text-balance text-gray-900 sm:text-2xl">
        {title}
      </p>
      {subtitle && (
        <p className="mt-1.5 text-sm text-gray-500 sm:text-base">{subtitle}</p>
      )}
    </div>
    <div className="px-5 pt-6 pb-7 sm:px-8 sm:pb-8">{children}</div>
    <figcaption className="flex items-center justify-between gap-x-4 border-t border-[#5e5285]/10 bg-white/60 px-5 py-3 sm:px-8">
      <span className="text-xs text-gray-500">{footer}</span>
      <span className="font-code text-primary shrink-0 text-sm font-semibold">
        draft.dev
      </span>
    </figcaption>
  </figure>
)

const Swatch = ({ color }: { color: string }) => (
  <span
    aria-hidden="true"
    className="size-3 shrink-0 rounded-sm"
    style={{ backgroundColor: color }}
  />
)

// 1. Share of citations vs share of pages, as two 100% stacked bars
const shareRows = [
  {
    label: 'Share of AI citations',
    parts: [
      { name: 'Thought leadership', value: 30, color: TOP },
      { name: 'Comparisons and listicles', value: 61, color: PURPLE },
      { name: 'Tutorials', value: 9, color: BOTTOM },
    ],
  },
  {
    label: 'Share of cited pages',
    parts: [
      { name: 'Thought leadership', value: 59, color: TOP },
      { name: 'Comparisons and listicles', value: 26, color: PURPLE },
      { name: 'Tutorials', value: 15, color: BOTTOM },
    ],
  },
]

export const ShareStack = () => (
  <div>
    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-600">
      {shareRows[0].parts.map((p) => (
        <span key={p.name} className="flex items-center gap-x-2">
          <Swatch color={p.color} />
          {p.name}
        </span>
      ))}
    </div>
    <div className="mt-6 space-y-6">
      {shareRows.map((r) => (
        <div
          key={r.label}
          role="img"
          aria-label={`${r.label}: ${r.parts.map((p) => `${p.name} ${p.value}%`).join(', ')}`}
        >
          <p className="text-sm font-semibold text-gray-700">{r.label}</p>
          <div className="mt-2 flex h-14 gap-x-0.5 sm:h-16">
            {r.parts.map((p, i) => {
              const on = p.color === PURPLE
              return (
                <div
                  key={p.name}
                  className={`flex min-w-0 flex-col justify-center px-2 sm:px-3 ${
                    i === 0 ? 'rounded-l-md' : ''
                  } ${i === r.parts.length - 1 ? 'rounded-r-md' : ''}`}
                  style={{ width: `${p.value}%`, backgroundColor: p.color }}
                >
                  <span
                    className={`font-code text-base font-semibold sm:text-lg ${
                      on ? 'text-white' : 'text-gray-900'
                    }`}
                  >
                    {p.value}%
                  </span>
                  {p.value >= 25 && (
                    <span
                      className={`hidden truncate text-xs sm:block ${
                        on ? 'text-white/85' : 'text-gray-700'
                      }`}
                    >
                      {p.name}
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  </div>
)

// 2. One comparison page vs all thought leadership pages combined
const versus = [
  {
    label: '1 comparison page',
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
        <p className="text-sm font-semibold text-gray-700">{v.label}</p>
        <div className="mt-2 flex items-center gap-x-3">
          <div
            className="h-12 shrink-0 rounded-r-md ring-1 ring-[#5e5285]/10 ring-inset sm:h-14"
            style={{
              width: `${(v.value / 267) * 72}%`,
              backgroundColor: v.color,
            }}
          />
          <p className="min-w-0 leading-tight">
            <span className="font-code block text-2xl font-semibold text-gray-900 sm:text-3xl">
              {v.value}
            </span>
            <span className="block text-xs text-gray-500 sm:text-sm">
              {v.note}
            </span>
          </p>
        </div>
      </li>
    ))}
  </ul>
)

// 3. Share of each assistant's citations that went to comparison pages, with
// a guide line at 50%
const assistants = [
  { name: 'ChatGPT', pct: 81, of: '74 of 91 citations' },
  { name: 'Google AI Overviews', pct: 57, of: '96 of 169 citations' },
  { name: 'Perplexity', pct: 56, of: '126 of 225 citations' },
]

export const AssistantShare = () => (
  <div>
    <ul className="space-y-5">
      {assistants.map((a) => (
        <li
          key={a.name}
          aria-label={`${a.name}: ${a.pct}% of its citations went to comparison pages, ${a.of}`}
          className="grid grid-cols-1 gap-2 sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:items-center sm:gap-4"
        >
          <p className="text-sm font-semibold text-gray-700">{a.name}</p>
          <div className="relative flex items-center gap-x-3">
            {/* 50% guide, on the same 72% track the bars use */}
            <span
              aria-hidden="true"
              className="absolute inset-y-[-6px] border-l border-dashed border-gray-400"
              style={{ left: '36%' }}
            />
            <div
              className="h-10 shrink-0 rounded-r-md"
              style={{
                width: `${a.pct * 0.72}%`,
                backgroundColor: a.name === 'ChatGPT' ? PURPLE : PURPLE_LIGHT,
              }}
            />
            <p className="min-w-0 leading-tight">
              <span className="font-code block text-xl font-semibold text-gray-900">
                {a.pct}%
              </span>
              <span className="block text-xs whitespace-nowrap text-gray-500">
                {a.of}
              </span>
            </p>
          </div>
        </li>
      ))}
      <li className="grid grid-cols-1 gap-2 sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:items-center sm:gap-4">
        <p className="text-sm font-semibold text-gray-700">Claude</p>
        <p className="rounded-md border border-dashed border-gray-400 px-4 py-2.5 text-sm text-gray-600">
          No web sources cited{' '}
          <span className="text-gray-500">(1,700 answers)</span>
        </p>
      </li>
    </ul>
    <p className="mt-5 flex items-center gap-x-2 text-xs text-gray-500 sm:pl-[11.5rem]">
      <span
        aria-hidden="true"
        className="h-3 border-l border-dashed border-gray-400"
      />
      Dashed line marks 50%
    </p>
  </div>
)

// 4. Buyer questions (of 71) that cited each stage at least once
const questionCols = [
  { name: 'Thought leadership', value: 21, color: TOP },
  { name: 'Comparisons and listicles', value: 35, color: PURPLE },
  { name: 'Tutorials', value: 5, color: BOTTOM },
]

export const QuestionColumns = () => (
  <div
    role="img"
    aria-label={`Buyer questions, out of 71, that cited each stage: ${questionCols
      .map((c) => `${c.name} ${c.value}`)
      .join(', ')}`}
  >
    <div className="grid h-64 grid-cols-3 items-end gap-x-4 border-b border-gray-300 sm:h-72 sm:gap-x-10">
      {questionCols.map((c) => (
        <div key={c.name} className="flex h-full flex-col justify-end">
          <span className="font-code text-center text-2xl font-semibold text-gray-900 sm:text-3xl">
            {c.value}
          </span>
          <div
            className="mt-2 rounded-t-md"
            style={{
              height: `${(c.value / 40) * 85}%`,
              backgroundColor: c.color,
            }}
          />
        </div>
      ))}
    </div>
    <div className="mt-3 grid grid-cols-3 gap-x-4 text-center text-xs text-gray-600 sm:gap-x-10 sm:text-sm">
      {questionCols.map((c) => (
        <span key={c.name}>{c.name}</span>
      ))}
    </div>
  </div>
)

// 5. The framework: three stages, the middle one highlighted
const framework = [
  {
    stage: 'Top',
    role: 'Awareness',
    content: 'Thought leadership and informational posts',
    example: 'Why our inference platform is different',
  },
  {
    stage: 'Middle',
    role: 'Evaluation',
    content: 'Comparisons, listicles and roundups',
    example: 'Best agentic AI platforms',
  },
  {
    stage: 'Bottom',
    role: 'Adoption',
    content: 'Tutorials and how-to guides',
    example: 'How to use an MCP server to do a task',
  },
]

export const FrameworkCards = () => (
  <ol className="grid grid-cols-1 gap-3 sm:grid-cols-3">
    {framework.map((f) => {
      const on = f.stage === 'Middle'
      return (
        <li
          key={f.stage}
          className={`flex flex-col rounded-xl p-5 ${
            on
              ? 'bg-gradient-brand text-white shadow-md'
              : 'bg-white ring-1 ring-[#5e5285]/10'
          }`}
        >
          <p
            className={`text-xs font-semibold tracking-wide uppercase ${
              on ? 'text-amber-300' : 'text-secondary'
            }`}
          >
            {f.stage} · {f.role}
          </p>
          <p
            className={`font-code mt-3 mb-4 text-lg leading-snug font-semibold ${
              on ? 'text-white' : 'text-gray-900'
            }`}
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
            <span className={on ? 'text-white/60' : 'text-gray-400'}>
              Example:{' '}
            </span>
            &ldquo;{f.example}&rdquo;
          </p>
        </li>
      )
    })}
  </ol>
)
