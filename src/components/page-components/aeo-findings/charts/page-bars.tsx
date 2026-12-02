import Link from 'next/link'
import type { StageSummary } from '../data'
import { stageOrder, stages } from '../stages'

// Every cited page as one ranked bar, grouped by stage, on a plain linear
// scale. The scale stops at `cap` so the small pages stay readable; a page
// above it runs the full width with a break mark and its real count.

const PageBars = ({ rows, cap = 50 }: { rows: StageSummary[]; cap?: number }) => {
  const ordered = stageOrder.map((k) => rows.find((r) => r.stage === k)!)
  const ticks = [0, 10, 20, 30, 40, 50].filter((t) => t <= cap)

  return (
    <div className="space-y-8">
      {ordered.map((r) => {
        const s = stages[r.stage]
        return (
          <section key={r.stage} aria-label={s.name}>
            <p className="flex flex-wrap items-baseline gap-x-2 border-b border-gray-200 pb-2">
              <span
                aria-hidden="true"
                className="size-3 shrink-0 translate-y-0.5 rounded-sm"
                style={{ backgroundColor: s.color }}
              />
              <span className="text-base font-semibold text-gray-900">
                {s.name}
              </span>
              <span className="text-sm text-gray-500">
                {r.pages} pages · {r.citations} citations · typical page{' '}
                {r.median}
              </span>
            </p>
            <ol className="mt-3 space-y-2.5">
              {r.list.map((pg) => {
                const over = pg.citations > cap
                const width = (Math.min(pg.citations, cap) / cap) * 100
                return (
                  <li
                    key={pg.path}
                    className="grid grid-cols-1 gap-1 sm:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] sm:items-center sm:gap-4"
                  >
                    <Link
                      href={pg.path}
                      className="truncate text-sm text-gray-700 hover:text-primary hover:underline"
                      title={pg.title}
                    >
                      {pg.title}
                    </Link>
                    <div className="flex items-center gap-x-2">
                      <div className="relative h-5 min-w-0 flex-1">
                        {/* light gridlines */}
                        {ticks.slice(1).map((t) => (
                          <span
                            key={t}
                            aria-hidden="true"
                            className="absolute inset-y-0 w-px bg-gray-100"
                            style={{ left: `${(t / cap) * 100}%` }}
                          />
                        ))}
                        <div
                          className="relative h-full rounded-r-[4px]"
                          style={{
                            width: `${width}%`,
                            minWidth: 3,
                            backgroundColor: s.color,
                          }}
                        />
                        {over && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-[-3px] right-6 w-2 skew-x-[-20deg] bg-white"
                          />
                        )}
                      </div>
                      <span
                        className={`font-code w-10 shrink-0 text-right text-sm font-semibold ${
                          over ? 'text-primary' : 'text-gray-900'
                        }`}
                      >
                        {pg.citations}
                      </span>
                    </div>
                  </li>
                )
              })}
            </ol>
          </section>
        )
      })}

      {/* Axis */}
      <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] sm:gap-4">
        <span className="hidden sm:block" />
        <div className="flex items-center gap-x-2">
          <div className="relative h-5 flex-1 border-t border-gray-300 text-xs text-gray-500">
            {ticks.map((t) => (
              <span
                key={t}
                className="font-code absolute top-1 -translate-x-1/2"
                style={{ left: `${(t / cap) * 100}%` }}
              >
                {t}
              </span>
            ))}
          </div>
          <span className="w-10 shrink-0" />
        </div>
      </div>
      <p className="-mt-4 text-sm text-gray-500">
        AI citations per page. The scale stops at {cap}; the bar with a break
        runs past it.
      </p>
    </div>
  )
}

export default PageBars
