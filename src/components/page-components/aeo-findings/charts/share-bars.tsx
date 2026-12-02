import type { StageSummary } from '../data'
import { stageOrder, stages } from '../stages'

// Share of pages (top bar) flowing into share of citations (bottom bar).
// The ribbons between the bars show each stage growing or shrinking, so the
// middle of funnel visibly widens from a quarter of pages to most citations.
// Every segment carries its percentage, and the yield cards repeat every
// value, so nothing depends on color alone.

type Pick = (r: StageSummary) => number

const Bar = ({
  label,
  total,
  rows,
  pick,
  below = false,
}: {
  label: string
  total: string
  rows: StageSummary[]
  pick: Pick
  // Put the label under the bar, so the ribbons touch the bar itself
  below?: boolean
}) => (
  <div className={below ? 'flex flex-col-reverse' : ''}>
    <p
      className={`flex items-baseline justify-between text-sm ${below ? 'mt-2' : 'mb-2'}`}
    >
      <span className="font-semibold text-gray-900">{label}</span>
      <span className="text-gray-500">{total}</span>
    </p>
    <div
      role="img"
      aria-label={`${label}: ${rows
        .map((r) => `${stages[r.stage].name} ${pick(r)}%`)
        .join(', ')}`}
      className="flex h-12 gap-0.5 sm:h-14"
    >
      {rows.map((r) => {
        const s = stages[r.stage]
        const v = pick(r)
        return (
          <div
            key={r.stage}
            title={`${s.name}: ${v}%`}
            style={{
              width: `${v}%`,
              backgroundColor: s.color,
              color: s.onColor,
            }}
            className="flex min-w-0 items-center justify-center gap-x-1.5 overflow-hidden first:rounded-l-lg last:rounded-r-lg"
          >
            {v >= 20 && (
              <span className="hidden text-sm font-medium opacity-90 sm:inline">
                {s.short}
              </span>
            )}
            {v >= 8 && (
              <span className="font-code text-sm font-semibold sm:text-lg">
                {v}%
              </span>
            )}
          </div>
        )
      })}
    </div>
  </div>
)

// The ribbons, drawn in percent units so they stretch with the bars
const Ribbons = ({ rows }: { rows: StageSummary[] }) => {
  let topX = 0
  let bottomX = 0
  return (
    <svg
      viewBox="0 0 100 10"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="block h-14 w-full sm:h-20"
    >
      {rows.map((r) => {
        const t0 = topX
        const b0 = bottomX
        topX += r.pageShare
        bottomX += r.citationShare
        const on = r.stage === 'middle'
        return (
          <polygon
            key={r.stage}
            points={`${t0},0 ${topX},0 ${bottomX},10 ${b0},10`}
            fill={stages[r.stage].color}
            fillOpacity={on ? 0.35 : 0.12}
          />
        )
      })}
    </svg>
  )
}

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
      <Bar
        label="Share of pages cited"
        total={`${totals.pages} pages`}
        rows={ordered}
        pick={(r) => r.pageShare}
      />
      <Ribbons rows={ordered} />
      <Bar
        label="Share of AI citations"
        total={`${totals.citations} citations`}
        rows={ordered}
        pick={(r) => r.citationShare}
        below
      />

      {/* Yield per stage: what each stage earns relative to its size */}
      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {ordered.map((r) => {
          const s = stages[r.stage]
          const on = r.stage === 'middle'
          return (
            <li
              key={r.stage}
              className={`flex flex-col rounded-2xl p-5 ${
                on
                  ? 'bg-gradient-brand text-white shadow-lg'
                  : 'bg-[#f4f1f8] text-gray-900'
              }`}
            >
              <p className="flex items-center gap-x-2 text-sm font-semibold">
                <span
                  aria-hidden="true"
                  className={`size-3 shrink-0 rounded-sm ${on ? 'ring-1 ring-white/60' : ''}`}
                  style={{ backgroundColor: s.color }}
                />
                {s.name}
              </p>
              <p
                className={`font-code mt-3 text-4xl font-semibold ${
                  on ? 'text-amber-300' : 'text-primary'
                }`}
              >
                {r.yield}x
              </p>
              <p
                className={`text-sm ${on ? 'text-white/80' : 'text-gray-600'}`}
              >
                citation yield
              </p>
              <p
                className={`mt-3 border-t pt-3 text-sm ${
                  on
                    ? 'border-white/20 text-white/90'
                    : 'border-gray-200 text-gray-700'
                }`}
              >
                {r.citationShare}% of citations ({r.citations})
                <br />
                {r.pageShare}% of pages ({r.pages})
              </p>
            </li>
          )
        })}
      </ul>
      <p className="mt-4 text-sm text-gray-500">
        Citation yield = share of citations ÷ share of pages. Above 1x, a stage
        earns more than its share.
      </p>
    </div>
  )
}

export default ShareBars
