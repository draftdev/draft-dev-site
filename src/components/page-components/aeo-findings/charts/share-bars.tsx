import type { StageSummary } from '../data'
import { stageOrder, stages } from '../stages'

// Two 100% stacked bars: share of citations above share of pages.
// Each segment shows its percentage when there is room; the legend below
// repeats every value, so nothing depends on color alone.
const Bar = ({
  label,
  rows,
  pick,
}: {
  label: string
  rows: StageSummary[]
  pick: (r: StageSummary) => { share: number; count: number; unit: string }
}) => (
  <div>
    <p className="text-sm font-semibold text-gray-900 sm:text-base">{label}</p>
    <div
      role="img"
      aria-label={`${label}: ${rows
        .map((r) => {
          const v = pick(r)
          return `${stages[r.stage].name} ${v.share}% (${v.count} ${v.unit})`
        })
        .join(', ')}`}
      className="mt-2 flex h-14 gap-0.5 sm:h-16"
    >
      {rows.map((r) => {
        const v = pick(r)
        const s = stages[r.stage]
        return (
          <div
            key={r.stage}
            title={`${s.name}: ${v.share}% (${v.count} ${v.unit})`}
            style={{
              width: `${v.share}%`,
              backgroundColor: s.color,
              color: s.onColor,
            }}
            className="flex min-w-0 items-center justify-center overflow-hidden first:rounded-l-md last:rounded-r-md"
          >
            {v.share >= 8 && (
              <span className="font-code text-sm font-semibold sm:text-xl">
                {v.share}%
              </span>
            )}
          </div>
        )
      })}
    </div>
  </div>
)

const ShareBars = ({ rows }: { rows: StageSummary[] }) => {
  const ordered = stageOrder.map((k) => rows.find((r) => r.stage === k)!)
  return (
    <div>
      <div className="space-y-6">
        <Bar
          label="Share of AI citations"
          rows={ordered}
          pick={(r) => ({
            share: r.citationShare,
            count: r.citations,
            unit: 'citations',
          })}
        />
        <Bar
          label="Share of pages cited"
          rows={ordered}
          pick={(r) => ({ share: r.pageShare, count: r.pages, unit: 'pages' })}
        />
      </div>
      {/* Legend with every value: one column per stage */}
      <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {ordered.map((r) => {
          const s = stages[r.stage]
          return (
            <li
              key={r.stage}
              className={`rounded-xl p-4 ${
                r.stage === 'middle'
                  ? 'bg-[#f4f1f8] ring-2 ring-[#544b84]'
                  : 'bg-gray-50 ring-1 ring-gray-200'
              }`}
            >
              <p className="flex items-center gap-x-2 text-sm font-semibold text-gray-900">
                <span
                  aria-hidden="true"
                  className="size-3 shrink-0 rounded-sm"
                  style={{ backgroundColor: s.color }}
                />
                {s.name}
              </p>
              <p className="mt-2 text-sm text-gray-700">
                <span className="font-code font-semibold text-gray-900">
                  {r.citationShare}%
                </span>{' '}
                of citations ({r.citations})
              </p>
              <p className="text-sm text-gray-700">
                <span className="font-code font-semibold text-gray-900">
                  {r.pageShare}%
                </span>{' '}
                of pages ({r.pages})
              </p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default ShareBars
