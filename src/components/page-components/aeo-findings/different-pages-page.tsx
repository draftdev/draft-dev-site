import Link from 'next/link'
import {
  CommunityShare,
  HomepageShare,
  SiteOverlap,
  TopPageOverlap,
} from './charts/assistant-charts'
import { ChartCard } from './charts/study-charts'
import type { AeoArticle } from './data'
import {
  ArticleHero,
  ArticleShell,
  BrowserCard,
  Finding,
  HowTo,
  KeyFindings,
  Methodology,
  Takeaways,
} from './layout'

// AEO Findings 02: ChatGPT, Perplexity and Google AI Overviews cite
// different pages for the same buyer questions

const keyFindings = [
  {
    id: 'finding-1',
    value: '77%',
    text: 'of cited websites were cited by only one assistant',
  },
  {
    id: 'finding-2',
    value: '21%',
    text: 'of Google AI Overviews’ citations went to community sites',
  },
  {
    id: 'finding-3',
    value: '71 of 150',
    text: 'of ChatGPT’s most-cited pages were homepages',
  },
  {
    id: 'finding-4',
    value: '2 of 25',
    text: 'top pages were cited by all three, both comparison pages',
  },
]

// One example question and the kind of page each assistant tends to cite
// for it. An illustration of the pattern, not pages from the study.
const examples = [
  {
    assistant: 'Google AI Overviews',
    url: 'reddit.com/r/devops',
    title: 'Which agentic AI platform are you actually using?',
    type: 'A Reddit thread',
  },
  {
    assistant: 'ChatGPT',
    url: 'yourcompany.com',
    title: 'The agent platform built for developers',
    type: 'A company homepage',
  },
  {
    assistant: 'Perplexity',
    url: 'yourcompany.com/blog/best-agentic-ai-platforms',
    title: 'Best Agentic AI Platforms',
    type: 'A comparison listicle',
  },
]

// The size of the data behind each assistant
const assistants = [
  { name: 'ChatGPT', answers: '1,640', citations: '12,464', sites: '1,331' },
  {
    name: 'Google AI Overviews',
    answers: '1,669',
    citations: '10,121',
    sites: '1,483',
  },
  { name: 'Perplexity', answers: '1,550', citations: '8,291', sites: '1,122' },
]

const TH = 'py-2 text-left text-xs font-semibold text-gray-500'
const TD = 'py-2.5 text-sm text-gray-700'
const NUM =
  'font-code pl-3 text-right text-xs font-semibold text-gray-900 sm:text-sm'

const DifferentPagesPage = ({ article }: { article: AeoArticle }) => (
  <ArticleShell>
    <ArticleHero
      article={article}
      summary="We did a deep analysis of 4,859 AI answers to 71 buyer questions in ChatGPT, Perplexity and Google AI Overviews, and the 30,876 sources they cited."
      visual={
        <figure>
          <p className="rounded-xl bg-white/10 px-4 py-3 text-sm text-white ring-1 ring-white/20">
            <span className="font-semibold text-amber-300">Buyer asks: </span>
            &ldquo;What are the best agentic AI platforms?&rdquo;
          </p>
          <div className="mt-3 space-y-3">
            {examples.map((e) => (
              <BrowserCard key={e.assistant} url={e.url} tag={e.assistant}>
                <p className="font-code text-lg leading-snug font-semibold text-gray-900">
                  {e.title}
                </p>
                <p className="mt-1 text-sm text-gray-500">{e.type}</p>
              </BrowserCard>
            ))}
          </div>
          <figcaption className="mt-4 text-sm text-white/75">
            An example of the pattern: for the same question, each assistant
            tends to cite a different kind of page.
          </figcaption>
        </figure>
      }
    />

    <KeyFindings items={keyFindings} />

    <Finding
      id="finding-1"
      n={1}
      insight="Being cited by one assistant tells you little about the others. Track each one on its own."
      title="Most websites are cited by only one assistant"
      chart={
        <ChartCard title="Websites AI cited, by how many assistants cited them">
          <SiteOverlap />
        </ChartCard>
      }
    >
      <p>
        Across 30,876 citations, the three assistants cited 2,999 different
        websites. Of those, 77% were cited by just one assistant. Only 233
        sites, 8%, were cited by all three.
      </p>
      <p>
        Each assistant also cast its own net. Google AI Overviews cited the most
        websites (1,483), then ChatGPT (1,331) and Perplexity (1,122).
      </p>
    </Finding>

    <Finding
      id="finding-2"
      n={2}
      insight="To show up in Google AI Overviews, be part of the Reddit threads and YouTube videos your buyers already find, not only your own site."
      tinted
      title="Google AI Overviews leans on Reddit and YouTube"
      chart={
        <ChartCard
          title="Share of each assistant’s citations to community sites"
          footer="Source: Scrunch. Site counts are AI answers that cited each site."
        >
          <CommunityShare />
        </ChartCard>
      }
    >
      <p>
        Community sites, where users post the content, made up 21% of Google AI
        Overviews&rsquo; citations. For Perplexity it was 7%, and for ChatGPT
        4%.
      </p>
      <p>
        Google cited Reddit in 407 answers and YouTube in 401, about 1 in 4 of
        its answers each. ChatGPT cited them 17 and 4 times.
      </p>
    </Finding>

    <Finding
      id="finding-3"
      n={3}
      insight="Your homepage is a source for ChatGPT. Make sure it says plainly what you do and who it’s for."
      title="ChatGPT cites homepages. The others cite articles."
      chart={
        <ChartCard title="Homepages among each assistant’s 150 most-cited pages">
          <HomepageShare />
        </ChartCard>
      }
    >
      <p>
        Of ChatGPT&rsquo;s 150 most-cited pages, 71 were homepages. Perplexity
        had 7 and Google AI Overviews had 3.
      </p>
      <p>
        When ChatGPT names a company, it tends to link to the company&rsquo;s
        own site. Google AI Overviews and Perplexity more often link to pages
        about the companies: listicles, guides and threads.
      </p>
    </Finding>

    <Finding
      id="finding-4"
      n={4}
      insight="A strong comparison page is the one format all three assistants cite. Start there, then adapt for each assistant."
      tinted
      title="The pages all three cite are comparison pages"
      chart={
        <ChartCard title="Pages shared between each assistant’s top 25">
          <TopPageOverlap />
        </ChartCard>
      }
    >
      <p>
        We compared each assistant&rsquo;s 25 most-cited pages. Only 2 pages
        made all three lists, and both were comparison listicles.
      </p>
      <p>
        Comparison pages also led each list: 14 of Google AI Overviews&rsquo;
        top 25, 11 of Perplexity&rsquo;s and 6 of ChatGPT&rsquo;s. That matches{' '}
        <Link
          href="/aeo-findings/which-content-gets-cited-by-ai"
          className="text-secondary hover:text-primary font-medium underline decoration-[#916c7c]/40 underline-offset-4"
        >
          our first study
        </Link>
        , where comparison pages earned 61% of AI citations.
      </p>
    </Finding>

    <HowTo
      title="Check where each assistant finds you"
      steps={[
        {
          title: 'Run the same questions',
          text: 'Ask ChatGPT, Perplexity and Google the same 20 to 50 buyer questions, or track them with a tool such as Scrunch or Ahrefs Brand Radar.',
        },
        {
          title: 'Compare the sources',
          text: 'List the websites and pages each assistant cites. Note which ones only one assistant uses.',
        },
        {
          title: 'Fill the gaps',
          text: 'Comparison pages for all three, community threads and videos for Google, and a clear homepage for ChatGPT.',
        },
      ]}
      caveat="Your mix will look different, because your category and competitors shape what each assistant cites. Use this study to decide where to look first."
    />

    <Methodology
      aside={
        <ChartCard title="The data behind each assistant">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className={TH}>Assistant</th>
                <th className={`${TH} pl-3 text-right`}>Answers</th>
                <th className={`${TH} pl-3 text-right`}>Citations</th>
                <th className={`${TH} pl-3 text-right`}>Websites</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {assistants.map((a) => (
                <tr key={a.name}>
                  <td className={TD}>{a.name}</td>
                  <td className={NUM}>{a.answers}</td>
                  <td className={NUM}>{a.citations}</td>
                  <td className={NUM}>{a.sites}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ChartCard>
      }
    >
      <p>
        We tracked 71 non-branded buyer questions between 31 August and 29
        November 2026, the same questions as our first study. We started with 39
        and added the rest in October and November. Each question ran in all
        three assistants, giving 4,859 answers.
      </p>
      <p>
        The data comes from Scrunch, which logs every source an assistant cites.
        A website counts as cited by an assistant if that assistant cited it at
        least once.
      </p>
      <p>
        Community sites are those where users post the content: Reddit, YouTube,
        LinkedIn, Quora, Medium, DEV, daily.dev, GitHub and similar. For page
        types, we read each assistant&rsquo;s most-cited pages, ranked by the
        number of answers that cited them.
      </p>
    </Methodology>

    <Takeaways
      items={[
        'The three assistants mostly cite different websites, so treat each one as its own channel.',
        'Google AI Overviews draws on Reddit, YouTube and other community sites far more than the others.',
        'ChatGPT often cites company homepages, so yours needs to explain what you do.',
        'Comparison pages are the one format all three assistants cite.',
      ]}
      ctaText="We’ll track your buyer questions in each assistant and show where you’re missing."
    />
  </ArticleShell>
)

export default DifferentPagesPage
