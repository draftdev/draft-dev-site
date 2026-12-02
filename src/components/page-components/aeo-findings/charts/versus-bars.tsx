import type { CitedPage } from '../data'
import { stages, type StageKey } from '../stages'

// One page against a whole stage, on one horizontal scale. The stage bar is
// split into one segment per page, so the reader sees 16 small pages adding
// up to less than the single page above them.
const VersusBars = ({
  page,
  groupLabel,
  groupPages,
}: {
  page: { label: string; stage: StageKey; value: number }
  groupLabel: string
  groupPages: CitedPage[]
}) => {
  const groupTotal = groupPages.reduce((n, p) => n + p.citations, 0)
  const max = Math.max(page.value, groupTotal)
  const ratio = (page.value / groupTotal).toFixed(1)
  const ps = stages[page.stage]
  const gs = stages[groupPages[0].stage]

  return (
    <div
      role="img"
      aria-label={`${page.label}: ${page.value} citations from 1 page. ${groupLabel}: ${groupTotal} citations from ${groupPages.length} pages.`}
    >
      <div className="space-y-6">
        <div>
          <p className="flex items-baseline justify-between gap-x-4 text-sm">
            <span className="font-semibold text-gray-900">{page.label}</span>
            <span className="shrink-0 text-gray-500">1 page</span>
          </p>
          <div className="mt-2 flex items-center gap-x-3">
            <div
              className="h-11 rounded-r-lg"
              style={{
                width: `calc(${(page.value / max) * 100}% - 3.5rem)`,
                backgroundColor: ps.color,
              }}
            />
            <span className="font-code text-2xl font-semibold text-gray-900">
              {page.value}
            </span>
          </div>
        </div>
        <div>
          <p className="flex items-baseline justify-between gap-x-4 text-sm">
            <span className="font-semibold text-gray-900">{groupLabel}</span>
            <span className="shrink-0 text-gray-500">
              {groupPages.length} pages
            </span>
          </p>
          <div className="mt-2 flex items-center gap-x-3">
            <div
              className="flex h-11 overflow-hidden rounded-r-lg"
              style={{ width: `calc(${(groupTotal / max) * 100}% - 3.5rem)` }}
            >
              {groupPages.map((p) => (
                <div
                  key={p.path}
                  title={`${p.title}: ${p.citations}`}
                  className="h-full border-r border-white last:border-r-0"
                  style={{
                    width: `${(p.citations / groupTotal) * 100}%`,
                    backgroundColor: gs.color,
                  }}
                />
              ))}
            </div>
            <span className="font-code text-2xl font-semibold text-gray-900">
              {groupTotal}
            </span>
          </div>
        </div>
      </div>
      <p className="mt-6 flex items-center gap-x-3 rounded-xl bg-[#f4f1f8] px-4 py-3 text-sm text-gray-700">
        <span className="font-code text-primary text-2xl font-semibold">
          {ratio}x
        </span>
        <span>the citations, from 1 page instead of {groupPages.length}</span>
      </p>
    </div>
  )
}

export default VersusBars
