import { BarList } from './assistant-charts'
import { BOTTOM, EDGE, LABEL, PURPLE } from './study-charts'

// Charts for AEO Findings 03, on how long a page stays among the most cited.
// Same system as the other studies: one highlight in brand purple, the rest
// in a neutral gray, every value printed as text.

type Column = { label: string; value: number; highlight?: boolean }

// Columns standing on a shared baseline, value above and label below
const Columns = ({
  columns,
  max,
  height,
}: {
  columns: Column[]
  max: number
  height: string
}) => (
  <>
    <div
      className={`flex items-end gap-x-2 border-b border-gray-300 sm:gap-x-4 ${height}`}
    >
      {columns.map((c) => (
        <div
          key={c.label}
          className="flex h-full min-w-0 flex-1 flex-col justify-end"
        >
          <span className="font-code text-center text-2xl font-semibold text-gray-900">
            {c.value}
          </span>
          <div
            className={`aeo-reveal-y mt-2 rounded-t-md ${c.highlight ? '' : EDGE}`}
            style={{
              height: `${(c.value / max) * 80}%`,
              backgroundColor: c.highlight ? PURPLE : BOTTOM,
            }}
          />
        </div>
      ))}
    </div>
    <div className="mt-3 flex gap-x-2 text-center sm:gap-x-4">
      {columns.map((c) => (
        <span
          key={c.label}
          className="min-w-0 flex-1 text-xs text-gray-600 sm:text-sm"
        >
          {c.label}
        </span>
      ))}
    </div>
  </>
)

const describe = (columns: Column[]) =>
  columns.map((c) => `${c.label}: ${c.value}`).join(', ')

// 1. How many of month 1's top 50 pages are still in the top 50
const stillCited: Column[] = [
  { label: 'Month 1', value: 50 },
  { label: 'Month 2', value: 30 },
  { label: 'Month 3', value: 26, highlight: true },
]

export const PagesStillCited = () => (
  <div
    role="img"
    aria-label={`Month 1's top 50 pages still in the top 50. ${describe(stillCited)}`}
  >
    <Columns columns={stillCited} max={50} height="h-56 sm:h-60" />
  </div>
)

// 2. Two new pages, by the number of AI answers that cited them each month
const newPages: { title: string; columns: Column[] }[] = [
  {
    title: 'Published mid-month 2',
    columns: [
      { label: 'Month 1', value: 0 },
      { label: 'Month 2', value: 17 },
      { label: 'Month 3', value: 44, highlight: true },
    ],
  },
  {
    title: 'Published end of month 2',
    columns: [
      { label: 'Month 1', value: 0 },
      { label: 'Month 2', value: 0 },
      { label: 'Month 3', value: 26, highlight: true },
    ],
  },
]

export const NewPages = () => (
  <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
    {newPages.map((p) => (
      <div
        key={p.title}
        role="img"
        aria-label={`${p.title}, AI answers citing it. ${describe(p.columns)}`}
      >
        <p className={`${LABEL} mb-3`}>{p.title}</p>
        <Columns columns={p.columns} max={44} height="h-40 sm:h-48" />
      </div>
    ))}
  </div>
)

// 3. Share of the top 50 websites and top 50 pages that stayed
export const SitesAndPages = () => (
  <BarList
    max={100}
    rows={[
      {
        label: 'Websites',
        value: 70,
        display: '70%',
        note: '35 of 50 stayed',
        highlight: true,
      },
      { label: 'Pages', value: 52, display: '52%', note: '26 of 50 stayed' },
    ]}
  />
)

// 4. Pages still in the top 50 two months later, by where they started
export const StayedByRank = () => (
  <BarList
    max={100}
    rows={[
      {
        label: 'Ranked 1 to 10',
        value: 90,
        display: '90%',
        note: '9 of 10 stayed',
        highlight: true,
      },
      {
        label: 'Ranked 11 to 25',
        value: 60,
        display: '60%',
        note: '9 of 15 stayed',
      },
      {
        label: 'Ranked 26 to 50',
        value: 32,
        display: '32%',
        note: '8 of 25 stayed',
      },
    ]}
  />
)
