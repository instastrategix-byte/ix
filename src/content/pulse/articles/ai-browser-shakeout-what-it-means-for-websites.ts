import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "ai-browser-shakeout-what-it-means-for-websites",
  headline: "OpenAI Retires Atlas as Chrome and Comet Push On: What the AI Browser Shake-Out Means for Websites",
  subtitle:
    "In 2026 OpenAI folded its standalone browser into a desktop app, Google put an agent inside Chrome, and a US appeals court ruled on Perplexity's shopping assistant. Here is what changed for site owners.",
  metaTitle: "AI Browsers in 2026: Atlas Retired, Chrome Agents",
  metaDescription:
    "OpenAI has retired ChatGPT Atlas, Gemini in Chrome gained auto browse and Comet won an appeal against Amazon. What the AI browser shake-out means for websites.",
  category: "technology-software",
  tags: ["ai-browsers", "browsers", "measurement", "agentic-commerce"],
  format: "analysis",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "developing",
    checkedOn: "2026-12-10",
    note: "Product availability changes quickly in this market, and Amazon v. Perplexity was remanded to the district court for further proceedings. Facts are as of December 2026.",
  },
  takeaways: [
    "OpenAI launched ChatGPT Atlas on macOS in October 2025 and announced on 9 July 2026 that it would sunset the standalone browser; its help centre now lists Atlas as retired.",
    "Agentic browsing has not gone away: it now lives inside the browsers and apps people already use, including Gemini in Chrome's auto browse preview and OpenAI's desktop app.",
    "A Ninth Circuit ruling on 4 August 2026 lifted an injunction that had blocked Perplexity's Comet assistant from Amazon, treating the assistant as the user's tool.",
    "For site owners, the practical work is the same whichever browser wins: clear, machine-readable pages, robust forms and checkout, and analytics that can cope with assisted visits.",
  ],
  intro: [
    "A year ago the story was a race to launch AI browsers. In 2026 it became a sorting-out. OpenAI said on 9 July 2026 that it would begin sunsetting ChatGPT Atlas, the browser it launched in October 2025, and its help centre now states that Atlas has been retired and no longer receives updates.",
    "At the same time, Google built an agent into Chrome itself, Perplexity kept Comet free, and a US appeals court issued the first significant ruling on whether a website can block a user's AI assistant under computer misuse law. The browser brand matters less than where the agent now sits, and that is the part website owners need to plan for.",
  ],
  body: [
    { type: "h2", text: "A timeline of the AI browser market since mid-2025" },
    {
      type: "table",
      caption: "Key dated developments, from the companies' own announcements unless noted",
      head: ["Date", "Development", "Source"],
      rows: [
        ["9 July 2025", "Perplexity releases Comet in limited release", "Perplexity"],
        ["2 October 2025", "Comet made free to download for everyone", "Perplexity"],
        ["21 October 2025", "OpenAI launches ChatGPT Atlas on macOS; agent mode in preview for Plus, Pro and Business", "OpenAI"],
        ["28 January 2026", "Gemini in Chrome adds a side panel and an auto browse preview in the US", "Google"],
        ["9 July 2026", "OpenAI adds a built-in browser to its desktop app and says it will sunset Atlas", "OpenAI"],
        ["4 August 2026", "Ninth Circuit vacates the injunction barring Comet's assistant from Amazon", "Court reporting"],
      ],
    },

    { type: "h2", text: "Why Atlas was retired, and what replaced it" },
    {
      type: "p",
      text: "When OpenAI [introduced ChatGPT Atlas](https://openai.com/index/introducing-chatgpt-atlas/) on 21 October 2025, it launched on macOS only, with Windows, iOS and Android described as coming soon. In its [9 July 2026 announcement](https://openai.com/index/chatgpt-for-your-most-ambitious-work) OpenAI said its desktop app for Windows and Mac now includes a built-in browser, that its Chrome extension would let ChatGPT work in Chrome's sidebar, and that these capabilities build on lessons from Atlas, which it would begin sunsetting.",
    },
    {
      type: "p",
      text: "OpenAI has not published a detailed reason. [The Next Web reported](https://thenextweb.com/news/openai-chatgpt-atlas-browser-shutdown-superapp) a targeted shutdown date of 9 August 2026. The [Atlas retirement page](https://help.openai.com/en/articles/20001371) tells users that bookmarks, history and signed-in sessions do not transfer automatically, and that data not exported before retirement may not be recoverable.",
    },
    {
      type: "callout",
      tone: "note",
      title: "Our reading",
      text: "The lesson is not that agentic browsing failed. Persuading people to switch browsers is hard, so the agent is moving to where users already are: an existing browser's sidebar or an assistant app that can open web pages for them.",
    },

    { type: "h2", text: "Agents are arriving inside mainstream browsers" },
    {
      type: "p",
      text: "Google's [28 January 2026 Chrome announcement](https://blog.google/products-and-platforms/products/chrome/gemini-3-auto-browse/) moved Gemini into a Chrome side panel for US users on Windows, macOS and Chromebook Plus. Auto browse, which handles multi-step tasks such as filling in forms or adding items to a cart within a budget, began rolling out as a US preview for Google AI Pro and Ultra subscribers. Google said auto browse pauses to ask for confirmation before actions such as making a purchase or posting on social media, and that Chrome will support the Universal Commerce Protocol, an open standard for agentic commerce co-developed with Shopify, Etsy, Wayfair and Target.",
    },
    {
      type: "p",
      text: "Perplexity, meanwhile, made Comet [free to everyone on 2 October 2025](https://perplexity.ai/hub/blog/comet-is-now-available-to-everyone-worldwide), after a limited release that July.",
    },

    { type: "h2", text: "The Amazon ruling and what it signals" },
    {
      type: "p",
      text: "Amazon sought to stop Comet's assistant shopping on Amazon.com and won a preliminary injunction from a federal district court in March 2026. On 4 August 2026 the Ninth Circuit vacated that injunction. According to a [Troutman Pepper analysis](https://www.troutmanprivacy.com/2026/08/ninth-circuit-holds-human-user-not-developer-of-ai-agent-responsible-for-websites-accessed/), the panel found Amazon unlikely to succeed under the US Computer Fraud and Abuse Act and California's equivalent, because the assistant was a tool and the user, not Perplexity, was accessing the site.",
    },
    {
      type: "p",
      text: "The court stressed that it was not setting a new legal regime for agentic AI, and the reasoning leaves contract claims based on a site's terms of use open. Amazon told [Engadget](https://engadget.com/2230471/perplexity-has-successfully-overturned-amazon-injunction-on-its-ai-shopping-bot) it disagreed and was evaluating next steps. The case returns to the district court, so treat this as a signal, not settled law, and note it is a US ruling.",
    },

    { type: "h2", text: "What this means for websites and analytics" },
    {
      type: "compare",
      title: "Two kinds of AI visit to plan for",
      left: {
        label: "Crawlers and fetchers",
        items: ["Identify themselves with a user-agent string", "Can be managed in robots.txt or at the CDN", "Usually show up in server logs, not in analytics"],
      },
      right: {
        label: "Assistants in a user's browser",
        items: ["Act inside a real browser session the user started", "May look like an ordinary visit to your analytics", "Hit forms, carts and logins directly, like a person would"],
      },
    },
    {
      type: "p",
      text: "Our analysis is that the second category is now the one growing fastest, because it rides on browsers people already use. Some practical consequences follow.",
    },
    {
      type: "ul",
      items: [
        "**Make key pages legible to software.** Clear headings, real text rather than text in images, labelled form fields and structured product data help an assistant complete a task correctly. Our guide to [AI search visibility](/blog/ai-search-visibility) covers the content side.",
        "**Check what you allow and block.** Review robots.txt and CDN bot rules deliberately rather than by default; the [robots.txt validator](/tools/robots-txt-validator) is a quick first check.",
        "**Expect noisier engagement data.** If assisted sessions arrive in Chrome, short visits and fast form completions may not mean what they used to. Watch conversion quality, not just volume.",
        "**Do not rely on blocking.** The Amazon ruling suggests that, in the US at least, computer misuse law may not be a dependable route for stopping a user's assistant.",
      ],
    },
    {
      type: "p",
      text: "If you want help reviewing how your site performs for assisted and AI-driven discovery, our [SEO team](/services/seo) includes this in technical audits.",
    },

    { type: "h2", text: "What to watch in 2027" },
    {
      type: "p",
      text: "Watch whether Google extends auto browse beyond its US preview, how the Amazon case proceeds on remand, and whether more retailers adopt protocols such as UCP rather than relying on assistants reading pages built for people. Security is the other open question; we cover the prompt-injection risk in our explainer on [agentic browser security](/digital-pulse/prompt-injection-agentic-browsers-explained).",
    },
  ],
  faqs: [
    {
      question: "Does ChatGPT Atlas still work?",
      answer: "OpenAI's help centre says Atlas has been retired and no longer receives updates. OpenAI points users to its desktop app and its ChatGPT extension for Chrome instead.",
    },
    {
      question: "Can I tell when an AI assistant is using my website?",
      answer: "Not reliably. Crawlers usually identify themselves, but an assistant acting inside a user's own browser session can look like a normal visit. Server logs, unusual interaction patterns and conversion quality are better signals than a single analytics report.",
    },
  ],
  sources: [
    {
      title: "Introducing ChatGPT Atlas",
      publisher: "OpenAI",
      url: "https://openai.com/index/introducing-chatgpt-atlas/",
      date: "2025-10-21",
      kind: "primary",
    },
    {
      title: "ChatGPT for your most ambitious work",
      publisher: "OpenAI",
      url: "https://openai.com/index/chatgpt-for-your-most-ambitious-work",
      date: "2026-07-09",
      kind: "primary",
    },
    {
      title: "ChatGPT Atlas retirement",
      publisher: "OpenAI Help Center",
      url: "https://help.openai.com/en/articles/20001371",
      kind: "primary",
    },
    {
      title: "The new era of browsing: Putting Gemini to work in Chrome",
      publisher: "Google",
      url: "https://blog.google/products-and-platforms/products/chrome/gemini-3-auto-browse/",
      date: "2026-01-28",
      kind: "primary",
    },
    {
      title: "The internet is better on Comet",
      publisher: "Perplexity",
      url: "https://perplexity.ai/hub/blog/comet-is-now-available-to-everyone-worldwide",
      date: "2025-10-02",
      kind: "primary",
    },
    {
      title: "OpenAI is killing its ChatGPT Atlas browser less than a year after launch",
      publisher: "The Next Web",
      url: "https://thenextweb.com/news/openai-chatgpt-atlas-browser-shutdown-superapp",
      date: "2026-07-10",
      kind: "secondary",
    },
    {
      title: "Ninth Circuit Holds Human User, Not Developer of AI Agent, Responsible for Websites Accessed",
      publisher: "Troutman Privacy",
      url: "https://www.troutmanprivacy.com/2026/08/ninth-circuit-holds-human-user-not-developer-of-ai-agent-responsible-for-websites-accessed/",
      date: "2026-08-21",
      kind: "secondary",
    },
    {
      title: "Perplexity has successfully overturned Amazon's injunction on its AI shopping bot",
      publisher: "Engadget",
      url: "https://engadget.com/2230471/perplexity-has-successfully-overturned-amazon-injunction-on-its-ai-shopping-bot",
      date: "2026-08-04",
      kind: "secondary",
    },
  ],
  relatedPulse: ["prompt-injection-agentic-browsers-explained"],
  relatedBlog: ["ai-search-visibility", "measuring-ai-search-visibility", "preparing-website-for-ai-search"],
  services: ["seo", "website-development"],
  tools: ["robots-txt-validator"],
};
