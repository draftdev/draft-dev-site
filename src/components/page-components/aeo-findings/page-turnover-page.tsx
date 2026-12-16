import Link from 'next/link'
import { ChartCard } from './charts/study-charts'
import {
  NewPages,
  PagesStillCited,
  SitesAndPages,
  StayedByRank,
} from './charts/turnover-charts'
import type { AeoArticle } from './data'
import {
  ArticleHero,
  ArticleShell,
  Finding,
  HowTo,
  KeyFindings,
  Methodology,
  Takeaways,
} from './layout'

// AEO Findings 03: how long a page stays among the pages AI cites most

const keyFindings = [
  {
    id: 'finding-1',
    value: '24 of 50',
    text: 'top cited pages dropped out within two months',
  },
  {
    id: 'finding-2',
    value: '20 of 24',
    text: 'dropped pages lost at least half of their citations',
  },
  {
    id: 'finding-3',
    value: '70%',
    text: 'of top websites stayed in the top 50, against 52% of pages',
  },
  {
    id: 'finding-4',
    value: '9 of 10',
    text: 'most-cited pages stayed in the top 50',
  },
]

// One example question and how its cited pages change. An illustration of
// the pattern, not pages from the study.
const example = [
  {
    month: 'Month 1',
    pages: [
      { title: 'Best Agentic AI Platforms', tag: 'Cited' },
      { title: 'Top AI Agent Builders', tag: 'Cited' },
      { title: 'A Guide to Agentic AI', tag: 'Cited' },
    ],
  },
  {
    month: 'Month 3',
    pages: [
      { title: 'Best Agentic AI Platforms', tag: 'Stayed' },
      { title: 'AI Agents Compared', tag: 'New' },
      { title: 'How to Pick an AI Agent', tag: 'New' },
    ],
  },
]

// The size of the data in each month
const months = [
  { name: 'September', answers: '1,033', citations: '7,293' },
  { name: 'October', answers: '1,099', citations: '6,399' },
  { name: 'November', answers: '1,051', citations: '6,620' },
]

const TH = 'py-2 text-left text-xs font-semibold text-gray-500'
const TD = 'py-2.5 text-sm text-gray-700'
const NUM =
  'font-code pl-3 text-right text-xs font-semibold text-gray-900 sm:text-sm'

const PageTurnoverPage = ({ article }: { article: AeoArticle }) => (
  <ArticleShell>
    <ArticleHero
      article={article}
      summary="We did a deep analysis of 3,183 AI answers and the 20,312 sources they cited, to see how long a page stays among the most cited."
      visual={
        <figure>
          <p className="rounded-xl bg-white/10 px-4 py-3 text-sm text-white ring-1 ring-white/20">
            <span className="font-semibold text-amber-300">Buyer asks: </span>
            &ldquo;What are the best agentic AI platforms?&rdquo;
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {example.map((m) => (
              <div
                key={m.month}
                className="rounded-xl bg-white p-5 shadow-2xl shadow-black/25"
              >
                <p className="text-sm font-semibold text-gray-500">{m.month}</p>
                <ul className="mt-2 divide-y divide-gray-100">
                  {m.pages.map((p) => (
                    <li key={p.title} className="py-3 last:pb-0">
                      <p className="font-code text-base leading-snug font-semibold text-gray-900">
                        {p.title}
                      </p>
                      <span
                        className={`mt-1.5 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold text-gray-900 ${
                          p.tag === 'New' ? 'bg-amber-300' : 'bg-gray-100'
                        }`}
                      >
                        {p.tag}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <figcaption className="mt-4 text-sm text-white/75">
            An example of the pattern: the question stays the same, but the
            pages AI cites change.
          </figcaption>
        </figure>
      }
    />

    <KeyFindings items={keyFindings} />

    <Finding
      id="finding-1"
      n={1}
      insight="A page AI cited last quarter may already be gone from its answers. Check your cited pages every month."
      title="Half of the top cited pages drop out in two months"
      chart={
        <ChartCard title="Month 1’s top 50 pages still in the top 50">
          <PagesStillCited />
        </ChartCard>
      }
    >
      <p>
        We listed the 50 pages AI cited most in the first month, then checked
        them again. Two months later, 24 had dropped out of the top 50.
      </p>
      <p>
        Most of the change came early: 20 pages were gone after one month. A few
        of them came back the month after.
      </p>
      <p>
        No assistant was steady. Looking at each one&rsquo;s own top 25,
        Perplexity kept 13 pages, and ChatGPT and Google AI Overviews kept 10.
      </p>
    </Finding>

    <Finding
      id="finding-2"
      n={2}
      insight="Your page can drop out even if nothing is wrong with it. Before you rewrite it, look at the page that took its place."
      tinted
      title="Similar pages take their place"
      chart={
        <ChartCard title="AI answers that cited two new comparison pages">
          <NewPages />
        </ChartCard>
      }
    >
      <p>
        All 24 pages that dropped out are still online. But AI stopped relying
        on them: 20 of the 24 lost at least half of their citations.
      </p>
      <p>
        The pages that moved in were often the same kind. About eight comparison
        pages dropped out, and eight others took a place in the top 50.
      </p>
      <p>
        New pages can move in fast. One comparison page was among the 10
        most-cited pages the month after it was published.
      </p>
    </Finding>

    <Finding
      id="finding-3"
      n={3}
      insight="Don’t rely on one page. A website with several useful pages can stay in AI’s answers while single pages rise and fall."
      title="Websites stay longer than single pages"
      chart={
        <ChartCard title="Share of the top 50 that stayed">
          <SitesAndPages />
        </ChartCard>
      }
    >
      <p>
        Of the 50 most-cited websites, 35 were still in the top 50 two months
        later. Of the 50 most-cited pages, 26 were.
      </p>
      <p>
        One website was cited in 247 answers in the first month and 245 in the
        third. In that time its most-cited page, a comparison page, fell from
        145 answers to 111, while its homepage rose from 21 to 54.
      </p>
    </Finding>

    <Finding
      id="finding-4"
      n={4}
      insight="Make one or two pages the clear best answer to your buyers’ questions. Pages AI cites only now and then drop out first."
      tinted
      title="The most-cited pages are the most likely to stay"
      chart={
        <ChartCard title="Share of pages that stayed, by starting rank">
          <StayedByRank />
        </ChartCard>
      }
    >
      <p>
        Of the 10 most-cited pages, 9 were still in the top 50 two months later.
        Of the pages ranked 26 to 50, only 8 of 25 were.
      </p>
      <p>
        No type of page was safe. Comparison pages, guides and homepages were
        all among those that dropped out. Comparison pages still earn the most
        citations, as{' '}
        <Link
          href="/aeo-findings/which-content-gets-cited-by-ai"
          className="text-secondary hover:text-primary font-medium underline decoration-[#916c7c]/40 underline-offset-4"
        >
          our first study
        </Link>{' '}
        shows.
      </p>
    </Finding>

    <HowTo
      title="Keep track of your cited pages"
      steps={[
        {
          title: 'List your cited pages',
          text: 'Ask each assistant your buyer questions and note which of your pages it cites, or track them with a tool such as Scrunch or Ahrefs Brand Radar.',
        },
        {
          title: 'Check again every month',
          text: 'Ask the same questions and compare the two lists. Some pages come back on their own, so act when one is missing two months in a row.',
        },
        {
          title: 'Study the page that moved in',
          text: 'Open the page AI cites instead. See what it answers that yours doesn’t, then improve your page or publish a better one.',
        },
      ]}
      caveat="Your pages may change faster or slower, because this study covers one set of buyer questions."
    />

    <Methodology
      aside={
        <ChartCard title="The data behind each month">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className={TH}>Month</th>
                <th className={`${TH} pl-3 text-right`}>Answers</th>
                <th className={`${TH} pl-3 text-right`}>Citations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {months.map((m) => (
                <tr key={m.name}>
                  <td className={TD}>{m.name}</td>
                  <td className={NUM}>{m.answers}</td>
                  <td className={NUM}>{m.citations}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ChartCard>
      }
    >
      <p>
        We used the 39 non-branded buyer questions from our first study that ran
        from start to finish, between 31 August and 29 November 2026. Questions
        added later were left out, so every month compares the same questions.
      </p>
      <p>
        The data comes from Scrunch and covers ChatGPT, Perplexity and Google AI
        Overviews. We ranked pages and websites by the number of answers that
        cited them. Month 1 is September, month 2 is October and month 3 is
        November.
      </p>
      <p>
        One page moved to a new address, so we counted it as the same page. We
        opened the pages that dropped out in December 2026. A comparison page is
        one that compares several companies. Publish dates come from the pages
        themselves.
      </p>
    </Methodology>

    <Takeaways
      items={[
        'About half of the pages AI cites most drop out within two months.',
        'When a page drops out, a similar page often takes its place, so study that page first.',
        'Websites stay longer than single pages, so build more than one page worth citing.',
        'Check your cited pages every month, and act when one is missing twice in a row.',
      ]}
      ctaText="We’ll track the pages AI cites for your buyer questions and show which ones you’re losing."
    />
  </ArticleShell>
)

export default PageTurnoverPage
