// DevTool Content Weekly issues, taken from the sent Mailchimp emails.
// Newest first. Add each new issue at the top and drop the oldest past issue
// once the grid passes six cards.

export type PastIssue = {
  number: number
  date: string
  stories: number
  stat: string
  statCaption: string
  headlines: string[]
}

export const pastIssues: PastIssue[] = [
  {
    number: 6,
    date: 'Nov 26, 2026',
    stories: 5,
    stat: '51.8%',
    statCaption: 'of AI Overviews show their first link in the top third',
    headlines: [
      'Why AI answer links are sinking',
      'What Google plans for December',
      'Who AWS now writes ads for',
      'What 70% of engineers admit',
    ],
  },
  {
    number: 5,
    date: 'Nov 19, 2026',
    stories: 5,
    stat: '43%',
    statCaption: 'of developers catch up on AI news on YouTube',
    headlines: [
      '43% of devs get AI news on YouTube',
      'AI Mode switched to a new model',
      'AI found brands 37% but picked 12%',
      'How our articles won 3.5x AI citations',
    ],
  },
  {
    number: 4,
    date: 'Nov 12, 2026',
    stories: 4,
    stat: '1.2B',
    statCaption: 'people use ChatGPT each week, according to OpenAI',
    headlines: [
      'ChatGPT now shows your mentions',
      "Google's new core update is live",
      'AI Overviews cite YouTube most',
      'How Status Hero grew its blog 211%',
    ],
  },
  {
    number: 3,
    date: 'Nov 6, 2026',
    stories: 5,
    stat: '20%',
    statCaption: "ChatGPT's search volume as a share of Google's",
    headlines: [
      'ChatGPT is 20% of Google search',
      'Where developers lose time',
      'Google adds more AI Mode ads',
      'Case study: 4x blog traffic',
    ],
  },
  {
    number: 2,
    date: 'Oct 30, 2026',
    stories: 4,
    stat: '40%+',
    statCaption: "of GitHub pull requests started with an agent's draft",
    headlines: [
      'Agents now start 40% of PRs',
      'Copilot joins GitHub Enterprise',
      'How ChatGPT picks its ads',
      'Case study: 346% more visitors',
    ],
  },
  {
    number: 1,
    date: 'Oct 27, 2026',
    stories: 5,
    stat: '70%',
    statCaption: 'of developers now ask AI when they need an answer',
    headlines: [
      'Developers now ask AI first',
      'Google adds links to AI answers',
      'ChatGPT vs. Google rankings',
      'Case study: 20–45% CTR',
    ],
  },
]

// The latest issue, shown in full on the page
export const latestIssue = {
  number: 7,
  date: 'Dec 3, 2026',
  headlines: [
    'Search Console now shows AI clicks',
    'What AI says about your brand',
    '39% of devs pick AI over a raise',
    'Why AWS calls agents superusers',
  ],
  intro: [
    "Since AI Overviews launched, Search Console has mixed their clicks in with everything else, so we couldn't tell whether they sent anyone to our sites. That changed on Tuesday. Search Console now shows how many clicks your site gets from AI Overviews and AI Mode, so you can answer that question with your own data.",
    "I'm also covering why Google's AI Overviews for brand searches don't always flatter the brand, a survey showing many developers would take unlimited AI access over a raise, and AWS calling AI agents the new superusers at re:Invent, its yearly conference.",
  ],
  resource: {
    before: "If you're setting your 2027 budget, our ",
    text: '2026 Developer Marketing Survey',
    href: '/2026-developer-marketing-survey',
    after:
      " shows where technical marketing teams are spending and what they're testing.",
  },
  stat: '50%',
  statCaption:
    'of sites with daily AI impressions get a higher CTR from AI answers than from Search overall, Google says',
  stories: [
    {
      category: 'Measurement',
      title: 'Search Console Now Shows AI Clicks',
      body: "Search Console now shows clicks and click-through rate from AI Overviews and AI Mode, next to the impressions it already reported. Google is also starting to roll out AI query groups, which sort the queries you appear for by topic, and an impression share card that shows how often AI answers on each topic link to your site. Google says half of sites with daily AI impressions get a higher click-through rate from AI features than from Search overall, but early reports from SEOs are mixed, so check your own numbers before you trust anyone's average.",
      link: {
        text: "Read Google's post",
        href: 'https://developers.google.com/search/blog/2026/12/search-generative-ai-insights',
      },
    },
    {
      category: 'AI visibility',
      title: "What Google's AI Says About Your Brand",
      body: "Google now shows AI Overviews for many brand-name searches, often on the right side of the results, and Search Engine Roundtable's Barry Schwartz pointed out that they don't always say positive things about the brand. That summary can be the first thing a prospect reads about you. Search your company and product names this week, read what the AI Overview says and which pages it cites, and fix anything outdated on your own site first.",
      link: {
        text: 'Read the post',
        href: 'https://www.seroundtable.com/google-ai-overviews-reputation-management-42635.html',
      },
    },
    {
      category: 'Developer behavior',
      title: '39% of Devs Would Take AI Over a Raise',
      body: 'BairesDev, a software development company, surveyed 1,194 developers in 55 countries for its quarterly Dev Barometer. 39% said they would choose unlimited access to their favorite AI tool over a 10% raise in 2027, and 6 in 10 paid for AI tools they used at work out of their own pocket in the past year. When developers buy their own tools, a free tier and docs that get them started without a sales call matter more.',
      link: {
        text: 'Read the survey',
        href: 'https://www.globenewswire.com/news-release/2026/12/01/3412993/0/en/nearly-4-in-10-developers-would-choose-unlimited-ai-access-over-a-10-raise-in-2027-bairesdev-survey-finds.html',
      },
    },
    {
      category: 'DevTool GTM',
      title: 'AWS Calls AI Agents the New Superusers',
      body: "At this week's re:Invent, AWS's yearly conference in Las Vegas, CEO Matt Garman called AI agents the new superusers of AWS services. In AWS Marketplace, an agent can now recommend software and services based on a buyer's use case, and AI agents can buy select products on their own within spending limits the customer sets. If you sell through AWS Marketplace, make sure your listing clearly explains what your product does, who it's for and what it costs, because an agent may be the first one to read it.",
      link: {
        text: "Read AWS's post",
        href: 'https://aws.amazon.com/blogs/apn/whats-new-for-aws-partners-at-reinvent-2026/',
      },
    },
  ],
  caseStudy: {
    company: 'Earthly',
    title: 'How Earthly Grew Its Developer Blog',
    stat: '346%',
    statCaption: 'more monthly blog visitors',
    points: ['1,500 visitors every workday', '6% conversion on blog content'],
    href: '/case-studies/earthly',
  },
}
