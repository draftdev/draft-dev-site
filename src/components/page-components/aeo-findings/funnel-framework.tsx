import { ArrowDownIcon } from '@heroicons/react/24/outline'
import { Fragment } from 'react'
import { stageOrder, stages, type StageKey } from './stages'

// The three funnel stages as stacked cards joined by arrows.
// `highlight` picks the stage an article is about.
const FunnelFramework = ({ highlight }: { highlight?: StageKey }) => (
  <ol aria-label="Content funnel stages" className="mx-auto max-w-xl">
    {stageOrder.map((key, i) => {
      const s = stages[key]
      const on = key === highlight
      return (
        <Fragment key={key}>
          {i > 0 && (
            <li aria-hidden="true" className="flex justify-center py-2">
              <ArrowDownIcon className="size-6 text-gray-400" />
            </li>
          )}
          <li
            className={`rounded-2xl border-l-8 p-5 sm:p-6 ${
              on
                ? 'bg-[#f4f1f8] shadow-lg ring-2 ring-[#544b84]'
                : 'bg-white shadow-sm ring-1 ring-gray-200'
            }`}
            style={{ borderLeftColor: s.color }}
          >
            <p className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="text-primary font-semibold">
                {s.name} · {s.role}
              </span>
              {on && (
                <span className="rounded-full bg-[#544b84] px-2.5 py-0.5 text-xs font-semibold text-white">
                  The finding
                </span>
              )}
            </p>
            <h3 className="font-code text-secondary mt-2 text-lg font-semibold sm:text-xl">
              {s.content}
            </h3>
            <p className="mt-2 text-base text-gray-700">{s.job}</p>
            <p className="mt-3 text-sm text-gray-600">
              Example: <span className="italic">&ldquo;{s.example}&rdquo;</span>
            </p>
          </li>
        </Fragment>
      )
    })}
  </ol>
)

export default FunnelFramework
