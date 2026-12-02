import type { StageSummary } from '../data'
import { stages } from '../stages'

// Two small bar charts side by side, one row per stage: total citations on
// the left, the median page on the right. Each chart has its own scale, so
// the reader compares rows within a chart, never across the two.
const MiniBar = ({
  value,
  max,
  color,
  strong,
}: {
  value: number
  max: number
  color: string
  strong: boolean
}) => (
  <div className="flex items-center gap-x-2">
    <div
      className="h-7 rounded-r-md"
      style={{
        width: `calc(${(value / max) * 100}% - 2.75rem)`,
        minWidth: 4,
        backgroundColor: color,
      }}
    />
    <span
      className={`font-code text-base ${
        strong ? 'font-bold text-gray-900' : 'font-semibold text-gray-700'
      }`}
    >
      {value}
    </span>
  </div>
)

const TotalVsMedian = ({
  rows,
  caption,
}: {
  rows: StageSummary[]
  caption: string
}) => {
  const maxTotal = Math.max(...rows.map((r) => r.citations))
  const maxMedian = Math.max(...rows.map((r) => r.median))
  return (
    <div>
      <table className="w-full table-fixed border-collapse text-left">
        <caption className="sr-only">
          Total citations and median citations per cited page, by stage
        </caption>
        <thead>
          <tr className="text-sm text-gray-500">
            <th scope="col" className="w-20 pb-3 font-medium sm:w-24">
              <span className="sr-only">Stage</span>
            </th>
            <th scope="col" className="pr-4 pb-3 font-medium">
              Total citations
            </th>
            <th
              scope="col"
              className="border-l border-gray-200 pb-3 pl-4 font-medium"
            >
              Typical page
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const s = stages[r.stage]
            return (
              <tr key={r.stage}>
                <th
                  scope="row"
                  className="py-2 pr-2 text-sm font-semibold text-gray-900"
                >
                  <span className="flex items-center gap-x-2">
                    <span
                      aria-hidden="true"
                      className="size-3 shrink-0 rounded-sm"
                      style={{ backgroundColor: s.color }}
                    />
                    <span className="leading-tight">
                      {s.short}
                      <span className="block text-xs font-normal text-gray-500">
                        of funnel
                      </span>
                    </span>
                  </span>
                </th>
                <td className="py-2 pr-4">
                  <MiniBar
                    value={r.citations}
                    max={maxTotal}
                    color={s.color}
                    strong={r.citations === maxTotal}
                  />
                </td>
                <td className="border-l border-gray-200 py-2 pl-4">
                  <MiniBar
                    value={r.median}
                    max={maxMedian}
                    color={s.color}
                    strong={r.median === maxMedian}
                  />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <p className="mt-6 rounded-xl bg-[#f4f1f8] px-4 py-3 text-sm text-gray-700">
        {caption}
      </p>
    </div>
  )
}

export default TotalVsMedian
