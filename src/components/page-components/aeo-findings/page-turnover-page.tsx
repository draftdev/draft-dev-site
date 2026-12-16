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
    text: 'top cited pages were replaced within two months',
  },
  {
    id: 'finding-2',
    value: '24 of 24',
    text: 'replaced pages were still online',
  },
  {
    id: 'finding-3',
    value: '35 of 50',
    text: 'top websites kept their place, against 26 of 50 pages',
  },
  {
    id: 'finding-4',
    value: '9 of 10',
    text: 'of the most-cited pages were still in the top 50',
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
      { title: 'AI Agent Platforms Compared', tag: 'New' },
      { title: 'How to Choose an Agent Platform', tag: 'New' },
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
      insight="A citation you earned last quarter may already be gone. Check your cited pages every month."
      title="Half of the most-cited pages are replaced in two months"
      chart={
        <ChartCard title="Pages from the first top 25 that are still in the top 25">
          <PagesStillCited />
        </ChartCard>
      }
    >
      <p>
        We listed the 50 pages AI cited most in the first month and checked them
        again in the third. Only 26 were still in the top 50.
      </p>
      <p>
        The drop is gradual. Of the first 25 pages, 21 were left after two
        weeks, 14 after six weeks and 12 after ten.
      </p>
      <p>
        It happened in every assistant. Perplexity kept 13 of its own top 25,
        and ChatGPT and Google AI Overviews kept 10 each.
      </p>
    </Finding>

    <Finding
      id="finding-2"
      n={2}
      insight="You can lose a citation without changing anything. When a page drops, look at which page took its place."
      tinted
      title="Pages get replaced while they’re still online"
      chart={
        <ChartCard title="AI answers that cited two newly published pages">
          <NewPages />
        </ChartCard>
      }
    >
      <p>
        We opened all 24 pages that fell out of the top 50. Every one still
        loads, so none of them dropped out because it was deleted.
      </p>
      <p>
        New pages can move up fast. One comparison page was among the 10
        most-cited pages the month after it was published. Another was cited in
        26 answers in its first month.
      </p>
    </Finding>

    <Finding
      id="finding-3"
      n={3}
      insight="Don’t rely on one page. A website with several useful pages can hold its place while single pages rise and fall."
      title="Websites keep their place longer than pages do"
      chart={
        <ChartCard title="Still in the top 50 two months later">
          <SitesAndPages />
        </ChartCard>
      }
    >
      <p>
        Of the 50 most-cited websites, 35 were still in the top 50 two months
        later. For single pages it was 26.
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
      insight="Put your effort into making one or two pages the clear best answer. Pages near the bottom of the list are the easiest to replace."
      tinted
      title="The most-cited pages are the hardest to replace"
      chart={
        <ChartCard title="Pages still in the top 50, by where they started">
          <StayedByRank />
        </ChartCard>
      }
    >
      <p>
        Of the 10 most-cited pages, 9 were still in the top 50 two months later.
        Of the pages ranked 26 to 50, only 8 of 25 were.
      </p>
      <p>
        No type of page was safe. Comparison pages, guides and homepages all
        dropped out. Comparison pages still earn the most citations, as{' '}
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
          text: 'Ask the same questions and compare the two lists. Mark the pages that dropped out and the ones that moved up.',
        },
        {
          title: 'Study what replaced you',
          text: 'Open the page that took your place. See what it answers that yours doesn’t, then improve your page or publish a better one.',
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
        cited them. The two-month figures compare September with November, and
        the two-week figures start on 31 August.
      </p>
      <p>
        One page moved to a new address, so we counted it as the same page. We
        opened the replaced pages in December 2026. Publish dates come from the
        pages themselves.
      </p>
    </Methodology>

    <Takeaways
      items={[
        'About half of the pages AI cites most are replaced within two months.',
        'Pages can drop out while they’re still online, because other pages take their place.',
        'Websites last longer than single pages, so build more than one page worth citing.',
        'Check your cited pages every month and look at what replaced the ones you lost.',
      ]}
      ctaText="We’ll track the pages AI cites for your buyer questions and show which ones you’re losing."
    />
  </ArticleShell>
)

export default PageTurnoverPage
