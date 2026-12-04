import BookCall from '@/components/page-components/service-landing/book-call'
import { LightBulbIcon } from '@heroicons/react/24/outline'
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

// AEO Findings article in the Draft.dev style: a centered brand-gradient
// hero, one centered reading column, numbered findings each with a figure,
// sidenote cards, then method, takeaways and the call to action. Figures
// break out of the column by the same amount on both sides (lg:-mx-12), so
// the page stays symmetric.

const COLUMN = 'mx-auto max-w-3xl px-6 lg:px-8'

const facts = [
  { value: '6,559', label: 'AI answers' },
  { value: '71', label: 'Buyer questions' },
  { value: '4', label: 'AI assistants' },
  { value: '3', label: 'Months of tracking' },
]

const keyFindings = [
  {
    id: 'finding-1',
    value: '61%',
    text: 'of AI citations went to comparison pages, from 26% of the pages',
  },
  {
    id: 'finding-2',
    value: '55%',
    text: 'of all citations went to a single comparison page',
  },
  {
    id: 'finding-3',
    value: '81%',
    text: 'of ChatGPT’s citations went to comparison pages',
  },
  {
    id: 'finding-4',
    value: '35 of 71',
    text: 'buyer questions led AI to cite a comparison page',
  },
]

// Section heading with an eyebrow: "Finding 1", "How to", "Method"
const Heading = ({
  id,
  eyebrow,
  children,
}: {
  id: string
  eyebrow: string
  children: ReactNode
}) => (
  <header id={id} className="mt-20 scroll-mt-28">
    <span className="text-primary inline-flex rounded-full bg-[#f4f1f8] px-3 py-1 text-xs font-semibold tracking-wide uppercase ring-1 ring-[#544b84]/15">
      {eyebrow}
    </span>
    <h2 className="font-code mt-4 text-2xl leading-snug font-semibold text-balance text-gray-900 sm:text-3xl">
      {children}
    </h2>
  </header>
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
  title: string
  children: ReactNode
}) => (
  <aside className="mt-10 flex flex-col gap-4 rounded-2xl bg-[#f4f1f8] p-6 ring-1 ring-[#5e5285]/10 sm:flex-row sm:gap-x-5 sm:p-7 lg:-mx-12">
    <span className="bg-gradient-brand flex size-10 shrink-0 items-center justify-center rounded-xl">
      <LightBulbIcon aria-hidden="true" className="size-5 text-amber-300" />
    </span>
    <div className="min-w-0">
      <p className="font-code text-lg font-semibold text-gray-900">{title}</p>
      <div className="mt-2 space-y-4 text-base leading-7 text-gray-700">
        {children}
      </div>
    </div>
  </aside>
)

const linkClass =
  'text-secondary hover:text-primary font-medium underline decoration-[#916c7c]/40 underline-offset-4'

const B = ({ children }: { children: ReactNode }) => (
  <strong className="font-semibold text-gray-900">{children}</strong>
)

const AeoArticlePage = ({ article }: { article: AeoArticle }) => (
  <article>
    {/* Hero: centered title and byline, then four equal stat tiles */}
    <header className="bg-gradient-brand relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-amber-300/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -left-32 -z-10 h-[24rem] w-[24rem] rounded-full bg-white/10 blur-3xl"
      />
      <div className="mx-auto max-w-4xl px-6 pt-14 pb-14 text-center sm:pt-20 sm:pb-20 lg:px-8">
        <Link
          href="/aeo-findings"
          className="inline-flex items-center gap-x-2 rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/15"
        >
          <span className="text-amber-300">AEO Findings</span>
          <span aria-hidden="true" className="text-white/40">
            ·
          </span>
          Study 01
        </Link>
        <h1 className="font-code mx-auto mt-6 max-w-3xl text-4xl leading-tight font-semibold text-balance text-white sm:text-5xl">
          {article.h1}
        </h1>
        <p className="mt-6 flex flex-wrap justify-center gap-x-3 gap-y-1 text-sm text-white/75">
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
        <dl className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {facts.map((f) => (
            <div
              key={f.label}
              className="flex flex-col-reverse rounded-2xl bg-white/10 px-4 py-5 ring-1 ring-white/20"
            >
              <dt className="mt-1 text-sm text-white/80">{f.label}</dt>
              <dd className="font-code text-3xl font-semibold text-amber-300 sm:text-4xl">
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </header>

    <div className={`${COLUMN} py-14 sm:py-20`}>
      {/* Intro */}
      <p className="text-xl leading-9 text-gray-800">
        Between 31 August and 29 November 2026, we asked ChatGPT, Perplexity,
        Google AI Overviews and Claude the same 71 buyer questions about
        developer marketing. They gave us 6,559 answers, and we logged every
        page those answers cited and sorted each one by funnel stage.
      </p>

      {/* Key findings, each linking to its section */}
      <section aria-labelledby="key-findings" className="mt-12 lg:-mx-12">
        <h2
          id="key-findings"
          className="text-center text-xs font-semibold tracking-wide text-gray-500 uppercase"
        >
          Key findings
        </h2>
        <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {keyFindings.map((k, i) => (
            <li key={k.id}>
              <a
                href={`#${k.id}`}
                className="group flex h-full items-center gap-x-5 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-[#5e5285]/10 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="bg-gradient-brand font-code flex size-11 shrink-0 items-center justify-center rounded-xl text-sm font-semibold text-white">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0">
                  <span className="font-code text-primary block text-2xl font-semibold">
                    {k.value}
                  </span>
                  <span className="block text-sm text-gray-600">{k.text}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <P>
        If you&rsquo;re new to how AI search picks its sources, our{' '}
        <Link href="/aeo-geo-for-devtools" className={linkClass}>
          AEO and GEO guide for developer tools
        </Link>{' '}
        covers the basics.
      </P>

      {/* Finding 1 */}
      <Heading id="finding-1" eyebrow="Finding 1">
        Comparison pages earn 61% of AI citations, thought leadership earns 30%
      </Heading>
      <P>
        By comparison pages, we mean listicles, roundups and &ldquo;X vs
        Y&rdquo; pages. They made up only 26% of the cited pages, yet they
        earned 61% of the citations.
      </P>

      <ChartCard
        label="Figure 1"
        title="Share of AI citations vs share of cited pages"
        subtitle="485 citations of 27 pages, by type of page."
      >
        <ShareStack />
      </ChartCard>

      <P>
        Comparison pages earned more than twice their share of citations, while
        the other two types earned less than theirs:
      </P>
      <Bullets
        items={[
          <>
            <B>Comparison pages</B> were 26% of the cited pages and earned 61%
            of the citations.
          </>,
          <>
            <B>Thought leadership</B> was 59% of the cited pages and earned 30%.
          </>,
          <>
            <B>Tutorials</B> were 15% of the cited pages and earned 9%.
          </>,
        ]}
      />
      <P>
        That leaves a 35-point gap between 26% and 61%. All three types answered
        the same questions, in the same assistants, over the same 3 months, so
        the one thing that separates them is the type of page.
      </P>
      <Sidenote title="How we worked out citation yield">
        <p>
          Citation yield is a page type&rsquo;s share of citations divided by
          its share of pages.
        </p>
        <ul className="grid grid-cols-3 gap-2 sm:gap-3">
          {[
            ['Comparison pages', '61% ÷ 26%', '2.4x'],
            ['Thought leadership', '30% ÷ 59%', '0.5x'],
            ['Tutorials', '9% ÷ 15%', '0.6x'],
          ].map(([name, sum, x]) => (
            <li
              key={name}
              className="flex flex-col rounded-xl bg-white px-3 py-3 text-center ring-1 ring-[#5e5285]/10 sm:px-4"
            >
              <span
                className={`font-code text-xl font-semibold sm:text-2xl ${
                  x === '2.4x' ? 'text-primary' : 'text-gray-900'
                }`}
              >
                {x}
              </span>
              <span className="font-code text-xs text-gray-500">{sum}</span>
              <span className="mt-2 text-xs font-semibold text-gray-700 sm:text-sm">
                {name}
              </span>
            </li>
          ))}
        </ul>
        <p>
          A yield above 1x means a type earns more than its share of citations.
          Only comparison pages clear that bar.
        </p>
      </Sidenote>

      {/* Finding 2 */}
      <Heading id="finding-2" eyebrow="Finding 2">
        One comparison page earns 55% of all citations
      </Heading>
      <P>
        The gap grows when you look at single pages. One comparison listicle was
        cited in 267 AI answers, which is 55% of the 485 citations in the study.
      </P>

      <ChartCard
        label="Figure 2"
        title="One comparison page vs all thought leadership pages"
        subtitle="AI citations across all four assistants."
      >
        <OneVsAll />
      </ChartCard>

      <P>
        That one page earned more than all 16 thought leadership pages put
        together, which were cited 147 times. Take it out, and the other six
        comparison pages averaged about 5 citations each.
      </P>
      <P>
        So the winning page takes most of the citations. To get there, a
        comparison page has to be the best answer to the question, not just one
        of the answers.
      </P>

      {/* Finding 3 */}
      <Heading id="finding-3" eyebrow="Finding 3">
        ChatGPT sends 81% of its citations to comparison pages
      </Heading>
      <P>
        The pattern held in every assistant that cited sources, though some
        leaned on comparison pages harder than others.
      </P>

      <ChartCard
        label="Figure 3"
        title="Share of citations that went to comparison pages, by assistant"
        subtitle="Each assistant’s citations of the 27 pages in the study."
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
        comparison pages. ChatGPT was also the most selective: it cited only 8
        pages in total, against 19 for Perplexity and 17 for Google AI
        Overviews.
      </P>
      <Sidenote title="Why Claude shows zero">
        <p>
          Claude&rsquo;s answers in this study didn&rsquo;t cite any web
          sources. That likely reflects how the answers were collected rather
          than how Claude ranks pages, so don&rsquo;t read it as Claude ignoring
          your content.
        </p>
      </Sidenote>

      {/* Finding 4 */}
      <Heading id="finding-4" eyebrow="Finding 4">
        Comparison pages get cited for half of all buyer questions
      </Heading>
      <P>
        Next, we checked how widely each type of page was cited, by counting how
        many of the 71 questions led AI to cite it at least once.
      </P>

      <ChartCard
        label="Figure 4"
        title="Buyer questions that led AI to cite each type of page"
        subtitle="Out of 71 questions. A question counts once per type of page."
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
        Comparison pages showed up for shortlisting questions, the kind a buyer
        asks when choosing between options. Tutorials were cited for far fewer
        questions, but they did well when they were: the typical tutorial earned
        6 citations, against 4 for a comparison page and 2.5 for a thought
        leadership page.
      </P>

      {/* How to */}
      <Heading id="how-to-check" eyebrow="How to">
        Find which of your pages AI cites
      </Heading>
      <P>You can check your own split in two steps.</P>
      <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:-mx-12">
        {[
          {
            title: 'List the questions buyers ask AI',
            text: 'Write down 20 to 50 questions your buyers ask while choosing a tool like yours. Go beyond “what is X” and include the “best X for Y” and “X vs Y” questions that come up during evaluation.',
          },
          {
            title: 'Check which of your pages get cited',
            text: 'Run those questions in ChatGPT, Perplexity, Google AI Overviews and Claude, or track them with an AI visibility tool such as Scrunch or Ahrefs Brand Radar. Note every page of yours that gets cited, then group the pages by funnel stage.',
          },
        ].map((s, i) => (
          <li
            key={s.title}
            className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-[#5e5285]/10 sm:p-7"
          >
            <span className="bg-gradient-brand font-code flex size-11 items-center justify-center rounded-xl text-sm font-semibold text-white">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="font-code mt-5 text-lg font-semibold text-balance text-gray-900">
              {s.title}
            </h3>
            <p className="mt-2 text-base leading-7 text-gray-600">{s.text}</p>
          </li>
        ))}
      </ol>
      <P>
        If most of your cited pages turn out to be thought leadership, you
        likely have a gap in the middle of the funnel.
      </P>
      <Sidenote title="One study isn’t a prediction">
        <p>
          Your category, your competitors and your existing pages all change the
          split. Use these numbers to decide what to prioritize, not to forecast
          results.
        </p>
      </Sidenote>

      {/* Methodology */}
      <Heading id="methodology" eyebrow="Method">
        How we ran the study
      </Heading>
      <P>
        We tracked 71 non-branded buyer questions about developer marketing
        between 31 August and 29 November 2026. Each question ran in ChatGPT,
        Perplexity, Google AI Overviews and Claude, which produced 6,559
        answers. We then sorted every cited page into one of three funnel
        stages.
      </P>

      <ChartCard
        label="Figure 5"
        title="How we sorted cited pages"
        subtitle="For each stage, we counted how often AI assistants cited those pages when answering buyer questions."
        footer="Framework: Draft.dev content funnel"
      >
        <FrameworkCards />
      </ChartCard>

      <P>
        An AI citation is one answer that links to a page as a source, so an
        answer that cites two pages counts twice. In total, 27 pages were cited
        at least once, for 485 citations. We left out service pages, homepages
        and pages that didn&rsquo;t fit a single stage.
      </P>

      {/* Final thoughts */}
      <Heading id="final-thoughts" eyebrow="Final thoughts">
        Comparison pages are where to start
      </Heading>
      <P>
        Over 3 months of AI answers, comparison pages earned 61% of the
        citations from just 26% of the pages.
      </P>

      <section
        aria-labelledby="takeaways"
        className="bg-gradient-brand relative isolate mt-10 overflow-hidden rounded-3xl p-6 shadow-lg sm:p-10 lg:-mx-12"
      >
        <div
          aria-hidden="true"
          className="absolute -top-16 -right-16 -z-10 h-56 w-56 rounded-full bg-amber-300/20 blur-2xl"
        />
        <h3
          id="takeaways"
          className="font-code text-center text-2xl font-semibold text-white"
        >
          The takeaways
        </h3>
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            'Expect comparison pages to earn the most AI citations, at more than twice their share of pages.',
            'One strong comparison page can earn more than a whole library of thought leadership.',
            'Every assistant that cited pages sent at least half its citations to comparison pages, and ChatGPT sent 81%.',
            'You can measure your own split before you plan new content: list buyer questions, track citations and group pages by stage.',
          ].map((t) => (
            <li
              key={t}
              className="flex gap-x-3 rounded-2xl bg-white/10 p-5 text-base leading-7 text-white/90 ring-1 ring-white/15"
            >
              <CheckCircleIcon
                aria-hidden="true"
                className="mt-1 size-5 shrink-0 text-amber-300"
              />
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-10 border-t border-white/15 pt-8 text-center">
          <p className="text-lg text-white">
            Want to know which of your pages AI cites?
          </p>
          <a
            href="#book-a-call"
            className="mt-5 inline-flex rounded-md bg-amber-400 px-6 py-3.5 text-base font-semibold text-gray-900 shadow-lg shadow-black/20 transition hover:bg-amber-300"
          >
            Book a Discovery Call
          </a>
        </div>
      </section>
    </div>
    <BookCall />
  </article>
)

export default AeoArticlePage
