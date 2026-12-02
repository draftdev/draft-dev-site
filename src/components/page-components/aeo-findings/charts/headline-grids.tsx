// The headline finding as two grids on one cell size: one tile per cited
// page, then 100 squares for the share of citations. The lit tiles are the
// highlighted stage, so a small block of pages visibly becomes most of the
// citations. Built for the gradient panel: amber on translucent white.

const Cells = ({
  total,
  lit,
  label,
}: {
  total: number
  lit: number
  label: string
}) => (
  <div
    role="img"
    aria-label={label}
    className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-[3px] sm:gap-1"
  >
    {Array.from({ length: total }, (_, i) => (
      <span
        key={i}
        className={`aspect-square rounded-[3px] ${
          i < lit ? 'bg-amber-300' : 'bg-white/15'
        }`}
      />
    ))}
  </div>
)

const Row = ({
  value,
  caption,
  children,
}: {
  value: string
  caption: string
  children: React.ReactNode
}) => (
  <div>
    <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <span className="font-code text-4xl font-semibold whitespace-nowrap text-amber-300 sm:text-5xl">
        {value}
      </span>
      <span className="text-base text-white/85">{caption}</span>
    </p>
    <div className="mt-3">{children}</div>
  </div>
)

const HeadlineGrids = ({
  stageName,
  pagesLit,
  pagesTotal,
  share,
}: {
  stageName: string
  pagesLit: number
  pagesTotal: number
  share: number
}) => (
  <div className="space-y-7 rounded-2xl bg-white/10 p-6 ring-1 ring-white/20 sm:p-7">
    <Row
      value={`${pagesLit} of ${pagesTotal}`}
      caption={`cited pages are ${stageName.toLowerCase()}`}
    >
      <Cells
        total={pagesTotal}
        lit={pagesLit}
        label={`${pagesLit} of ${pagesTotal} cited pages are ${stageName.toLowerCase()} pages`}
      />
    </Row>
    <Row value={`${share}%`} caption="of the AI citations went to them">
      <Cells
        total={100}
        lit={share}
        label={`${share}% of AI citations went to ${stageName.toLowerCase()} pages`}
      />
    </Row>
    <p className="flex items-center gap-x-2 border-t border-white/15 pt-4 text-sm text-white/80">
      <span aria-hidden="true" className="size-3 rounded-[3px] bg-amber-300" />
      {stageName} pages
    </p>
  </div>
)

export default HeadlineGrids
