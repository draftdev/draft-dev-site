import BookCall from '@/components/page-components/service-landing/book-call'
import { CheckCircleIcon } from '@heroicons/react/24/solid'
import dayjs from 'dayjs'
import Link from 'next/link'
import type { ReactNode } from 'react'
import {
  AssistantShare,
  ChartCard,
  FrameworkCards,
  OneVsAll,
  QuestionColumns,
  ShareStack,
} from './charts/study-charts'
import type { AeoArticle } from './data'

// A research article in the format of data-study blogs: a narrow reading
// column, one H2 per finding with its chart, sidenotes for the working,
// then methodology, final thoughts and takeaways. A sticky contents list
// sits beside the column on large screens.

const toc = [
  { id: 'citations-by-stage', label: 'Comparison pages earn 61%' },
  { id: 'one-page', label: 'One page earned 55%' },
  { id: 'by-assistant', label: 'ChatGPT sends 81%' },
  { id: 'by-question', label: 'Half of all buyer questions' },
  { id: 'how-to-check', label: 'Find which pages AI cites' },
  { id: 'methodology', label: 'Methodology' },
  { id: 'final-thoughts', label: 'Final thoughts' },
]

const facts = [
  { value: '6,559', label: 'AI answers' },
  { value: '71', label: 'Buyer questions' },
  { value: '4', label: 'AI assistants' },
  { value: '3', label: 'Months of tracking' },
]

const H2 = ({ id, children }: { id: string; children: ReactNode }) => (
  <h2
    id={id}
    className="font-code mt-16 scroll-mt-28 text-2xl leading-snug font-semibold text-balance text-gray-900 sm:text-3xl"
  >
    {children}
  </h2>
)

const H3 = ({ children }: { children: ReactNode }) => (
  <h3 className="font-code mt-10 text-xl font-semibold text-gray-900">
    {children}
  </h3>
)

const P = ({ children }: { children: ReactNode }) => (
  <p className="mt-5 text-lg leading-8 text-gray-700">{children}</p>
)

const Bullets = ({ items }: { items: ReactNode[] }) => (
  <ul className="mt-5 space-y-3 text-lg leading-8 text-gray-700">
    {items.map((item, i) => (
      <li key={i} className="flex gap-x-3">
        <span
          aria-hidden="true"
          className="mt-3 size-2 shrink-0 rounded-full bg-[#544b84]"
        />
        <span>{item}</span>
      </li>
    ))}
  </ul>
)

const Sidenote = ({
  title,
  children,
}: {
  title?: string
  children: ReactNode
}) => (
  <aside className="mt-8 rounded-2xl border-l-4 border-[#544b84] bg-[#f4f1f8] px-6 py-5 sm:px-7">
    <p className="font-code text-base font-semibold text-gray-900">
      <span className="text-primary">Sidenote</span>
      {title && <span className="text-gray-900">: {title}</span>}
    </p>
    <div className="mt-2 space-y-3 text-base leading-7 text-gray-700">
      {children}
    </div>
  </aside>
)

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link
    href={href}
    className="text-secondary hover:text-primary font-medium underline decoration-[#916c7c]/40 underline-offset-4"
  >
    {children}
  </Link>
)

const B = ({ children }: { children: ReactNode }) => (
  <strong className="font-semibold text-gray-900">{children}</strong>
)

const AeoArticlePage = ({ article }: { article: AeoArticle }) => (
  <article>
    {/* Header: label, title, byline, then the size of the study */}
    <header className="bg-gradient-brand relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-amber-300/20 blur-3xl"
      />
      <div className="mx-auto max-w-4xl px-6 pt-12 pb-10 sm:pt-16 lg:px-8">
        <Link
          href="/aeo-findings"
          className="inline-flex rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-amber-300 ring-1 ring-white/20 transition hover:bg-white/15"
        >
          AEO Findings
        </Link>
        <h1 className="font-code mt-6 text-4xl leading-tight font-semibold text-balance text-white sm:text-5xl">
          {article.h1}
        </h1>
        <p className="mt-6 flex flex-wrap gap-x-3 gap-y-1 text-sm text-white/75">
          <span>
            By <span className="font-semibold text-white">Draft.dev</span>
          </span>
          <span aria-hidden="true">·</span>
          <time dateTime={article.datePublished}>
            {dayjs(article.datePublished).format('MMMM D, YYYY')}
          </time>
          <span aria-hidden="true">·</span>
          <span>6 min read</span>
        </p>
      </div>
      <div className="border-t border-white/15 bg-black/10">
        <dl className="mx-auto grid max-w-4xl grid-cols-2 gap-y-5 px-6 py-6 sm:grid-cols-4 lg:px-8">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse">
              <dt className="text-sm text-white/75">{f.label}</dt>
              <dd className="font-code text-3xl font-semibold text-amber-300">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </header>

    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-12 px-6 py-12 sm:py-16 lg:grid-cols-[13rem_minmax(0,48rem)] lg:justify-center lg:px-8 xl:grid-cols-[13rem_minmax(0,48rem)_13rem]">
      {/* Contents */}
      <nav aria-label="Contents" className="hidden lg:block">
        <div className="sticky top-28">
          <p className="text-xs font-semibold tracking-wide text-gray-500 uppercase">
            Contents
          </p>
          <ol className="mt-4 space-y-1 border-l border-gray-200">
            {toc.map((t) => (
              <li key={t.id}>
                <a
                  href={`#${t.id}`}
                  className="hover:text-primary -ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-gray-600 hover:border-[#544b84]"
                >
                  {t.label}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>

      <div className="min-w-0">
        {/* Intro */}
        <p className="text-xl leading-9 text-gray-800">
          Between 31 August and 29 November 2026, we asked ChatGPT, Perplexity,
          Google AI Overviews and Claude the same 71 buyer questions about
          developer marketing. That gave us 6,559 AI answers. We logged every
          page they cited and sorted each one by funnel stage.
        </p>

        <ChartCard
          title="Comparison pages earn 61% of AI citations from 26% of the pages"
          subtitle="Share of AI citations and share of cited pages, by type of page."
        >
          <ShareStack />
        </ChartCard>

        <P>
          Above, you can see how lopsided it is: comparison pages made up 26% of
          the cited pages, but earned 61% of the citations. The type of page
          matters more than the number of pages.
        </P>
        <P>
          If you&rsquo;re new to how AI search picks its sources, our{' '}
          <A href="/aeo-geo-for-devtools">
            AEO and GEO guide for developer tools
          </A>{' '}
          covers the basics.
        </P>

        <H2 id="citations-by-stage">
          Comparison pages earn 61% of AI citations, thought leadership earns
          30%
        </H2>
        <P>
          Comparison pages, meaning listicles, roundups and &ldquo;X vs Y&rdquo;
          pages, earn more than twice their share of citations.
        </P>
        <Bullets
          items={[
            <>
              <B>Comparison pages</B> were 26% of the cited pages and earned 61%
              of the citations.
            </>,
            <>
              <B>Thought leadership</B> pages were 59% of the cited pages and
              earned 30%.
            </>,
            <>
              <B>Tutorials</B> were 15% of the cited pages and earned 9%.
            </>,
          ]}
        />
        <P>
          Between 26% and 61%, there&rsquo;s a 35-point gap. All three groups
          answered the same questions, in the same assistants, over the same 3
          months. What separates them is the type of page.
        </P>
        <Sidenote title="How we worked out “citation yield”">
          <p>
            Citation yield is a stage&rsquo;s share of citations divided by its
            share of pages.
          </p>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {[
              ['Comparison pages', '61% ÷ 26%', '2.4x'],
              ['Thought leadership', '30% ÷ 59%', '0.5x'],
              ['Tutorials', '9% ÷ 15%', '0.6x'],
            ].map(([name, sum, x]) => (
              <li
                key={name}
                className="rounded-xl bg-white px-4 py-3 ring-1 ring-[#5e5285]/10"
              >
                <span className="block text-sm text-gray-500">{name}</span>
                <span className="font-code text-sm text-gray-500">
                  {sum} ={' '}
                </span>
                <span
                  className={`font-code text-xl font-semibold ${
                    x === '2.4x' ? 'text-primary' : 'text-gray-900'
                  }`}
                >
                  {x}
                </span>
              </li>
            ))}
          </ul>
          <p>
            Above 1x, a stage earns more than its share of citations. Only
            comparison pages do.
          </p>
        </Sidenote>

        <H2 id="one-page">One comparison page earned 55% of all citations</H2>
        <P>
          A single comparison listicle was cited in 267 AI answers. That&rsquo;s
          55% of the 485 citations in the study.
        </P>

        <ChartCard
          title="One comparison page earned more citations than 16 thought leadership pages combined"
          subtitle="AI citations, all four assistants."
        >
          <OneVsAll />
        </ChartCard>

        <P>
          All 16 thought leadership pages combined were cited 147 times. Without
          that one page, the other six comparison pages averaged about 5
          citations each.
        </P>
        <P>
          So the winning page takes most of the citations. A comparison page has
          to be the best answer to the question, not just one of the answers.
        </P>

        <H2 id="by-assistant">
          ChatGPT sends 81% of its citations to comparison pages
        </H2>
        <P>We also looked at how each assistant split its citations.</P>

        <ChartCard
          title="Every assistant that cited pages sent at least half to comparison pages"
          subtitle="Share of each assistant’s citations that went to comparison pages."
        >
          <AssistantShare />
        </ChartCard>

        <Bullets
          items={[
            <>
              <B>ChatGPT</B> sent 74 of its 91 citations (81%) to comparison
              pages.
            </>,
            <>
              <B>Google AI Overviews</B> sent 57% of its 169 citations.
            </>,
            <>
              <B>Perplexity</B> sent 56% of its 225 citations.
            </>,
            <>
              <B>Claude</B> cited no web sources in 1,700 answers.
            </>,
          ]}
        />
        <P>
          No assistant that cited pages sent less than half its citations to
          comparison pages.
        </P>
        <P>
          ChatGPT is the most selective. It cited only 8 pages in total, against
          19 for Perplexity and 17 for Google AI Overviews.
        </P>
        <Sidenote title="Why Claude shows zero">
          <p>
            Claude&rsquo;s answers in this study didn&rsquo;t cite any web
            sources. That likely reflects how the answers were collected rather
            than how Claude ranks pages, so don&rsquo;t read it as Claude
            ignoring your content.
          </p>
        </Sidenote>

        <H2 id="by-question">
          Comparison pages get cited for half of all buyer questions
        </H2>
        <P>
          Next, we counted how many of the 71 questions led AI to cite each type
          of page.
        </P>

        <ChartCard
          title="Comparison pages were cited for 35 of the 71 buyer questions"
          subtitle="Buyer questions, out of 71, that led AI to cite each type of page at least once."
        >
          <QuestionColumns />
        </ChartCard>

        <Bullets
          items={[
            <>
              <B>Comparison pages</B> were cited for 35 of the 71 questions.
            </>,
            <>
              <B>Thought leadership</B> was cited for 21.
            </>,
            <>
              <B>Tutorials</B> were cited for 5.
            </>,
          ]}
        />
        <P>
          The questions that pulled comparison pages were shortlisting
          questions, the kind a buyer asks when choosing between options.
        </P>
        <P>
          Tutorials were cited less often, but they earned more per page when
          they were: the typical tutorial earned 6 citations, against 4 for a
          comparison page and 2.5 for a thought leadership page.
        </P>

        <H2 id="how-to-check">How to find which of your pages AI cites</H2>
        <P>You can check your own split in two steps.</P>
        <H3>List the questions buyers ask AI</H3>
        <P>
          Write down 20 to 50 questions buyers ask while choosing a tool like
          yours. Include &ldquo;best X for Y&rdquo; and &ldquo;X vs Y&rdquo;
          questions, not just &ldquo;what is X&rdquo;.
        </P>
        <H3>Check which of your pages get cited</H3>
        <P>
          Run the questions in ChatGPT, Perplexity, Google AI Overviews and
          Claude, or track them with an AI visibility tool such as Scrunch or
          Ahrefs Brand Radar.
        </P>
        <P>
          Note every page of yours that gets cited, then group the pages by
          funnel stage.
        </P>
        <P>
          If most of your cited pages are thought leadership, you likely have a
          gap in the middle of the funnel.
        </P>
        <Sidenote>
          <p>
            One study isn&rsquo;t a prediction. Your category, your competitors
            and your existing pages all change the split. Use these numbers to
            prioritize, not to forecast.
          </p>
        </Sidenote>

        <H2 id="methodology">Methodology</H2>
        <P>
          We tracked 71 non-branded buyer questions about developer marketing
          between 31 August and 29 November 2026.
        </P>
        <P>
          Each question ran in ChatGPT, Perplexity, Google AI Overviews and
          Claude, producing 6,559 answers.
        </P>
        <P>We sorted every cited page into one of three funnel stages.</P>

        <ChartCard
          title="How we sorted cited pages"
          footer="For each stage, we counted how often AI assistants cited those pages when answering buyer questions."
        >
          <FrameworkCards />
        </ChartCard>

        <P>
          An AI citation is one answer that links to a page as a source. An
          answer that cites two pages counts twice.
        </P>
        <P>
          27 pages were cited at least once, for 485 citations in total. Service
          pages, homepages and pages that didn&rsquo;t fit one stage were left
          out.
        </P>

        <H2 id="final-thoughts">Final thoughts</H2>
        <P>
          Over 3 months of AI answers, comparison pages earned 61% of the
          citations from 26% of the pages.
        </P>

        <div className="bg-gradient-brand relative isolate mt-8 overflow-hidden rounded-2xl p-6 shadow-lg sm:p-8">
          <div
            aria-hidden="true"
            className="absolute -top-16 -right-16 -z-10 h-48 w-48 rounded-full bg-amber-300/20 blur-2xl"
          />
          <h3 className="font-code text-xl font-semibold text-white">
            The takeaways
          </h3>
          <ul className="mt-5 space-y-4 text-base leading-7 text-white/90 sm:text-lg">
            {[
              'Expect comparison pages to earn the most AI citations, more than twice their share of pages.',
              'One strong comparison page can earn more than a whole library of thought leadership.',
              'Every assistant that cited pages sent at least half its citations to comparison pages. ChatGPT sent 81%.',
              'You can measure your own split before you plan new content: list buyer questions, track citations, group pages by stage.',
            ].map((t) => (
              <li key={t} className="flex gap-x-3">
                <CheckCircleIcon
                  aria-hidden="true"
                  className="mt-1 size-5 shrink-0 text-amber-300"
                />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <P>
          If AI search is part of your plan, comparison pages are where to
          start.
        </P>
        <P>
          Want to know which of your pages AI cites?{' '}
          <a
            href="#book-a-call"
            className="text-secondary hover:text-primary font-medium underline decoration-[#916c7c]/40 underline-offset-4"
          >
            Book a discovery call
          </a>
          .
        </P>
      </div>
    </div>
    <BookCall />
  </article>
)

export default AeoArticlePage
