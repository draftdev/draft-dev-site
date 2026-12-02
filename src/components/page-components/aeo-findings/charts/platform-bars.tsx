import type { Platform } from '../data'
import { stageOrder, stages } from '../stages'

// One row per AI assistant. Left: the share of its answers that cited any
// Draft.dev page. Right: its citations of the cited pages as one bar split by
// stage, with the middle-stage share called out. Every segment is labelled
// with its count, so nothing depends on color alone.

const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0)

const PlatformBars = ({ platforms }: { platforms: Platform[] }) => {
  const maxBlog = Math.max(
    ...platforms.map((p) => p.blog.top + p.blog.middle + p.blog.bottom),
  )
  return (
    <div>
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-600">
        {stageOrder.map((k) => (
          <span key={k} className="flex items-center gap-x-2">
            <span
              aria-hidden="true"
              className="size-3 rounded-sm"
              style={{ backgroundColor: stages[k].color }}
            />
            {stages[k].name}
          </span>
        ))}
      </div>

      <ul className="mt-6 space-y-3">
        {platforms.map((p) => {
          const blog = p.blog.top + p.blog.middle + p.blog.bottom
          const rate = pct(p.answersCitingUs, p.answers)
          return (
            <li
              key={p.name}
              className="grid grid-cols-1 gap-4 rounded-2xl bg-[#f8f6fb] p-4 ring-1 ring-[#5e5285]/10 sm:grid-cols-[10rem_10rem_minmax(0,1fr)] sm:items-center sm:p-5"
            >
              <div>
                <p className="text-base font-semibold text-gray-900">
                  {p.name}
                </p>
                <p className="text-sm text-gray-500">
                  {p.answers.toLocaleString('en-US')} answers
                </p>
              </div>

              <div>
                <p className="font-code text-3xl font-semibold text-gray-900">
                  {rate}%
                </p>
                <p className="text-xs text-gray-500">
                  of its answers cited a sample page
                </p>
              </div>

              {blog ? (
                <div>
                  <div
                    className="flex h-8"
                    style={{
                      width: `${(blog / maxBlog) * 100}%`,
                      minWidth: 120,
                    }}
                    role="img"
                    aria-label={`${p.name}: ${blog} AI citations. ${stageOrder
                      .map((k) => `${stages[k].name} ${p.blog[k]}`)
                      .join(', ')}.`}
                  >
                    {stageOrder.map((k) =>
                      p.blog[k] ? (
                        <span
                          key={k}
                          className="flex items-center justify-center border-r-2 border-[#f8f6fb] text-xs font-semibold last:rounded-r-[4px] last:border-r-0"
                          style={{
                            width: `${(p.blog[k] / blog) * 100}%`,
                            backgroundColor: stages[k].color,
                            color: stages[k].onColor,
                          }}
                        >
                          {p.blog[k] / blog >= 0.08 ? p.blog[k] : ''}
                        </span>
                      ) : null,
                    )}
                  </div>
                  <p className="mt-2 text-sm text-gray-600">
                    <span className="font-code font-semibold text-gray-900">
                      {blog}
                    </span>{' '}
                    AI citations of {p.pagesCited} pages ·{' '}
                    <span className="text-primary font-semibold">
                      {pct(p.blog.middle, blog)}% middle of funnel
                    </span>
                  </p>
                </div>
              ) : (
                <p className="rounded-xl border border-dashed border-gray-300 px-4 py-3 text-sm text-gray-600">
                  {p.note}
                </p>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default PlatformBars
