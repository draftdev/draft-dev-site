import type { StageSummary } from '../data'
import { stageOrder, stages } from '../stages'

// One row per stage: its share of pages above its share of citations, both
// on the same 0-100% scale, with the citation yield on the right. A stage
// whose citations bar is longer than its pages bar earns more than its size.
// The pages bar is a light tint and the citations bar is solid; each value
// is labelled in words too, so nothing depends on color alone.

const Bar = ({
  value,
  color,
  solid,
  text,
}: {
  value: number
  color: string
  solid: boolean
  text: string
}) => (
  // The bar uses at most 70% of the track, so its label always fits
  // right after it
  <div className="flex items-center gap-x-3">
    <div
      className="h-7 shrink-0 rounded-r-md sm:h-8"
      style={{
        width: `${value * 0.7}%`,
        minWidth: 4,
        backgroundColor: color,
        opacity: solid ? 1 : 0.35,
      }}
    />
    <p className="min-w-0 text-sm whitespace-nowrap text-gray-700">
      <span className="font-code text-base font-semibold text-gray-900">
        {value}%
      </span>{' '}
      {text}
    </p>
  </div>
)

const ShareBars = ({
  rows,
  totals,
}: {
  rows: StageSummary[]
  totals: { pages: number; citations: number }
}) => {
  const ordered = stageOrder.map((k) => rows.find((r) => r.stage === k)!)
  return (
    <div>
      {/* Legend */}
      <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
        <span className="flex items-center gap-x-2">
          <span
            aria-hidden="true"
            className="h-3 w-6 rounded-sm bg-[#544b84] opacity-35"
          />
          Share of the {totals.pages} pages cited
        </span>
        <span className="flex items-center gap-x-2">
          <span
            aria-hidden="true"
            className="h-3 w-6 rounded-sm bg-[#544b84]"
          />
          Share of the {totals.citations} AI citations
        </span>
      </div>

      <ul className="mt-6 space-y-3">
        {ordered.map((r) => {
          const s = stages[r.stage]
          const on = r.stage === 'middle'
          return (
            <li
              key={r.stage}
              aria-label={`${s.name}: ${r.pageShare}% of pages, ${r.citationShare}% of citations, citation yield ${r.yield}x`}
              className={`grid grid-cols-1 gap-4 rounded-2xl p-4 sm:grid-cols-[9rem_minmax(0,1fr)_6rem] sm:items-center sm:p-5 ${
                on
                  ? 'bg-[#f4f1f8] ring-2 ring-[#544b84]'
                  : 'bg-[#f8f6fb] ring-1 ring-[#5e5285]/10'
              }`}
            >
              <p>
                <span
                  className="inline-block rounded-full px-3 py-1 text-sm font-semibold"
                  style={{ backgroundColor: s.color, color: s.onColor }}
                >
                  {s.name}
                </span>
              </p>
              <div className="space-y-2">
                <Bar
                  value={r.pageShare}
                  color={s.color}
                  solid={false}
                  text={`of pages (${r.pages})`}
                />
                <Bar
                  value={r.citationShare}
                  color={s.color}
                  solid
                  text={`of citations (${r.citations})`}
                />
              </div>
              <p className="flex items-baseline gap-x-2 sm:flex-col sm:items-end sm:gap-x-0">
                <span
                  className={`font-code text-3xl font-semibold ${
                    on ? 'text-primary' : 'text-gray-500'
                  }`}
                >
                  {r.yield}x
                </span>
                <span className="text-xs text-gray-500">citation yield</span>
              </p>
            </li>
          )
        })}
      </ul>
      <p className="mt-4 text-sm text-gray-500">
        Citation yield = share of citations ÷ share of pages. Above 1x, a stage
        earns more than its share of pages.
      </p>
    </div>
  )
}

export default ShareBars
