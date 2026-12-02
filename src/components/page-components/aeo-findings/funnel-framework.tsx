import { ChevronDownIcon } from '@heroicons/react/24/outline'
import { Fragment } from 'react'
import { stageOrder, stages, type StageKey } from './stages'

// The three funnel stages as a narrowing stack of cards, joined by arrows.
// `highlight` picks the stage an article is about. Widths narrow from sm up;
// on phones every card is full width so the text stays readable.
const widths = ['sm:w-full', 'sm:w-[92%]', 'sm:w-[84%]']

const FunnelFramework = ({
  highlight,
  highlightLabel = 'The finding',
}: {
  highlight?: StageKey
  highlightLabel?: string
}) => (
  <ol aria-label="Content funnel stages" className="flex flex-col items-center">
    {stageOrder.map((key, i) => {
      const s = stages[key]
      const on = key === highlight
      return (
        <Fragment key={key}>
          {i > 0 && (
            <li aria-hidden="true" className="py-1.5">
              <ChevronDownIcon className="size-5 text-gray-400" />
            </li>
          )}
          <li
            className={`relative w-full overflow-hidden rounded-2xl ${widths[i]} ${
              on
                ? 'bg-gradient-brand text-white shadow-xl'
                : 'bg-white shadow-sm ring-1 ring-[#5e5285]/10'
            }`}
          >
            {/* Stage color strip */}
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-2"
              style={{ backgroundColor: s.color }}
            />
            <div className="py-5 pr-5 pl-7 sm:pr-6 sm:pl-8">
              <p className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span
                  className={`font-semibold ${on ? 'text-amber-300' : 'text-primary'}`}
                >
                  {s.name} · {s.role}
                </span>
                {on && (
                  <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-semibold text-gray-900">
                    {highlightLabel}
                  </span>
                )}
              </p>
              <h3
                className={`font-code mt-2 text-lg font-semibold ${
                  on ? 'text-white' : 'text-secondary'
                }`}
              >
                {s.content}
              </h3>
              <p
                className={`mt-1.5 text-base ${on ? 'text-white/90' : 'text-gray-600'}`}
              >
                {s.job}
              </p>
              <p
                className={`mt-3 text-sm ${on ? 'text-white/75' : 'text-gray-500'}`}
              >
                Example:{' '}
                <span className="italic">&ldquo;{s.example}&rdquo;</span>
              </p>
            </div>
          </li>
        </Fragment>
      )
    })}
  </ol>
)

export default FunnelFramework
