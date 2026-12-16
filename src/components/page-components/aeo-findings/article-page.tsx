import {
  AssistantShare,
  ChartCard,
  FrameworkCards,
  OneVsAll,
  QuestionColumns,
  ShareStack,
} from './charts/study-charts'
import type { AeoArticle } from './data'
import {
  ArticleHero,
  ArticleShell,
  BrowserCard,
  Finding,
  HowTo,
  InfoBox,
  KeyFindings,
  Methodology,
  Note,
  Takeaways,
} from './layout'

// AEO Findings 01: which type of content AI assistants cite

const keyFindings = [
  {
    id: 'finding-1',
    value: '61%',
    text: 'of AI citations went to comparison pages',
  },
  {
    id: 'finding-2',
    value: '55%',
    text: 'of all citations went to the one page that best fit the question',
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
    title: 'Best Agentic AI Platforms',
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

const AeoArticlePage = ({ article }: { article: AeoArticle }) => (
  <ArticleShell>
    <ArticleHero
      article={article}
      summary="We asked ChatGPT, Perplexity, Google AI Overviews and Claude the same 71 buyer questions about developer marketing, then sorted every page they cited by funnel stage."
      visual={
        <figure>
          <div className="space-y-3">
            {examples.map((e) => (
              <BrowserCard key={e.url} url={e.url} tag={e.type}>
                <p className="font-code text-lg leading-snug font-semibold text-gray-900 sm:text-xl">
                  {e.title}
                </p>
                <p className="mt-1 text-sm text-gray-500">{e.line}</p>
              </BrowserCard>
            ))}
          </div>
          <figcaption className="mt-4 text-sm text-white/75">
            The kind of comparison pages AI cites, written for a devtool or AI
            platform.
          </figcaption>
        </figure>
      }
    />

    <KeyFindings items={keyFindings} />

    <Finding
      id="finding-1"
      n={1}
      insight="Comparison pages give you more AI visibility per page than any other type."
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
      insight="AI rewards the page that fits the question best. Write each comparison page for one specific question your buyers ask."
      tinted
      title="AI picks one winner: the page that best fits the question"
      chart={
        <ChartCard title="AI citations: one page vs 16 pages">
          <OneVsAll />
        </ChartCard>
      }
    >
      <p>
        One comparison page was cited in 267 AI answers. That&rsquo;s 55% of
        every citation in the study, and more than all 16 thought leadership
        pages combined (147).
      </p>
      <p>
        The other six comparison pages averaged about 5 citations each. That
        doesn&rsquo;t mean they were badly written. The top page matched the
        buyer questions almost word for word, for the exact audience asking. The
        others were broader, or covered side topics buyers rarely asked about.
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
      <InfoBox
        title="Shortlisting questions a devtool or AI platform’s buyers ask"
        subtitle="With the type of comparison page that answers each"
      >
        <ul className="divide-y divide-gray-100">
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
      </InfoBox>
    </Finding>

    <HowTo
      title="Check which of your pages AI cites"
      steps={[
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
      ]}
      caveat="Your split will look different, because your category, competitors and existing pages all affect what AI cites. Use this study to decide what to write first."
    />

    <Methodology
      aside={
        <ChartCard
          title="The three funnel stages"
          footer="Framework: Draft.dev content funnel"
        >
          <FrameworkCards />
        </ChartCard>
      }
    >
      <p>
        We tracked 71 non-branded buyer questions about developer marketing
        between 31 August and 29 November 2026. We started with 39 and added the
        rest in October and November. Each ran in ChatGPT, Perplexity, Google AI
        Overviews and Claude, giving 6,559 answers.
      </p>
      <p>
        A citation is one answer linking to a page as a source. In total, 27
        pages were cited at least once, for 485 citations. We sorted each into
        one of three funnel stages and left out service pages, homepages and
        pages that fit no single stage.
      </p>
      <p>
        The data comes from Scrunch, which logs every source an assistant cites.
        Of the 6,559 answers, 1,294 (20%) cited at least one of the 27 pages.
      </p>
    </Methodology>

    <Takeaways
      items={[
        'Comparison pages earn the most AI citations, more than twice their share of pages.',
        'One comparison page that fits the question can out-earn a whole library of thought leadership.',
        'Every assistant that cited pages sent at least half its citations to comparison pages.',
        'Measure your own split before you plan new content.',
      ]}
      ctaText="We’ll map your buyer questions, track the citations and show where comparison pages would win."
    />
  </ArticleShell>
)

export default AeoArticlePage
