import {
  BAR,
  BOTTOM,
  EDGE,
  LABEL,
  NOTE,
  PURPLE,
  VALUE,
  barWidth,
} from './study-charts'

// Charts for AEO Findings 02, on how ChatGPT, Perplexity and Google AI
// Overviews cite different sources. Same system as the first study: one
// highlight in brand purple, the rest in a neutral gray, every value printed
// as text, and bars that reveal as they scroll into view.

type Row = {
  label: string
  value: number // drawn length, as a share of `max`
  display: string // the value as printed
  note: string
  highlight?: boolean
  detail?: string
}

// Horizontal bars, label above each bar and value beside it, with an
// optional line of detail under the bar
const BarList = ({ rows, max }: { rows: Row[]; max: number }) => (
  <ul className="space-y-6">
    {rows.map((r) => (
      <li key={r.label} aria-label={`${r.label}: ${r.display}, ${r.note}`}>
        <p className={LABEL}>{r.label}</p>
        <div className="mt-2 flex items-center gap-x-3">
          <div
            className={`aeo-reveal-x shrink-0 rounded-r-md ${BAR} ${
              r.highlight ? '' : EDGE
            }`}
            style={{
              width: barWidth(r.value / max),
              minWidth: '0.375rem',
              backgroundColor: r.highlight ? PURPLE : BOTTOM,
            }}
          />
          <p className="min-w-0 leading-tight">
            <span className={VALUE}>{r.display}</span>
            <span className={`${NOTE} whitespace-nowrap`}>{r.note}</span>
          </p>
        </div>
        {r.detail && (
          <p className="mt-2 text-xs text-gray-600 sm:text-sm">{r.detail}</p>
        )}
      </li>
    ))}
  </ul>
)

// 1. How many assistants cited each website
const overlap = [
  { label: 'One assistant', sites: 2295, pct: 77 },
  { label: 'Two assistants', sites: 471, pct: 16 },
  { label: 'All three', sites: 233, pct: 8 },
]

export const SiteOverlap = () => (
  <div
    role="img"
    aria-label={`The 2,999 websites AI cited, by how many assistants cited them: ${overlap
      .map((o) => `${o.label} ${o.pct}% (${o.sites.toLocaleString('en-US')})`)
      .join(', ')}`}
  >
    <div className="grid h-64 grid-cols-3 items-end gap-x-4 border-b border-gray-300 sm:h-72 sm:gap-x-10">
      {overlap.map((o, i) => (
        <div key={o.label} className="flex h-full flex-col justify-end">
          <span className="font-code text-center text-2xl font-semibold text-gray-900">
            {o.pct}%
          </span>
          <div
            className={`aeo-reveal-y mt-2 rounded-t-md ${i === 0 ? '' : EDGE}`}
            style={{
              height: `${(o.pct / 90) * 85}%`,
              backgroundColor: i === 0 ? PURPLE : BOTTOM,
            }}
          />
        </div>
      ))}
    </div>
    <div className="mt-3 grid grid-cols-3 gap-x-4 text-center sm:gap-x-10">
      {overlap.map((o) => (
        <p key={o.label} className="leading-tight">
          <span className={`${LABEL} block`}>{o.label}</span>
          <span className="mt-0.5 block text-xs text-gray-500 sm:text-sm">
            {o.sites.toLocaleString('en-US')} sites
          </span>
        </p>
      ))}
    </div>
  </div>
)

// 2. Share of each assistant's citations that went to community sites
// The detail line counts the AI answers that cited each big community site
export const CommunityShare = () => (
  <BarList
    max={100}
    rows={[
      {
        label: 'Google AI Overviews',
        value: 21,
        display: '21%',
        note: '2,131 of 10,121 citations',
        highlight: true,
        detail: 'Reddit 407 · YouTube 401 · Medium 112 · Quora 84 answers',
      },
      {
        label: 'Perplexity',
        value: 7,
        display: '7%',
        note: '602 of 8,291 citations',
        detail: 'Reddit 3 · YouTube 1 · Medium 11 · Quora 0 answers',
      },
      {
        label: 'ChatGPT',
        value: 4,
        display: '4%',
        note: '524 of 12,464 citations',
        detail: 'Reddit 17 · YouTube 4 · Medium 3 · Quora 0 answers',
      },
    ]}
  />
)

// 3. Homepages among each assistant's 150 most-cited pages
export const HomepageShare = () => (
  <BarList
    max={150}
    rows={[
      {
        label: 'ChatGPT',
        value: 71,
        display: '71',
        note: 'of its 150 top pages',
        highlight: true,
      },
      {
        label: 'Perplexity',
        value: 7,
        display: '7',
        note: 'of its 150 top pages',
      },
      {
        label: 'Google AI Overviews',
        value: 3,
        display: '3',
        note: 'of its 150 top pages',
      },
    ]}
  />
)

// 4. Pages shared between the assistants' 25 most-cited pages
export const TopPageOverlap = () => (
  <BarList
    max={25}
    rows={[
      {
        label: 'Google AI Overviews and Perplexity',
        value: 8,
        display: '8',
        note: 'of 25 pages shared',
      },
      {
        label: 'ChatGPT and Perplexity',
        value: 7,
        display: '7',
        note: 'of 25 pages shared',
      },
      {
        label: 'ChatGPT and Google AI Overviews',
        value: 3,
        display: '3',
        note: 'of 25 pages shared',
      },
      {
        label: 'All three assistants',
        value: 2,
        display: '2',
        note: 'of 25 pages shared',
        highlight: true,
      },
    ]}
  />
)
