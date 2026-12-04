import BookCall from '@/components/page-components/service-landing/book-call'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import { CheckCircleIcon } from '@heroicons/react/24/solid'
import dayjs from 'dayjs'
import Link from 'next/link'
import type { ReactNode } from 'react'
import {
  AssistantShare,
  ChartCard,
  ChartMotion,
  FrameworkCards,
  OneVsAll,
  QuestionColumns,
  ShareStack,
} from './charts/study-charts'
import type { AeoArticle } from './data'

// AEO Findings article. Built for scanning: the hero says what we did and
// what we found, then each finding is one full-width row with the
// explanation on the left and its chart on the right. Rows alternate white
// and lavender so each finding reads as its own block. Every section uses
// the site's max-w-7xl container and starts on the same left edge.

const WRAP = 'mx-auto max-w-7xl px-6 lg:px-8'

const facts = [
  { value: '6,559', label: 'AI answers' },
  { value: '71', label: 'Buyer questions' },
  { value: '4', label: 'AI assistants' },
  { value: '3', label: 'Months' },
]

const keyFindings = [
  {
    id: 'finding-1',
    value: '61%',
    text: 'of AI citations went to comparison pages',
  },
  {
    id: 'finding-2',
    value: '55%',
    text: 'of all citations went to one comparison page',
  },
  {
    id: 'finding-3',
    value: '81%',
    text: 'of ChatGPT’s citations went to comparison pages',
  },
  {
    id: 'finding-4',
    value: '35 of 71',
    text: 'buyer questions led AI to a comparison page',
  },
]

// Example comparison pages a devtool or AI platform could publish,
// one per format, shown in the hero
const examples = [
  {
    type: 'Listicle',
    url: 'yourcompany.com/blog/best-agentic-ai-platforms',
    title: 'Best Agentic AI Platforms in 2026',
    line: '8 platforms compared on features and pricing',
  },
  {
    type: 'X vs Y',
    url: 'yourcompany.com/blog/open-source-vs-managed',
    title: 'Open Source vs Managed AI Platforms',
    line: 'Cost, control and setup time side by side',
  },
  {
    type: 'Roundup',
    url: 'yourcompany.com/blog/best-developer-tools',
    title: 'Best Developer Tools for AI Teams',
    line: 'What teams use from prototype to production',
  },
]

// Example shortlisting questions a devtool or AI platform's buyers ask,
// each with the comparison page format that answers it
const buyerQuestions = [
  {
    q: 'What are the best agentic AI platforms?',
    format: 'Listicle',
  },
  {
    q: 'Should we use an open source or a managed AI platform?',
    format: 'X vs Y',
  },
  {
    q: 'What are the best developer tools for AI teams?',
    format: 'Roundup',
  },
]

// Splits a trailing "(3-Month Study)" off the title so it never breaks
// across lines at the hyphen
const h1Parts = (h1: string) => {
  const m = h1.match(/^(.*) (\([^)]*\))$/)
  return m ? { main: m[1], tail: m[2] } : { main: h1, tail: '' }
}

const Note = ({ children }: { children: ReactNode }) => (
  <p className="border-l-2 border-[#544b84] pl-4 text-base leading-7 text-gray-600">
    {children}
  </p>
)

// One finding: label, heading and text on the left, chart on the right
const Finding = ({
  id,
  n,
  title,
  chart,
  tinted,
  insight,
  children,
}: {
  id: string
  n: number
  title: string
  chart: ReactNode
  tinted?: boolean
  insight: string
  children: ReactNode
}) => (
  <section
    id={id}
    className={`scroll-mt-24 py-14 sm:py-16 ${tinted ? 'bg-[#f8f6fb]' : ''}`}
  >
    <div
      className={`${WRAP} grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16`}
    >
      <div>
        <p className="text-secondary text-sm font-semibold">Finding {n}</p>
        <h2 className="font-code mt-2 text-2xl leading-snug font-semibold text-balance text-gray-900 sm:text-3xl">
          {title}
        </h2>
        <div className="mt-6 space-y-5 text-lg leading-8 text-gray-700">
          {children}
        </div>
        <p className="mt-8 rounded-xl bg-[#544b84] px-5 py-4 text-base leading-7 text-white">
          <span className="font-semibold text-amber-300">What it means: </span>
          {insight}
        </p>
      </div>
      <div className="lg:sticky lg:top-28">{chart}</div>
    </div>
  </section>
)

const AeoArticlePage = ({ article }: { article: AeoArticle }) => (
  <article>
    <ChartMotion />
    {/* Hero: what we did, then the size of the study in one row */}
    <header className="bg-gradient-brand relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-amber-300/20 blur-3xl"
      />
      <div className={`${WRAP} pt-12 pb-12 sm:pt-16 sm:pb-16`}>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Link
              href="/aeo-findings"
              className="text-sm font-semibold text-amber-300 hover:text-amber-200"
            >
              AEO Findings
            </Link>
            <h1 className="font-code mt-4 text-4xl leading-tight font-semibold text-balance text-white sm:text-5xl">
              {h1Parts(article.h1).main}{' '}
              <span className="whitespace-nowrap">
                {h1Parts(article.h1).tail}
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/90">
              Between 31 August and 29 November 2026, we asked ChatGPT,
              Perplexity, Google AI Overviews and Claude the same 71 buyer
              questions about developer marketing, then sorted every page they
              cited by funnel stage.
            </p>
            <p className="mt-6 text-sm text-white/70">
              By Draft.dev ·{' '}
              <time dateTime={article.datePublished}>
                {dayjs(article.datePublished).format('MMMM D, YYYY')}
              </time>
            </p>
          </div>
          <figure>
            <div className="space-y-4">
              {examples.map((e) => (
                <div
                  key={e.url}
                  className="overflow-hidden rounded-xl bg-white shadow-2xl ring-1 shadow-black/25 ring-white/20"
                >
                  <div className="flex items-center gap-x-3 border-b border-gray-100 bg-gray-50 px-4 py-2.5">
                    <span aria-hidden="true" className="flex gap-x-1.5">
                      <span className="size-2.5 rounded-full bg-gray-300" />
                      <span className="size-2.5 rounded-full bg-gray-300" />
                      <span className="size-2.5 rounded-full bg-gray-300" />
                    </span>
                    <span className="min-w-0 flex-1 truncate rounded-md bg-white px-3 py-1 text-xs text-gray-500 ring-1 ring-gray-200">
                      {e.url}
                    </span>
                    <span className="shrink-0 rounded-full bg-amber-300 px-2.5 py-0.5 text-xs font-semibold text-gray-900">
                      {e.type}
                    </span>
                  </div>
                  <div className="px-5 py-4">
                    <p className="font-code text-lg leading-snug font-semibold text-gray-900 sm:text-xl">
                      {e.title}
                    </p>
                    <p className="mt-1 text-sm text-gray-500">{e.line}</p>
                  </div>
                </div>
              ))}
            </div>
            <figcaption className="mt-4 text-sm text-white/75">
              The kind of comparison pages AI cites, written for a devtool or AI
              platform.
            </figcaption>
          </figure>
        </div>
        <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-white/15 pt-8 sm:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm text-white/80 sm:text-base">
                {f.label}
              </dt>
              <dd className="font-code text-3xl font-semibold text-amber-300 sm:text-4xl">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </header>

    {/* The four findings at a glance */}
    <section aria-labelledby="summary" className="border-b border-gray-100">
      <div className={`${WRAP} py-10 sm:py-12`}>
        <h2 id="summary" className="text-sm font-semibold text-gray-500">
          What we found
        </h2>
        <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {keyFindings.map((k, i) => (
            <li key={k.id}>
              <a
                href={`#${k.id}`}
                className="flex h-full flex-col rounded-2xl bg-[#f8f6fb] p-5 ring-1 ring-[#5e5285]/10 transition hover:ring-[#544b84]/40"
              >
                <span className="text-secondary text-xs font-semibold">
                  Finding {i + 1}
                </span>
                <span className="font-code text-primary mt-2 text-3xl font-semibold">
                  {k.value}
                </span>
                <span className="mt-1 text-base text-gray-600">{k.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <Finding
      id="finding-1"
      n={1}
      insight="Comparison pages give you the most AI visibility per page. If you write one type of page next, make it this one."
      title="Comparison pages earn 61% of AI citations"
      chart={
        <ChartCard title="Share of citations vs share of pages">
          <ShareStack />
        </ChartCard>
      }
    >
      <p>
        Comparison pages, meaning listicles, roundups and &ldquo;X vs Y&rdquo;
        pages, were only 26% of the pages AI cited. They earned 61% of the
        citations.
      </p>
      <p>
        Thought leadership was the opposite: 59% of the pages, but only 30% of
        the citations. All three types competed for the same 71 questions in the
        same assistants, so the type of page made the difference.
      </p>
    </Finding>

    <Finding
      id="finding-2"
      n={2}
      insight="Aim to own the single best comparison page in your category, not to publish many average ones."
      tinted
      title="One comparison page earns 55% of all citations"
      chart={
        <ChartCard title="AI citations: one page vs 16 pages">
          <OneVsAll />
        </ChartCard>
      }
    >
      <p>
        A single comparison listicle was cited in 267 AI answers. That&rsquo;s
        more than all 16 thought leadership pages combined, which were cited 147
        times.
      </p>
      <p>
        The other six comparison pages averaged about 5 citations each. To win,
        a comparison page has to be the best answer to the question, not just
        one of the answers.
      </p>
    </Finding>

    <Finding
      id="finding-3"
      n={3}
      insight="If your buyers use ChatGPT, comparison pages matter even more."
      title="ChatGPT sends 81% of its citations to comparison pages"
      chart={
        <ChartCard title="Share of each assistant’s citations to comparison pages">
          <AssistantShare />
        </ChartCard>
      }
    >
      <p>
        Every assistant that cited sources sent at least half its citations to
        comparison pages. ChatGPT went furthest, at 81%, and it was also the
        most selective: it cited only 8 pages, against 19 for Perplexity and 17
        for Google AI Overviews.
      </p>
      <Note>
        Claude cited no web sources in 1,700 answers. That likely reflects how
        the answers were collected, not how Claude ranks pages.
      </Note>
    </Finding>

    <Finding
      id="finding-4"
      n={4}
      insight="Comparison pages reach buyers at the moment they are choosing a tool."
      tinted
      title="Comparison pages get cited for half of all buyer questions"
      chart={
        <ChartCard title="Buyer questions that led AI to each type of page">
          <QuestionColumns />
        </ChartCard>
      }
    >
      <p>
        Comparison pages were cited for 35 of the 71 questions, mostly the
        shortlisting kind a buyer asks when choosing between options.
      </p>
      <p>
        Tutorials were cited for only 5 questions, but they did well when they
        were. The typical tutorial earned 6 citations, against 4 for a
        comparison page and 2.5 for a thought leadership page.
      </p>
      <div className="rounded-xl bg-white p-5 ring-1 ring-[#5e5285]/10">
        <p className="text-sm font-semibold text-gray-900">
          Shortlisting questions a devtool or AI platform&rsquo;s buyers ask
        </p>
        <p className="mt-0.5 text-sm text-gray-500">
          With the type of comparison page that answers each
        </p>
        <ul className="mt-3 divide-y divide-gray-100">
          {buyerQuestions.map((t) => (
            <li
              key={t.q}
              className="flex items-baseline justify-between gap-x-4 py-2.5 text-base leading-6"
            >
              <span className="text-gray-700">&ldquo;{t.q}&rdquo;</span>
              <span className="shrink-0 rounded-full bg-[#f4f1f8] px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap text-[#544b84]">
                {t.format}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Finding>

    {/* How to check your own pages */}
    <section id="how-to-check" className="scroll-mt-24 py-14 sm:py-16">
      <div className={WRAP}>
        <p className="text-secondary text-sm font-semibold">How to</p>
        <h2 className="font-code mt-2 text-2xl font-semibold text-gray-900 sm:text-3xl">
          Check which of your pages AI cites
        </h2>
        <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: 'List buyer questions',
              text: 'Write down 20 to 50 questions buyers ask while choosing a tool like yours. Include “best X for Y” and “X vs Y”, not just “what is X”.',
            },
            {
              title: 'Track the citations',
              text: 'Run them in ChatGPT, Perplexity, Google AI Overviews and Claude, or track them with a tool such as Scrunch or Ahrefs Brand Radar.',
            },
            {
              title: 'Group pages by stage',
              text: 'Sort every cited page into top, middle or bottom of funnel. If most are thought leadership, you likely have a gap in the middle.',
            },
          ].map((s, i) => (
            <li
              key={s.title}
              className="rounded-2xl bg-[#f8f6fb] p-6 ring-1 ring-[#5e5285]/10 sm:p-7"
            >
              <span className="font-code text-primary text-sm font-semibold">
                Step {i + 1}
              </span>
              <h3 className="font-code mt-2 text-lg font-semibold text-gray-900">
                {s.title}
              </h3>
              <p className="mt-2 text-base leading-7 text-gray-600">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-base text-gray-600">
          One study isn&rsquo;t a forecast: your category, competitors and
          existing pages all change the split. Use these numbers to prioritize.
          New to AI search?{' '}
          <Link
            href="/aeo-geo-for-devtools"
            className="text-secondary hover:text-primary font-medium underline decoration-[#916c7c]/40 underline-offset-4"
          >
            Read our AEO and GEO guide for developer tools
          </Link>
          .
        </p>
      </div>
    </section>

    {/* Methodology */}
    <section
      id="methodology"
      className="scroll-mt-24 bg-[#f8f6fb] py-14 sm:py-16"
    >
      <div
        className={`${WRAP} grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16`}
      >
        <div>
          <p className="text-secondary text-sm font-semibold">Methodology</p>
          <h2 className="font-code mt-2 text-2xl font-semibold text-gray-900 sm:text-3xl">
            How we ran the study
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-8 text-gray-700">
            <p>
              We tracked 71 non-branded buyer questions about developer
              marketing from 31 August to 29 November 2026. Each ran in ChatGPT,
              Perplexity, Google AI Overviews and Claude, giving 6,559 answers.
            </p>
            <p>
              A citation is one answer linking to a page as a source. In total,
              27 pages were cited at least once, for 485 citations. We sorted
              each into one of three funnel stages and left out service pages,
              homepages and pages that fit no single stage.
            </p>
            <p>
              The data comes from Scrunch, which logs every source an assistant
              cites. Of the 6,559 answers, 1,294 (20%) cited at least one of the
              27 pages.
            </p>
          </div>
        </div>
        <ChartCard
          title="The three funnel stages"
          footer="Framework: Draft.dev content funnel"
        >
          <FrameworkCards />
        </ChartCard>
      </div>
    </section>

    {/* Takeaways and call to action */}
    <section className="bg-gradient-brand relative isolate overflow-hidden py-14 sm:py-16">
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 -z-10 h-80 w-80 rounded-full bg-amber-300/15 blur-3xl"
      />
      <div className={WRAP}>
        <h2 className="font-code text-2xl font-semibold text-white sm:text-3xl">
          The takeaways
        </h2>
        <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
          {[
            'Comparison pages earn the most AI citations, more than twice their share of pages.',
            'One strong comparison page can out-earn a whole library of thought leadership.',
            'Every assistant that cited pages sent at least half its citations to comparison pages.',
            'Measure your own split before you plan new content.',
          ].map((t) => (
            <li
              key={t}
              className="flex gap-x-3 text-lg leading-8 text-white/90"
            >
              <CheckCircleIcon
                aria-hidden="true"
                className="mt-1.5 size-5 shrink-0 text-amber-300"
              />
              {t}
            </li>
          ))}
        </ul>
        <div className="relative isolate mt-12 flex flex-col gap-6 overflow-hidden rounded-3xl bg-white p-6 shadow-2xl ring-1 shadow-black/20 ring-white/30 sm:flex-row sm:items-center sm:justify-between sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="absolute -right-16 -bottom-20 -z-10 h-56 w-56 rounded-full bg-amber-200/40 blur-3xl"
          />
          <div className="flex items-start gap-x-5">
            <span className="bg-gradient-brand flex size-12 shrink-0 items-center justify-center rounded-2xl shadow-md">
              <MagnifyingGlassIcon
                aria-hidden="true"
                className="size-6 text-amber-300"
              />
            </span>
            <div>
              <p className="font-code text-xl font-semibold text-gray-900 sm:text-2xl">
                Want to know which of your pages AI cites?
              </p>
              <p className="mt-2 text-base text-gray-600">
                We&rsquo;ll map your buyer questions, track the citations and
                show where comparison pages would win.
              </p>
            </div>
          </div>
          <a
            href="#book-a-call"
            className="shrink-0 self-start rounded-md bg-amber-400 px-6 py-3.5 text-base font-semibold text-gray-900 shadow-lg shadow-amber-900/20 transition hover:bg-amber-300 sm:self-auto"
          >
            Book a Discovery Call
          </a>
        </div>
      </div>
    </section>
    <BookCall />
  </article>
)

export default AeoArticlePage
