import type { StageQuestions } from '../data'
import { stages } from '../stages'

// One column per stage: how many of the buyer questions led to a citation of
// that stage, then the questions that cited it most, with a small bar each.

const QuestionCards = ({
  groups,
  totalQuestions,
}: {
  groups: StageQuestions[]
  totalQuestions: number
}) => {
  const max = Math.max(...groups.flatMap((g) => g.top.map((t) => t.answers)))
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {groups.map((g) => {
        const s = stages[g.stage]
        const on = g.stage === 'middle'
        return (
          <div
            key={g.stage}
            className={`rounded-2xl p-5 ${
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
            <p className="mt-3 flex items-baseline gap-x-2">
              <span
                className={`font-code text-4xl font-semibold ${
                  on ? 'text-primary' : 'text-gray-900'
                }`}
              >
                {g.questions}
              </span>
              <span className="text-sm text-gray-600">
                of {totalQuestions} questions led to a citation
              </span>
            </p>
            <ol className="mt-5 space-y-4 border-t border-gray-200 pt-4">
              {g.top.map((t) => (
                <li key={t.q}>
                  <p className="text-sm text-gray-800">
                    &ldquo;{t.q.trim()}&rdquo;
                  </p>
                  <div className="mt-1.5 flex items-center gap-x-2">
                    <span
                      className="h-2 rounded-r-[4px]"
                      style={{
                        width: `${(t.answers / max) * 60}%`,
                        backgroundColor: s.color,
                      }}
                    />
                    <span className="font-code shrink-0 text-xs font-semibold whitespace-nowrap text-gray-700">
                      {t.answers} answers
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )
      })}
    </div>
  )
}

export default QuestionCards
