import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "agentic-commerce-2026-checkout-shake-out",
  headline: "Agentic commerce in 2026: OpenAI steps back from Instant Checkout as Shopify and Google build the rails",
  subtitle:
    "A year after ChatGPT's in-chat checkout launched, OpenAI has refocused on discovery while Google's Universal Commerce Protocol and Shopify's agent tools take on the transaction layer.",
  metaTitle: "Agentic commerce 2026: who now owns the AI checkout",
  metaDescription:
    "OpenAI scaled back Instant Checkout in March 2026 while Google and Shopify expanded agent checkout. What changed, and what merchants should prepare now.",
  category: "ecommerce-growth",
  tags: ["agentic-commerce", "ecommerce-platforms", "structured-data", "payments"],
  format: "analysis",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "developing",
    checkedOn: "2026-12-10",
    note: "Agent checkout features are rolling out platform by platform and mostly in the US. Fees, eligibility and settings may have changed since the sources were published.",
  },
  takeaways: [
    "OpenAI said on 24 March 2026 that merchants can use their own checkout in ChatGPT while it concentrates on product discovery through the Agentic Commerce Protocol.",
    "Google's Universal Commerce Protocol, announced on 11 January 2026 and co-developed with Shopify, Etsy, Wayfair, Target and Walmart, powers checkout for eligible US listings in AI Mode and Gemini.",
    "Shopify's Fall '26 Edition says its connectors now work with nine AI agents, and in September 2026 it gave browser agents WebMCP tools for checkout.",
    "For most merchants the practical job is the same whichever protocol wins: accurate, complete product data and a checkout an agent can complete.",
  ],
  intro: [
    "The first version of agent-led shopping has been rewritten within a year. On 29 September 2025 OpenAI launched Instant Checkout, letting US ChatGPT users buy from US Etsy sellers without leaving the chat, built on the Agentic Commerce Protocol (ACP) it co-developed with Stripe. On 24 March 2026 OpenAI said that first version \"did not offer the level of flexibility that we aspire to provide\" and that merchants could now use their own checkout experiences.",
    "That retreat did not end agentic commerce. It shifted the contest from a single checkout button inside one chatbot to the plumbing underneath: product catalogues, open protocols and checkouts that software agents can operate. Google and Shopify have moved fastest on that layer, and their announcements matter for any business that sells online.",
  ],
  body: [
    { type: "h2", text: "What changed between September 2025 and October 2026" },
    {
      type: "p",
      text: "The sequence below is drawn from each company's own announcement. Dates are when the organisation published, not when features reached every merchant.",
    },
    {
      type: "table",
      caption: "Key agentic commerce announcements, as published by each organisation",
      head: ["Date", "Organisation", "What was announced"],
      rows: [
        ["29 Sep 2025", "OpenAI and Stripe", "Instant Checkout in ChatGPT for US Etsy sellers, single-item purchases only, built on the open-sourced Agentic Commerce Protocol"],
        ["10 Dec 2025", "Shopify", "Agentic Storefronts, syndicating merchant products via Shopify Catalog to ChatGPT, Perplexity and Microsoft Copilot"],
        ["11 Jan 2026", "Google", "Universal Commerce Protocol (UCP), with checkout coming to eligible US product listings in AI Mode and the Gemini app"],
        ["24 Mar 2026", "OpenAI", "ACP extended to product discovery; merchants may use their own checkout; Walmart app inside ChatGPT"],
        ["28 Sep 2026", "Shopify", "WebMCP tools letting browser agents read and update checkouts in the buyer's own session"],
        ["28 Oct 2026", "Shopify", "Fall '26 Edition: connectors for nine agents, Shop Pay inside personal AI agents, multi-merchant Universal Checkout in the Shop app"],
      ],
    },
    { type: "h2", text: "Why OpenAI changed course" },
    {
      type: "p",
      text: "OpenAI's [March 2026 post](https://openai.com/index/powering-product-discovery-in-chatgpt/) gives only a short reason, the lack of flexibility. [CNBC's report](https://www.cnbc.com/2026/03/24/openai-revamps-shopping-experience-in-chatgpt-after-instant-checkout.html) cited analysts who said OpenAI underestimated how hard transactions are to enable, struggled to onboard merchants, did not always have accurate product data, and could not support multi-item carts or loyalty memberships.",
    },
    {
      type: "p",
      text: "What replaced it is a discovery-first model. Merchants share product feeds and promotions so their catalogues are represented in ChatGPT, and OpenAI named Target, Sephora, Nordstrom, Lowe's, Best Buy, The Home Depot and Wayfair as having integrated with ACP for discovery. Larger retailers can go further with an in-ChatGPT app: Walmart's supports account linking, loyalty and Walmart payments.",
    },
    {
      type: "callout",
      tone: "note",
      title: "Read the retreat carefully",
      text: "OpenAI did not abandon ACP. It widened the protocol's role from checkout to discovery. What it gave up, for now, was insisting that the purchase itself happen in its own checkout.",
    },
    { type: "h2", text: "Two protocols, one job for merchants" },
    {
      type: "p",
      text: "Two open standards now dominate the conversation. Their sponsors differ, but the work they ask of a merchant overlaps heavily.",
    },
    {
      type: "compare",
      title: "ACP and UCP at a glance (as of their sponsors' latest announcements)",
      left: {
        label: "Agentic Commerce Protocol (ACP)",
        items: [
          "Co-developed by OpenAI and Stripe; open-sourced in September 2025",
          "Now positioned by OpenAI as the connective layer for discovery in ChatGPT",
          "Feeds can arrive via third parties such as Salesforce and Stripe",
        ],
      },
      right: {
        label: "Universal Commerce Protocol (UCP)",
        items: [
          "Co-developed by Google with Shopify, Etsy, Wayfair, Target and Walmart",
          "Google says more than 20 others endorse it, including Adyen, American Express, Best Buy and Visa",
          "Described as compatible with Agent2Agent, AP2 and MCP",
        ],
      },
    },
    {
      type: "p",
      text: "Google's [UCP announcement](https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms) also promised dozens of new Merchant Center attributes for conversational shopping, with payment through Google Pay and PayPal support to follow. Shopify, meanwhile, is hedging across every surface. Its [Fall '26 Edition](https://www.shopify.com/news/fall-26-edition-merchant) says ChatGPT, Copilot, Meta and other agents draw product information from Shopify Catalog, and that agents asking Shopify about a store only receive facts the merchant has published.",
    },
    { type: "h2", text: "What merchants should do now" },
    {
      type: "steps",
      title: "A preparation checklist for agent-led shopping",
      items: [
        { title: "Audit product data", text: "Titles, variants, prices, stock, shipping and returns must be complete and consistent across your feed, your site and your marketplace listings. Agents compare, and gaps cost you inclusion." },
        { title: "Mark up product pages", text: "Keep Product and Offer structured data accurate. Our [structured data guide](/blog/structured-data-guide) explains the essentials, and the [schema generator](/tools/schema-generator) helps check the markup." },
        { title: "Review platform settings", text: "On Shopify, Agentic Storefronts let you switch each AI platform on or off, so check which ones are active. On Google, review Merchant Center for new attributes and checkout eligibility." },
        { title: "Test your checkout with an agent in mind", text: "Pop-ups, forced account creation and unusual field layouts are friction for software as well as people. Shopify's WebMCP tools hand control back to the buyer for steps such as 3D Secure." },
        { title: "Plan measurement", text: "Agent-referred orders may arrive through in-app browsers or partner checkouts. Agree how you will tag and report them before volume grows." },
      ],
    },
    {
      type: "p",
      text: "If your catalogue is large or spread across channels, this is the kind of groundwork our [ecommerce team](/services/ecommerce) handles, and the [ecommerce SEO guide](/blog/ecommerce-seo-guide) covers the product-page foundations that serve search engines and agents alike.",
    },
    { type: "h2", text: "What is still uncertain" },
    {
      type: "ul",
      items: [
        "**Fees.** OpenAI said in September 2025 that merchants paid a small fee on completed Instant Checkout purchases. Its March 2026 post does not mention fees for the discovery model.",
        "**Geography.** Google's UCP checkout applies to eligible US retailers, and Instant Checkout launched for US users. UK and EU merchants should not assume equivalent features are live for them.",
        "**Performance data.** None of the primary announcements we reviewed published conversion rates or order volumes for agent-completed purchases.",
        "**Which standard wins.** Large retailers appear on both ACP and UCP partner lists, so for now merchants are being asked to support several routes rather than choose one.",
      ],
    },
  ],
  faqs: [
    {
      question: "Is Instant Checkout in ChatGPT gone?",
      answer:
        "OpenAI said in March 2026 that merchants can use their own checkout experiences while it focuses on discovery. It did not publish a shutdown notice in the post we reviewed, so treat the feature as de-emphasised rather than formally retired, and check OpenAI's merchant pages for current status.",
    },
    {
      question: "Do small merchants need to implement ACP or UCP themselves?",
      answer:
        "Usually not directly. Platforms such as Shopify syndicate catalogues and handle protocol connections on the merchant's behalf. Your responsibility is the quality of the product data and the checkout those connections expose.",
    },
  ],
  sources: [
    { title: "Buy it in ChatGPT: Instant Checkout and the Agentic Commerce Protocol", publisher: "OpenAI", url: "https://openai.com/index/buy-it-in-chatgpt/", date: "2025-09-29", kind: "primary" },
    { title: "Powering product discovery in ChatGPT", publisher: "OpenAI", url: "https://openai.com/index/powering-product-discovery-in-chatgpt/", date: "2026-03-24", kind: "primary" },
    { title: "New tech and tools for retailers to succeed in an agentic shopping era", publisher: "Google", url: "https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms", date: "2026-01-11", kind: "primary" },
    { title: "Winter '26 Edition: Agentic Storefronts", publisher: "Shopify", url: "https://www.shopify.com/news/winter-26-edition-agentic-storefronts", date: "2025-12-10", kind: "primary" },
    { title: "WebMCP support for checkout", publisher: "Shopify Developer Changelog", url: "https://shopify.dev/changelog/posts/webmcp-support-for-checkout.md", date: "2026-09-28", kind: "primary" },
    { title: "Shopify Fall '26 Edition", publisher: "Shopify", url: "https://www.shopify.com/news/fall-26-edition-merchant", date: "2026-10-28", kind: "primary" },
    { title: "OpenAI revamps shopping experience in ChatGPT after struggling with Instant Checkout offering", publisher: "CNBC", url: "https://www.cnbc.com/2026/03/24/openai-revamps-shopping-experience-in-chatgpt-after-instant-checkout.html", date: "2026-03-24", kind: "secondary" },
  ],
  relatedPulse: ["online-share-of-retail-q3-2026", "us-de-minimis-suspension-rules-2026"],
  relatedBlog: ["ecommerce-seo-guide", "structured-data-guide", "preparing-website-for-ai-search"],
  services: ["ecommerce", "seo"],
  tools: ["schema-generator"],
};
