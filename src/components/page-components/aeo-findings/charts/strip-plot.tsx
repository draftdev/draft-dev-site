'use client'

import { useMemo, useState } from 'react'
import useMeasure from 'react-use-measure'
import type { CitedPage } from '../data'
import { stageOrder, stages, type StageKey } from '../stages'

// One dot per cited page, one row per stage, on a log scale. Dots with the
// same or nearby values are swarmed up and down so none hide each other.
// Hover, focus or tap a dot to see the page title and count.

const R = 6 // dot radius
const PAD_L = 10
const PAD_R = 44 // room for the value label on the right-most dot
const TICKS = [1, 3, 10, 30, 100, 300]
const MAX = 300

type Placed = CitedPage & { x: number; dy: number }

const swarm = (pages: CitedPage[], xOf: (v: number) => number): Placed[] => {
  const placed: Placed[] = []
  const sorted = [...pages].sort((a, b) => a.citations - b.citations)
  for (const pg of sorted) {
    const x = xOf(pg.citations)
    // Try offsets 0, -1, +1, -2, +2... until the dot doesn't touch another
    for (let i = 0; ; i++) {
      const dy = (i % 2 ? -1 : 1) * Math.ceil(i / 2) * (R * 2 + 1)
      const clash = placed.some(
        (o) => Math.hypot(o.x - x, o.dy - dy) < R * 2 + 1,
      )
      if (!clash) {
        placed.push({ ...pg, x, dy })
        break
      }
    }
  }
  return placed
}

const StripPlot = ({ pages }: { pages: CitedPage[] }) => {
  const [ref, bounds] = useMeasure()
  // Draw at a default width until measured, so the chart shows on first
  // paint; the viewBox scales it to fit until the real width is known
  const width = bounds.width || 800
  const [active, setActive] = useState<string | null>(null)

  const xOf = useMemo(() => {
    const inner = Math.max(width - PAD_L - PAD_R, 10)
    return (v: number) => PAD_L + (Math.log10(v) / Math.log10(MAX)) * inner
  }, [width])

  const rows = useMemo(
    () =>
      stageOrder.map((stage) => {
        const dots = swarm(
          pages.filter((p) => p.stage === stage),
          xOf,
        )
        const spread = Math.max(...dots.map((d) => Math.abs(d.dy)))
        return { stage, dots, height: spread * 2 + R * 2 + 16 }
      }),
    [pages, xOf],
  )

  return (
    <div ref={ref} className="relative">
      {rows.map(({ stage, dots, height }) => (
        <StripRow
          key={stage}
          stage={stage}
          dots={dots}
          height={height}
          width={width}
          xOf={xOf}
          active={active}
          setActive={setActive}
        />
      ))}

      <>
        <svg
          width="100%"
          viewBox={`0 0 ${width} 20`}
          aria-hidden="true"
          className="block"
        >
          {TICKS.map((t) => (
            <text
              key={t}
              x={xOf(t)}
              y={14}
              textAnchor="middle"
              className="fill-gray-600 text-xs"
            >
              {t}
            </text>
          ))}
        </svg>
        <p className="mt-1 text-center text-sm text-gray-600">
          AI citations per page (log scale)
        </p>
      </>
    </div>
  )
}

const StripRow = ({
  stage,
  dots,
  height,
  width,
  xOf,
  active,
  setActive,
}: {
  stage: StageKey
  dots: Placed[]
  height: number
  width: number
  xOf: (v: number) => number
  active: string | null
  setActive: (k: string | null) => void
}) => {
  const s = stages[stage]
  const mid = height / 2
  const top = dots.reduce((a, b) => (b.citations > a.citations ? b : a))
  const current = dots.find((d) => d.path === active)

  return (
    <div className="relative border-b border-gray-200 pt-4 first:pt-0">
      <p className="flex items-center gap-x-2 text-sm font-semibold text-gray-900">
        <span
          aria-hidden="true"
          className="size-3 rounded-full"
          style={{ backgroundColor: s.color }}
        />
        {s.name}
        <span className="font-normal text-gray-600">· {dots.length} pages</span>
      </p>
      <div className="relative">
        <svg
          width="100%"
          viewBox={`0 0 ${width} ${height}`}
          role="group"
          aria-label={`${s.name}: ${dots.length} pages`}
          className="block overflow-visible"
        >
          {TICKS.map((t) => (
            <line
              key={t}
              x1={xOf(t)}
              x2={xOf(t)}
              y1={4}
              y2={height - 4}
              className="stroke-gray-200"
              strokeDasharray="2 3"
            />
          ))}
          {dots.map((d) => {
            const isActive = d.path === active
            return (
              <g
                key={d.path}
                tabIndex={0}
                role="img"
                aria-label={`${d.title}: ${d.citations} citations`}
                className="cursor-pointer outline-none"
                onMouseEnter={() => setActive(d.path)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(d.path)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(d.path)}
              >
                {/* Larger invisible hit target */}
                <circle cx={d.x} cy={mid + d.dy} r={R + 5} fill="transparent" />
                <circle
                  cx={d.x}
                  cy={mid + d.dy}
                  r={isActive ? R + 2 : R}
                  fill={s.color}
                  stroke={isActive ? '#111827' : '#ffffff'}
                  strokeWidth={2}
                />
              </g>
            )
          })}
          {/* Label the most-cited page in each row with its count */}
          <text
            x={top.x + R + 6}
            y={mid + top.dy + 4}
            className="font-code fill-gray-900 text-sm font-semibold"
            aria-hidden="true"
          >
            {top.citations}
          </text>
        </svg>
        {current && (
          <div
            role="tooltip"
            className="pointer-events-none absolute z-10 w-56 -translate-x-1/2 -translate-y-full rounded-lg bg-gray-900 px-3 py-2 text-sm text-white shadow-lg"
            style={{
              left: Math.min(Math.max(current.x, 116), width - 116),
              top: mid + current.dy - R - 6,
            }}
          >
            <p className="font-semibold">{current.title}</p>
            <p className="text-white/80">
              {current.citations} citation{current.citations === 1 ? '' : 's'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default StripPlot
