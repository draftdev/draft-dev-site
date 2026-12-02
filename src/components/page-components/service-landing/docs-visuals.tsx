import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
} from '@heroicons/react/20/solid'
import type { ReactNode } from 'react'

// Illustrations for the technical documentation page. Each one shows the kind
// of thing a client gets from a service. They are examples, not client data.

// A window frame shared by all three illustrations
const Window = ({ file, children }: { file: string; children: ReactNode }) => (
  <div className="shadow-primary/10 flex min-h-[30rem] flex-col overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-[#e6e1ee]">
    <div className="flex items-center gap-x-2 border-b border-[#e6e1ee] bg-[#f7f5fa] px-4 py-3">
      <span className="size-2.5 rounded-full bg-rose-300" />
      <span className="size-2.5 rounded-full bg-amber-300" />
      <span className="size-2.5 rounded-full bg-emerald-300" />
      <span className="font-code ml-3 text-xs text-gray-500">{file}</span>
    </div>
    {children}
  </div>
)

const tones = {
  high: {
    Icon: XCircleIcon,
    icon: 'text-rose-500',
    badge: 'bg-rose-50 text-rose-700 ring-rose-200',
  },
  medium: {
    Icon: ExclamationTriangleIcon,
    icon: 'text-amber-500',
    badge: 'bg-amber-50 text-amber-700 ring-amber-200',
  },
  pass: {
    Icon: CheckCircleIcon,
    icon: 'text-emerald-500',
    badge: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  },
}

type Tone = keyof typeof tones

const Row = ({
  tone,
  page,
  note,
  tag,
}: {
  tone: Tone
  page: string
  note: string
  tag: string
}) => {
  const t = tones[tone]
  return (
    <li className="flex items-start gap-x-3 px-5 py-4">
      <t.Icon
        aria-hidden="true"
        className={`mt-0.5 size-5 flex-none ${t.icon}`}
      />
      <div className="min-w-0 flex-auto">
        <p className="font-code truncate text-sm text-gray-900">{page}</p>
        <p className="mt-0.5 text-sm text-gray-600">{note}</p>
      </div>
      <span
        className={`flex-none rounded-full px-2 py-0.5 text-xs font-medium ring-1 ${t.badge}`}
      >
        {tag}
      </span>
    </li>
  )
}

export const AuditReport = () => (
  <Window file="docs-audit.md">
    <ul className="divide-y divide-[#efebf4]">
      <Row
        tone="high"
        page="quickstart"
        note="Step 3 installs a package that no longer exists"
        tag="High"
      />
      <Row
        tone="high"
        page="api/users"
        note="Endpoint was renamed in v2; sample returns a 404"
        tag="High"
      />
      <Row
        tone="medium"
        page="guides/webhooks"
        note="Screenshot shows the old dashboard"
        tag="Medium"
      />
      <Row
        tone="pass"
        page="guides/auth"
        note="Every step and code sample works"
        tag="Pass"
      />
    </ul>
    <p className="mt-auto border-t border-[#efebf4] bg-[#fbfafd] px-5 py-3 text-xs text-gray-500">
      Example findings. Each issue comes with its fix.
    </p>
  </Window>
)

const docsTree = [
  { section: 'Getting started', pages: ['Quickstart', 'Installation'] },
  {
    section: 'Guides',
    pages: ['How-to guides', 'Use cases', 'Troubleshooting'],
  },
  {
    section: 'Reference',
    pages: ['API reference', 'SDK reference', 'CLI reference'],
  },
  { section: 'Concepts', pages: ['Architecture', 'Core concepts'] },
  { section: 'More', pages: ['Integrations', 'Sample apps', 'Changelog'] },
]

// The page tree of an example docs set, in 2 columns at every width
export const DocsSite = () => (
  <Window file="docs.yourproduct.com">
    <nav
      aria-label="Example docs navigation"
      className="grid grid-cols-2 gap-x-6 gap-y-5 p-6"
    >
      {docsTree.map(({ section, pages }) => (
        <div key={section}>
          <p className="font-code text-primary text-xs font-semibold">
            {section}
          </p>
          <ul className="mt-1.5 space-y-1">
            {pages.map((page) => (
              <li
                key={page}
                className={`rounded-md px-2 py-0.5 text-sm ${
                  page === 'Quickstart'
                    ? 'bg-[#efebf4] font-medium text-gray-900'
                    : 'text-gray-600'
                }`}
              >
                {page}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
    <p className="mt-auto border-t border-[#efebf4] bg-[#fbfafd] px-5 py-3 text-xs text-gray-500">
      Example docs set. Every code sample is tested.
    </p>
  </Window>
)

const Mark = ({ ok }: { ok: boolean }) =>
  ok ? (
    <CheckCircleIcon
      aria-label="Found"
      className="mx-auto size-5 text-emerald-500"
    />
  ) : (
    <XCircleIcon
      aria-label="Not found"
      className="mx-auto size-5 text-rose-500"
    />
  )

const indexRows = [
  { page: '/quickstart', google: true, ai: true, why: 'Found and cited' },
  {
    page: '/api/v2/users',
    google: false,
    ai: false,
    why: 'Orphan page, no internal links',
  },
  {
    page: '/sdk/python',
    google: false,
    ai: false,
    why: 'Blocked by robots.txt',
  },
  {
    page: '/guides/webhooks',
    google: false,
    ai: false,
    why: 'Renders only with JavaScript',
  },
]

export const IndexCheck = () => (
  <Window file="index-check.md">
    <table className="w-full text-left">
      <thead>
        <tr className="border-b border-[#efebf4] text-xs text-gray-500">
          <th scope="col" className="px-5 py-3 font-medium">
            Page
          </th>
          <th scope="col" className="w-16 py-3 text-center font-medium">
            Google
          </th>
          <th
            scope="col"
            className="w-20 py-3 pr-5 text-center font-medium whitespace-nowrap"
          >
            AI search
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-[#efebf4]">
        {indexRows.map((r) => (
          <tr key={r.page}>
            <td className="px-5 py-3">
              <p className="font-code text-sm text-gray-900">{r.page}</p>
              <p
                className={`mt-0.5 text-xs ${
                  r.google && r.ai ? 'text-emerald-700' : 'text-rose-600'
                }`}
              >
                {r.why}
              </p>
            </td>
            <td className="py-3">
              <Mark ok={r.google} />
            </td>
            <td className="py-3 pr-5">
              <Mark ok={r.ai} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
    <p className="mt-auto border-t border-[#efebf4] bg-[#fbfafd] px-5 py-3 text-xs text-gray-500">
      Example check. We fix each blocker, then track AI search every month.
    </p>
  </Window>
)
