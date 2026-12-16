import Link from 'next/link'
import { ChartCard } from './charts/study-charts'
import {
  PagesStillCited,
  SitesAndPages,
  StayedByRank,
  StayedByType,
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
    value: '64%',
    text: 'of homepages stayed, against 42% of guides',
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
  { name: 'Buyer questions', values: ['39', '39', '39'] },
  { name: 'Answers with sources', values: ['1,033', '1,099', '1,051'] },
  { name: 'All citations', values: ['7,293', '6,399', '6,620'] },
  { name: 'From ChatGPT', values: ['2,436', '2,734', '2,463'] },
  { name: 'From Google AI Overviews', values: ['2,328', '1,922', '2,494'] },
  { name: 'From Perplexity', values: ['2,529', '1,743', '1,663'] },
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
          {/* Both cards share the same rows, so they line up however titles wrap */}
          <div className="mt-3 grid grid-cols-2 gap-x-3">
            {example.map((m) => (
              <div
                key={m.month}
                className="row-span-4 grid grid-rows-subgrid rounded-xl bg-white p-5 shadow-2xl shadow-black/25"
              >
                <p className="text-sm font-semibold text-gray-500">{m.month}</p>
                <ul className="row-span-3 mt-2 grid grid-rows-subgrid divide-y divide-gray-100">
                  {m.pages.map((p) => (
                    <li
                      key={p.title}
                      className="flex flex-col items-start justify-between py-3 last:pb-0"
                    >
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
        <ChartCard
          title={'Month 1’s top\u00a050 pages still in the top\u00a050'}
        >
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
      insight="No format keeps a page safe. When yours drops out, look at the page that took its place before you rewrite it."
      tinted
      title="No type of page is safe"
      chart={
        <ChartCard title="Share of pages that stayed, by page type">
          <StayedByType />
        </ChartCard>
      }
    >
      <p>
        Homepages held up best and guides worst, but every type lost pages. All
        24 that dropped out are still online, and 20 of them lost at least half
        of their citations.
      </p>
      <p>
        Similar pages took their place. About eight comparison pages dropped
        out, and eight others moved in. One of those was among the 10 most-cited
        pages the month after it was published.
      </p>
    </Finding>

    <Finding
      id="finding-3"
      n={3}
      insight="Don’t rely on one page. A website with several useful pages can stay in AI’s answers while single pages rise and fall."
      title="Websites stay longer than single pages"
      chart={
        <ChartCard title={'Share of the top\u00a050 that stayed'}>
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
        Five of those 10 were comparison pages, the type that earned the most
        citations in{' '}
        <Link
          href="/aeo-findings/which-content-gets-cited-by-ai"
          className="text-secondary hover:text-primary font-medium underline decoration-[#916c7c]/40 underline-offset-4"
        >
          our first study
        </Link>
        .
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
                <th className={TH}>
                  <span className="sr-only">Measure</span>
                </th>
                {['Sep', 'Oct', 'Nov'].map((m) => (
                  <th key={m} className={`${TH} pl-3 text-right`}>
                    {m}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {months.map((m) => (
                <tr key={m.name}>
                  <td className={TD}>{m.name}</td>
                  {m.values.map((v, i) => (
                    <td key={i} className={NUM}>
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </ChartCard>
      }
    >
      <p>
        We used the 39 non-branded buyer questions from our first study that ran
        the whole time, from 31 August to 29 November 2026, so every month
        compares the same questions.
      </p>
      <p>
        The data comes from Scrunch and covers ChatGPT, Perplexity and Google AI
        Overviews. We ranked pages and websites by how many answers cited them.
        Month 1 is September, month 2 is October and month 3 is November.
      </p>
      <p>
        One page moved to a new address, so we counted it as the same page. Of
        the 50 pages, 3 fit none of the types shown. We opened the pages that
        dropped out in December 2026. Publish dates come from the pages
        themselves.
      </p>
    </Methodology>

    <Takeaways
      items={[
        'About half of the pages AI cites most drop out within two months.',
        'No type of page is safe, and a similar page often takes the place of one that drops out.',
        'Websites stay longer than single pages, so build more than one page worth citing.',
        'Check your cited pages every month, and act when one is missing twice in a row.',
      ]}
      ctaText="We’ll track the pages AI cites for your buyer questions and show which ones you’re losing."
    />
  </ArticleShell>
)

export default PageTurnoverPage
