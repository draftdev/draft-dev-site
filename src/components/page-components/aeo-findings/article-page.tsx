import BookCall from '@/components/page-components/service-landing/book-call'
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ChevronRightIcon,
  CircleStackIcon,
  LightBulbIcon,
} from '@heroicons/react/24/outline'
import dayjs from 'dayjs'
import Link from 'next/link'
import type { ReactNode } from 'react'
import HeadlineGrids from './charts/headline-grids'
import PageBars from './charts/page-bars'
import PlatformBars from './charts/platform-bars'
import QuestionCards from './charts/question-cards'
import ShareBars from './charts/share-bars'
import TotalVsMedian from './charts/total-vs-median'
import VersusBars from './charts/versus-bars'
import { summarize, type AeoArticle } from './data'
import FunnelFramework from './funnel-framework'
import { methodIntro, stages } from './stages'

const h2 = 'subheader-mobile-gradient sm:subheader-gradient'

// A numbered figure, built like the finding cards: a brand-gradient header
// with the takeaway title and its key number, the chart on white, and the
// source on a tinted strip. The header stacks its number under the title
// when the card is narrow (container query).
const Figure = ({
  label,
  title,
  note,
  stat,
  source,
  children,
}: {
  label: string
  title: string
  note: string
  stat?: { value: string; label: string }
  source: string
  children: ReactNode
}) => (
  <figure className="@container flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-[#5e5285]/10">
    <div className="bg-gradient-brand relative isolate overflow-hidden px-6 py-6 sm:px-8 sm:py-7">
      <div
        aria-hidden="true"
        className="absolute -top-16 -right-16 -z-10 h-48 w-48 rounded-full bg-amber-300/20 blur-2xl"
      />
      <div className="flex flex-col gap-5 @2xl:flex-row @2xl:items-center @2xl:justify-between @2xl:gap-10">
        <div className="min-w-0">
          <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-semibold text-white ring-1 ring-white/20">
            {label}
          </span>
          <h3 className="font-code mt-3 text-xl font-semibold text-balance text-white sm:text-2xl">
            {title}
          </h3>
          <p className="mt-2 text-base text-white/80">{note}</p>
        </div>
        {stat && (
          <p className="flex shrink-0 items-baseline gap-x-3 border-t border-white/20 pt-4 @2xl:block @2xl:border-t-0 @2xl:border-l @2xl:pt-0 @2xl:pl-8">
            <span className="font-code block text-4xl font-semibold whitespace-nowrap text-amber-300 sm:text-5xl">
              {stat.value}
            </span>
            <span className="block text-sm text-white/80 @2xl:mt-1 @2xl:max-w-[11rem]">
              {stat.label}
            </span>
          </p>
        )}
      </div>
    </div>
    <div className="flex-1 p-6 sm:p-8">{children}</div>
    <figcaption className="border-t border-[#5e5285]/10 bg-[#f8f6fb] px-6 py-3 text-xs text-gray-500 sm:px-8">
      {source}
    </figcaption>
  </figure>
)

const AeoArticlePage = ({ article }: { article: AeoArticle }) => {
  const rows = summarize(article.pages)
  const totals = {
    pages: article.pages.length,
    citations: article.pages.reduce((n, p) => n + p.citations, 0),
  }
  const { figures, versus } = article
  const headlineRow = rows.find((r) => r.stage === article.headlineStage)!
  const groupPages = rows.find((r) => r.stage === versus.groupStage)!.list

  return (
    <article>
      {/* 1. Hero: the question and the answer, results on the right */}
      <header className="bg-gradient-brand relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-32 -right-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-amber-300/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-32 -z-10 h-[24rem] w-[24rem] rounded-full bg-white/10 blur-3xl"
        />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pt-12 pb-14 sm:pt-16 sm:pb-20 lg:grid-cols-[1.25fr_1fr] lg:px-8">
          <div>
            <Link
              href="/aeo-findings"
              className="inline-flex items-center gap-x-2 rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/15"
            >
              <span className="text-amber-300">AEO Findings</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              Report 01
            </Link>
            <h1 className="font-code mt-6 text-4xl leading-tight font-semibold text-balance text-white sm:text-5xl">
              {article.h1}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-white/90 sm:text-xl">
              {article.subhead}
            </p>
            <p className="mt-5 text-sm text-white/70">
              By Draft.dev ·{' '}
              <time dateTime={article.datePublished}>
                {dayjs(article.datePublished).format('MMMM D, YYYY')}
              </time>
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#book-a-call"
                className="rounded-md bg-amber-400 px-6 py-3.5 text-base font-semibold text-gray-900 shadow-lg shadow-black/20 transition hover:bg-amber-300"
              >
                Book a Discovery Call
              </a>
              <a
                href="#the-data"
                className="inline-flex items-center gap-x-2 px-2 py-3 text-base font-semibold text-white hover:text-amber-300"
              >
                See the data
                <ArrowDownIcon aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
          <dl className="divide-y divide-white/15 rounded-3xl bg-white/10 px-6 shadow-2xl ring-1 ring-white/20 sm:px-8">
            {article.heroStats.map((s) => (
              <div
                key={s.value}
                className="flex flex-col-reverse justify-end gap-y-1 py-5"
              >
                <dt className="text-base text-white/85">{s.label}</dt>
                <dd className="font-code text-4xl font-semibold whitespace-nowrap text-amber-300 sm:text-5xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* The size of the analysis, with the report facts */}
      <section className="bg-[#2a2545] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-4 border-b border-white/15 pb-6 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="subheader-mobile-light sm:subheader-light shrink-0">
              What we analyzed
            </h2>
            <dl className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {article.details.map((d) => (
                <div key={d.label} className="flex gap-x-1.5">
                  <dt className="text-white/60">{d.label}:</dt>
                  <dd className="font-medium text-white">{d.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {article.sample.stats.map((st) => (
              <div
                key={st.label}
                className="border-l-2 border-amber-300/60 pl-4 sm:pl-5"
              >
                <dd className="font-code text-4xl font-semibold text-amber-300 sm:text-6xl">
                  {st.value}
                </dd>
                <dt className="mt-2 text-sm text-white/75 sm:text-base">
                  {st.label}
                </dt>
              </div>
            ))}
          </dl>
          <h3 className="mt-16 text-sm font-semibold text-white/60">
            {article.sample.zoomTitle}
          </h3>
          <ol className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-3 lg:gap-10">
            {article.sample.zoom.map((z, i) => (
              <li
                key={z.label}
                className="relative flex items-center gap-x-4 rounded-2xl bg-white/5 px-5 py-4 ring-1 ring-white/10"
              >
                <span className="font-code shrink-0 text-3xl font-semibold text-white">
                  {z.value}
                </span>
                <span className="text-sm text-white/80">{z.label}</span>
                {i < article.sample.zoom.length - 1 && (
                  // Centered in the 40px gap: half the gap plus half the badge
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 -right-[34px] z-10 hidden size-7 -translate-y-1/2 items-center justify-center rounded-full bg-[#2a2545] ring-1 ring-white/20 lg:flex"
                  >
                    <ChevronRightIcon className="size-4 text-amber-300" />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 2. Method, the same in every article */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <h2 className={h2}>How we analyze AEO performance</h2>
            <div className="mt-10 space-y-5 text-lg text-gray-600">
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
                      <strong className="font-semibold text-gray-900">
                        {s.label}
                      </strong>{' '}
                      {s.text}
                    </span>
                  </li>
                ))}
              </ul>
              <p>{methodIntro.close}</p>
            </div>
          </div>
          <FunnelFramework highlight="middle" highlightLabel="Most cited" />
        </div>
      </section>

      {/* 3-5. The headline finding, then the figures */}
      <section
        id="the-data"
        className="scroll-mt-24 bg-[#f4f1f8] py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="bg-gradient-brand relative isolate overflow-hidden rounded-3xl p-8 shadow-xl sm:p-12">
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 -z-10 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl"
            />
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
              <div>
                <span className="rounded-full bg-amber-400 px-3 py-1 text-sm font-semibold text-gray-900">
                  The headline finding
                </span>
                <h2 className="font-code mt-6 text-2xl leading-snug font-semibold text-balance text-white sm:text-3xl">
                  {article.headline}
                </h2>
                <p className="mt-6 flex items-start gap-x-2 border-t border-white/15 pt-5 text-sm text-white/75">
                  <CircleStackIcon
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0"
                  />
                  {article.dataLine}
                </p>
              </div>
              <HeadlineGrids
                stageName={stages[headlineRow.stage].name}
                pagesLit={headlineRow.pages}
                pagesTotal={totals.pages}
                share={headlineRow.citationShare}
              />
            </div>
          </div>

          <h2 className={`${h2} mt-16 sm:mt-20`}>The data</h2>
          <div className="mt-10 space-y-6">
            <Figure
              label="Figure 1"
              title={figures.share.title}
              note={figures.share.note}
              stat={figures.share.stat}
              source={article.source}
            >
              <ShareBars rows={rows} totals={totals} />
            </Figure>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Figure
                label="Figure 2"
                title={figures.versus.title}
                note={figures.versus.note}
                stat={figures.versus.stat}
                source={article.source}
              >
                <VersusBars
                  page={versus.page}
                  groupLabel={versus.groupLabel}
                  groupPages={groupPages}
                />
              </Figure>
              <Figure
                label="Figure 3"
                title={figures.median.title}
                note={figures.median.note}
                stat={figures.median.stat}
                source={article.source}
              >
                <TotalVsMedian rows={rows} caption={article.medianCaption} />
              </Figure>
            </div>

            <Figure
              label="Figure 4"
              title={figures.pages.title}
              note={figures.pages.note}
              stat={figures.pages.stat}
              source={article.source}
            >
              <PageBars rows={rows} />
            </Figure>

            <Figure
              label="Figure 5"
              title={figures.platforms.title}
              note={figures.platforms.note}
              stat={figures.platforms.stat}
              source={article.source}
            >
              <PlatformBars platforms={article.platforms} />
            </Figure>

            <Figure
              label="Figure 6"
              title={figures.questions.title}
              note={figures.questions.note}
              stat={figures.questions.stat}
              source={article.source}
            >
              <QuestionCards groups={article.questions} totalQuestions={71} />
            </Figure>

            {/* Accessible fallback for every chart above */}
            <Figure
              label="Table 1"
              title={figures.table.title}
              note={figures.table.note}
              source={article.tableFootnote}
            >
              <div className="-mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0">
                <table className="w-full min-w-[44rem] text-left text-sm sm:text-base">
                  <thead>
                    <tr className="text-primary bg-[#f4f1f8] text-sm">
                      <th
                        scope="col"
                        className="rounded-l-xl py-3 pr-4 pl-4 font-semibold"
                      >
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
                      <th
                        scope="col"
                        className="rounded-r-xl py-3 pr-4 pl-3 font-semibold"
                      >
                        Most-cited page
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => {
                      const s = stages[r.stage]
                      const on = r.stage === 'middle'
                      return (
                        <tr
                          key={r.stage}
                          className={`border-b border-gray-100 align-top text-gray-700 ${
                            on ? 'bg-[#f4f1f8]' : ''
                          }`}
                        >
                          <th
                            scope="row"
                            className="py-4 pr-4 pl-2 font-normal text-gray-900"
                          >
                            <span className="flex gap-x-2">
                              <span
                                aria-hidden="true"
                                className="mt-1.5 size-3 shrink-0 rounded-sm"
                                style={{ backgroundColor: s.color }}
                              />
                              <span>
                                <strong className="font-semibold">
                                  {s.short}:
                                </strong>{' '}
                                {s.content.toLowerCase()}
                              </span>
                            </span>
                          </th>
                          <td className="font-code px-3 py-4 text-right">
                            {r.pages}
                          </td>
                          <td className="font-code px-3 py-4 text-right">
                            {r.citations}
                          </td>
                          <td
                            className={`font-code px-3 py-4 text-right font-semibold ${
                              on ? 'text-primary' : 'text-gray-900'
                            }`}
                          >
                            {r.citationShare}%
                          </td>
                          <td className="font-code px-3 py-4 text-right">
                            {r.median}
                          </td>
                          <td className="py-4 pr-2 pl-3">
                            <Link
                              href={r.top.path}
                              className="text-secondary hover:text-primary underline decoration-[#916c7c]/40 underline-offset-4"
                            >
                              {r.top.title}
                            </Link>{' '}
                            <span className="font-code text-gray-500">
                              ({r.top.citations})
                            </span>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </Figure>
          </div>
        </div>
      </section>

      {/* 6. What we found */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className={h2}>What we found</h2>
          <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {article.findings.map((f, i) => (
              <li
                key={f.title}
                className="row-span-3 grid grid-rows-subgrid gap-y-0 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-[#5e5285]/10"
              >
                <div className="bg-gradient-brand relative isolate overflow-hidden px-7 pt-6 pb-7">
                  <div
                    aria-hidden="true"
                    className="absolute -top-16 -right-16 -z-10 h-40 w-40 rounded-full bg-amber-300/20 blur-2xl"
                  />
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-semibold text-white ring-1 ring-white/20">
                    Finding {i + 1}
                  </span>
                  <p className="font-code mt-4 text-5xl font-semibold text-amber-300">
                    {f.value}
                  </p>
                </div>
                <h3 className="font-code text-secondary px-7 pt-6 text-lg font-semibold">
                  {f.title}
                </h3>
                <p className="px-7 pt-2 pb-7 text-base text-gray-600">
                  {f.text}
                </p>
              </li>
            ))}
          </ol>

          {/* 7. What this means */}
          <aside className="mt-16 grid grid-cols-1 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-[#5e5285]/10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="bg-gradient-brand flex flex-col justify-center gap-y-4 p-8 sm:p-10">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-white/15">
                <LightBulbIcon
                  aria-hidden="true"
                  className="size-6 text-amber-300"
                />
              </span>
              <h2 className="font-code text-2xl font-semibold text-white sm:text-3xl">
                {article.implication.title}
              </h2>
            </div>
            <p className="flex items-center p-8 text-lg text-gray-700 sm:p-10 sm:text-xl">
              {article.implication.text}
            </p>
          </aside>
        </div>
      </section>

      {/* 8. CTA */}
      <section className="bg-gradient-brand relative isolate overflow-hidden py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 -z-10 h-80 w-80 rounded-full bg-amber-300/15 blur-3xl"
        />
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 className="subheader-mobile-light lg:subheader-light">
            {article.cta.title}
          </h2>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#book-a-call"
              className="rounded-md bg-amber-400 px-6 py-3.5 text-base font-semibold text-gray-900 shadow-lg shadow-black/20 transition hover:bg-amber-300 sm:text-lg"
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
