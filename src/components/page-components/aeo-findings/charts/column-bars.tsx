import { stages, type StageKey } from '../stages'

export type Column = {
  key: string
  label: string
  sub?: string
  stage: StageKey
  value: number
  display?: string // value as shown; defaults to the number
}

// Vertical bars on one shared scale, with the value above each bar and the
// label below. Used for "one page vs a whole stage" and for medians.
const ColumnBars = ({
  columns,
  ariaLabel,
  height = 240,
}: {
  columns: Column[]
  ariaLabel: string
  height?: number
}) => {
  const max = Math.max(...columns.map((c) => c.value))
  return (
    <div role="img" aria-label={ariaLabel}>
      <div
        className="flex items-end justify-center gap-x-4 border-b border-gray-300 sm:gap-x-8"
        style={{ height: height + 48 }}
      >
        {columns.map((c) => {
          const s = stages[c.stage]
          return (
            <div
              key={c.key}
              className="flex w-full max-w-36 flex-col items-center justify-end"
              title={`${c.label}: ${c.display ?? c.value}`}
            >
              <p className="font-code mb-2 text-2xl font-semibold text-gray-900 sm:text-4xl">
                {c.display ?? c.value}
              </p>
              <div
                className="w-full rounded-t-md"
                style={{
                  height: Math.max((c.value / max) * height, 4),
                  backgroundColor: s.color,
                }}
              />
            </div>
          )
        })}
      </div>
      <div className="mt-3 flex justify-center gap-x-4 sm:gap-x-8">
        {columns.map((c) => (
          <div key={c.key} className="w-full max-w-36 text-center">
            <p className="text-sm font-semibold text-gray-900">{c.label}</p>
            {c.sub && <p className="text-sm text-gray-600">{c.sub}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}

export default ColumnBars
