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
    text: 'of homepages stayed, but only 42% of guides did',
  },
  {
    id: 'finding-3',
    value: '70%',
    text: 'of top websites stayed, but only 52% of pages did',
  },
  {
    id: 'finding-4',
    value: '9 of 10',
    text: 'pages at the top of the list stayed on it',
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
      summary="We did a deep analysis of 3,183 AI answers and their 20,312 sources. We wanted to see if AI keeps citing the same pages."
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
            This is an example. The question stays the same, but the pages AI
            cites change.
          </figcaption>
        </figure>
      }
    />

    <KeyFindings items={keyFindings} />

    <Finding
      id="finding-1"
      n={1}
      insight="A page that AI cites today may drop out next month. Check your cited pages every month."
      title="Half of the top pages drop out in two months"
      chart={
        <ChartCard title="How many of the 50 pages were still listed">
          <PagesStillCited />
        </ChartCard>
      }
    >
      <p>
        When AI answers a question, it cites the pages it used. We made a list
        of the 50 pages it cited most.
      </p>
      <p>
        Two months later, we made the list again. Only 26 of the same pages were
        still on it. The other 24 had dropped out.
      </p>
      <p>We saw this in ChatGPT, Perplexity and Google AI Overviews.</p>
    </Finding>

    <Finding
      id="finding-2"
      n={2}
      insight="If your page drops out, don’t rewrite it right away. First, look at the page that AI cites now."
      tinted
      title="No type of page is safe"
      chart={
        <ChartCard title="Share still on the list, by page type">
          <StayedByType />
        </ChartCard>
      }
    >
      <p>
        Homepages, comparison pages and guides all dropped out. Homepages stayed
        most often. Guides stayed least often.
      </p>
      <p>
        The pages that dropped out are still online. AI just cites other pages
        more now.
      </p>
      <p>
        Many of those other pages are similar. About eight comparison pages left
        the list, and eight different comparison pages joined it.
      </p>
    </Finding>

    <Finding
      id="finding-3"
      n={3}
      insight="Don’t depend on one page. If you have several useful pages, AI can still cite one when it stops citing another."
      title="Websites stay longer than single pages"
      chart={
        <ChartCard title="Share still on the list after two months">
          <SitesAndPages />
        </ChartCard>
      }
    >
      <p>
        We made the same list for websites. After two months, 35 of the 50
        websites were still on it. Only 26 of the 50 pages were still on theirs.
      </p>
      <p>
        A website has many pages, so it can lose one and still be cited. On one
        website, the top page lost citations but the homepage gained them. The
        website’s total stayed almost the same.
      </p>
    </Finding>

    <Finding
      id="finding-4"
      n={4}
      insight="Pick one or two pages and make them the best answer to your buyers’ questions. Pages that AI cites often are harder to replace."
      tinted
      title="Pages at the top are more likely to stay"
      chart={
        <ChartCard title="Share still on the list, by starting place">
          <StayedByRank />
        </ChartCard>
      }
    >
      <p>
        Pages near the top of the list stayed more often. Two months later, 9 of
        the top 10 pages were still on the list. Only 8 of the bottom 25 pages
        were still on it.
      </p>
      <p>
        Half of the top 10 were comparison pages. AI also cited comparison pages
        most in{' '}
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
          text: 'Ask each assistant your buyer questions. Write down which of your pages it cites. A tool such as Scrunch or Ahrefs Brand Radar can do this for you.',
        },
        {
          title: 'Check again every month',
          text: 'Ask the same questions again and compare the two lists. Some pages come back by themselves. Act when a page is missing two months in a row.',
        },
        {
          title: 'Study the page that replaced yours',
          text: 'Open the page that AI cites now. Look for questions that it answers and yours doesn’t. Then improve your page or write a better one.',
        },
      ]}
      caveat="This study covers one set of buyer questions, so your results may be different."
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
        We used 39 non-branded buyer questions from our first study. All 39 ran
        from 31 August to 29 November 2026, so every month compares the same
        questions.
      </p>
      <p>
        The data comes from Scrunch. It covers ChatGPT, Perplexity and Google AI
        Overviews. We ranked each page and website by how many answers cited it,
        and each list is the top 50. Month 1 is September, month 2 is October
        and month 3 is November.
      </p>
      <p>
        One page moved to a new address, and we counted it as the same page.
        Three of the 50 pages didn’t fit any of the page types. In December
        2026, we opened every page that had dropped out.
      </p>
    </Methodology>

    <Takeaways
      items={[
        'About half of the pages AI cites most drop out within two months.',
        'Every type of page can drop out. A similar page often takes its place.',
        'Websites stay longer than single pages. Have more than one page that AI can cite.',
        'Check your cited pages every month. Act when a page is missing two months in a row.',
      ]}
      ctaText="We’ll track which of your pages AI cites. We’ll also show you which ones are dropping out."
    />
  </ArticleShell>
)

export default PageTurnoverPage
