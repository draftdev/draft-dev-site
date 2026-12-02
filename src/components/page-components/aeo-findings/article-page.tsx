import BookCall from '@/components/page-components/service-landing/book-call'
import { ArrowRightIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import type { ReactNode } from 'react'
import ColumnBars from './charts/column-bars'
import ShareBars from './charts/share-bars'
import StripPlot from './charts/strip-plot'
import { summarize, type AeoArticle } from './data'
import FunnelFramework from './funnel-framework'
import { methodIntro, stages } from './stages'

const h2 = 'subheader-mobile-gradient sm:subheader-gradient'

const ChartCard = ({
  title,
  caption,
  children,
}: {
  title: string
  caption?: string
  children: ReactNode
}) => (
  <figure className="flex flex-col rounded-3xl bg-white p-5 shadow-sm ring-1 ring-[#5e5285]/10 sm:p-8">
    <h3 className="font-code text-secondary text-xl font-semibold">{title}</h3>
    <div className="mt-6 flex-1">{children}</div>
    {caption && (
      <figcaption className="mt-5 text-base text-gray-600">
        {caption}
      </figcaption>
    )}
  </figure>
)

const AeoArticlePage = ({ article }: { article: AeoArticle }) => {
  const rows = summarize(article.pages)
  const { versus } = article

  return (
    <article>
      {/* 1. Hero */}
      <header className="bg-gradient-brand relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-amber-300/20 blur-3xl"
        />
        <div className="mx-auto max-w-7xl px-6 pt-12 pb-14 sm:pt-16 sm:pb-20 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <Link
              href="/aeo-findings"
              className="inline-flex rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-amber-300 ring-1 ring-white/20 hover:bg-white/15"
            >
              AEO Findings
            </Link>
            <h1 className="font-code mt-6 text-3xl leading-tight font-semibold text-balance text-white sm:text-5xl">
              {article.h1}
            </h1>
            <p className="mx-auto mt-5 max-w-3xl text-lg text-white/90 sm:text-xl">
              {article.subhead}
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {article.heroStats.map((s) => (
              <div
                key={s.value}
                className="row-span-2 grid grid-rows-subgrid gap-y-0 rounded-3xl bg-white/10 p-7 ring-1 ring-white/20"
              >
                <p className="font-code text-4xl font-semibold whitespace-nowrap text-amber-300 xl:text-5xl">
                  {s.value}
                </p>
                <p className="mt-3 text-base text-white/90">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* 2. Method, the same in every article */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className={h2}>How we analyze AEO performance</h2>
            <div className="mt-6 space-y-5 text-lg text-gray-700">
              <p>{methodIntro.lead}</p>
              <ul className="space-y-3">
                {methodIntro.stages.map((s) => (
                  <li key={s.label} className="flex gap-x-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-3 shrink-0 rounded-full"
                      style={{ backgroundColor: stages[s.key].color }}
                    />
                    <span>
                      <strong className="text-gray-900">{s.label}</strong>{' '}
                      {s.text}
                    </span>
                  </li>
                ))}
              </ul>
              <p>{methodIntro.close}</p>
            </div>
          </div>
          <FunnelFramework highlight="middle" />
        </div>
      </section>

      {/* 3-5. Headline finding and charts */}
      <section className="bg-[#f4f1f8] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <p className="text-sm text-gray-600">{article.dataLine}</p>
          <p className="font-code bg-gradient-brand text-gradient mt-4 text-2xl leading-snug font-semibold text-balance sm:text-4xl">
            {article.headline}
          </p>

          <div className="mt-14">
            <h2 className={h2}>The data</h2>
          </div>
          <div className="mt-8 space-y-6">
            <ChartCard
              title="Share of citations vs share of pages"
              caption="Middle-of-funnel pages are a quarter of the pages cited, but earn most of the citations."
            >
              <ShareBars rows={rows} />
            </ChartCard>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <ChartCard title={versus.title}>
                <ColumnBars
                  ariaLabel={`${versus.page.label}: ${versus.page.value} citations. ${versus.group.label}: ${versus.group.value} citations.`}
                  columns={[
                    { key: 'page', ...versus.page },
                    { key: 'group', ...versus.group },
                  ]}
                />
              </ChartCard>
              <ChartCard
                title="Typical page per stage"
                caption={article.medianCaption}
              >
                <ColumnBars
                  ariaLabel={`Median citations per cited page: ${rows
                    .map((r) => `${stages[r.stage].name} ${r.median}`)
                    .join(', ')}`}
                  columns={rows.map((r) => ({
                    key: r.stage,
                    label: stages[r.stage].short,
                    sub: 'median',
                    stage: r.stage,
                    value: r.median,
                  }))}
                />
              </ChartCard>
            </div>

            <ChartCard
              title="Every cited page"
              caption="One dot per page. Hover or tap a dot to see the page and its count."
            >
              <StripPlot pages={article.pages} />
            </ChartCard>

            {/* Accessible fallback for every chart above */}
            <figure className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-[#5e5285]/10 sm:p-8">
              <h3 className="font-code text-secondary text-xl font-semibold">
                Summary table
              </h3>
              <div className="-mx-5 mt-6 overflow-x-auto px-5 sm:mx-0 sm:px-0">
                <table className="w-full min-w-[44rem] text-left text-sm sm:text-base">
                  <thead>
                    <tr className="border-b border-gray-300 text-gray-900">
                      <th scope="col" className="py-3 pr-4 font-semibold">
                        Funnel stage
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3 text-right font-semibold"
                      >
                        Pages cited
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3 text-right font-semibold"
                      >
                        AI citations
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3 text-right font-semibold"
                      >
                        Share of citations
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3 text-right font-semibold"
                      >
                        Typical page (median)
                      </th>
                      <th scope="col" className="py-3 pl-3 font-semibold">
                        Most-cited page
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => {
                      const s = stages[r.stage]
                      return (
                        <tr
                          key={r.stage}
                          className={`border-b border-gray-200 align-top text-gray-700 ${
                            r.stage === 'middle' ? 'bg-[#f4f1f8]' : ''
                          }`}
                        >
                          <th
                            scope="row"
                            className="py-3 pr-4 font-normal text-gray-900"
                          >
                            <span className="flex gap-x-2">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 size-3 shrink-0 rounded-sm"
                                style={{ backgroundColor: s.color }}
                              />
                              <span>
                                <strong>{s.short}:</strong>{' '}
                                {s.content.toLowerCase()}
                              </span>
                            </span>
                          </th>
                          <td className="font-code px-3 py-3 text-right">
                            {r.pages}
                          </td>
                          <td className="font-code px-3 py-3 text-right">
                            {r.citations}
                          </td>
                          <td className="font-code px-3 py-3 text-right font-semibold text-gray-900">
                            {r.citationShare}%
                          </td>
                          <td className="font-code px-3 py-3 text-right">
                            {r.median}
                          </td>
                          <td className="py-3 pl-3">
                            <Link
                              href={r.top.path}
                              className="text-secondary underline underline-offset-4"
                            >
                              {r.top.title}
                            </Link>{' '}
                            ({r.top.citations})
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
              <figcaption className="mt-5 text-sm text-gray-600">
                {article.tableFootnote}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 6. What we found */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <h2 className={h2}>What we found</h2>
          <ol className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {article.findings.map((f, i) => (
              <li
                key={f.title}
                className="row-span-3 grid grid-rows-subgrid gap-y-0 rounded-3xl bg-white p-7 shadow-sm ring-1 ring-[#5e5285]/10"
              >
                <p className="flex items-baseline justify-between gap-x-4">
                  <span className="font-code bg-gradient-brand text-gradient text-5xl font-semibold">
                    {f.value}
                  </span>
                  <span className="font-code text-2xl font-semibold text-gray-300">
                    {i + 1}
                  </span>
                </p>
                <h3 className="font-code text-secondary mt-4 text-lg font-semibold">
                  {f.title}
                </h3>
                <p className="mt-2 text-base text-gray-700">{f.text}</p>
              </li>
            ))}
          </ol>

          {/* 7. What this means */}
          <aside className="bg-gradient-brand mt-12 rounded-3xl p-7 text-white shadow-xl sm:p-10">
            <h2 className="font-code text-2xl font-semibold sm:text-3xl">
              {article.implication.title}
            </h2>
            <p className="mt-4 max-w-3xl text-lg text-white/90">
              {article.implication.text}
            </p>
          </aside>

          {/* 8. Limits */}
          <div className="mt-12">
            <h2 className="font-code text-secondary text-xl font-semibold">
              Limits of the data
            </h2>
            <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-base text-gray-600">
              {article.limits.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9. CTA */}
      <section className="bg-gradient-brand py-12 sm:py-14">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 className="subheader-mobile-light lg:subheader-light">
            {article.cta.title}
          </h2>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#book-a-call"
              className="inline-block rounded-md bg-amber-400 px-6 py-3.5 text-base font-semibold text-gray-900 shadow-sm transition hover:bg-amber-300 sm:text-lg"
            >
              Book a Discovery Call
            </a>
            <Link
              href={article.cta.secondary.href}
              className="inline-flex items-center gap-x-2 px-4 py-3 text-base font-semibold text-white hover:text-amber-300"
            >
              {article.cta.secondary.label}
              <ArrowRightIcon aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>
      <BookCall />
    </article>
  )
}

export default AeoArticlePage
