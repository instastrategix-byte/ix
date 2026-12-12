import type { Article } from "../types";

export const article: Article = {
  slug: "entity-seo-topical-authority",
  title: "Entity SEO and Topical Authority Explained",
  metaTitle: "Entity SEO and Topical Authority: A Practical Guide",
  metaDescription:
    "How search engines understand brands as entities, how to make your organisation unambiguous with consistent facts and sameAs markup, and build topic maps.",
  excerpt:
    "Search systems increasingly reason about things, not keywords. Here is how to make your business a clearly defined entity and earn credibility on the topics you want to be known for.",
  category: "AI Search",
  primaryKeyword: "entity seo",
  relatedKeywords: [
    "what is topical authority in seo",
    "how does google knowledge graph work",
    "sameas schema for organisation",
    "how to build a topic map",
    "how to get a knowledge panel for my business",
    "consistent brand information online",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "An entity is a distinct, identifiable thing — a company, person, product or concept — and search systems try to resolve every mention of your brand to one of them.",
    "The fastest way to become a clear entity is consistency: the same name, description, address and founders everywhere your business appears, tied together with Organization and sameAs markup.",
    "Topical authority is not a single published metric; treat it as a planning model — cover a subject thoroughly, link it coherently and earn references from others in that field.",
    "A topic map built around entities and questions, not just keywords, gives your content plan a structure that both readers and search systems can follow.",
  ],
  intro: [
    "When Google launched its Knowledge Graph in 2012, it summarised the idea in three words: “things, not strings”. Instead of matching the letters in a query, search would try to understand which real-world thing the searcher meant and what was known about it. More than a decade later, that idea sits underneath almost every modern search experience, including AI-generated answers that name, compare and recommend businesses.",
    "For a business, this changes the question from “do we rank for this keyword?” to “does the system know who we are, what we do and why we are credible on this subject?” This article explains what entities are, how search systems connect them, and how to make your organisation unambiguous and authoritative on the topics that matter to you.",
  ],
  body: [
    { type: "h2", text: "Entities: things, not strings" },
    {
      type: "p",
      text: "In Google's [original announcement](https://blog.google/products/search/introducing-knowledge-graph-things-not/), Amit Singhal used the query “taj mahal” to show the problem. It could mean the monument, a Grammy-winning musician, a casino or a local restaurant. Keyword matching cannot tell them apart; an entity model can, because each is a separate node with its own attributes and relationships. At launch, Google said the graph held more than 500 million objects and over 3.5 billion facts about them.",
    },
    {
      type: "answer",
      question: "What is entity SEO?",
      text: "Entity SEO is the practice of making a business, its people, products and topics clearly identifiable to search systems as distinct real-world things, with consistent facts and explicit connections between them. Instead of optimising pages only for keyword strings, you help search engines and AI systems resolve who you are and what you are credible on.",
    },
    {
      type: "p",
      text: "Each entity carries attributes (founding date, location, logo), relationships (founded by, offers, located in) and identifiers that link it to other records. Google's [Knowledge Graph Search API](https://developers.google.com/knowledge-graph) shows the shape of this: results come back as schema.org types with IDs such as `kg:/m/0dl567`, a description and a relevance score.",
    },

    { type: "h2", text: "How search systems connect entities" },
    {
      type: "p",
      text: "Google says its Knowledge Graph draws on a variety of sources that compile factual information, some licensed data and information received directly from content owners, and that knowledge panels are generated automatically when enough information exists on the open web. In other words, no single page or tag defines your entity. It is assembled from the agreement between many signals.",
    },
    {
      type: "flow",
      title: "How a brand mention becomes an entity",
      items: ["Mention found", "Candidate entities", "Facts compared across sources", "Ambiguity resolved", "Entity linked to topics"],
    },
    {
      type: "p",
      text: "This is why contradictions hurt. If your website says you were founded in 2015, your LinkedIn page says 2017 and a directory lists a previous trading name, a system reconciling those records has less confidence that they describe the same thing. The same logic plausibly applies to large language models that learn associations from text: a brand described consistently across many sources is easier to recall accurately than one described in five different ways. That last point is a reasoned hypothesis rather than a documented platform rule, but it is low-cost to act on.",
    },

    { type: "h2", text: "Make your organisation unambiguous" },
    {
      type: "p",
      text: "Start with the facts you control, then make them machine-readable, then make sure the rest of the web agrees.",
    },
    {
      type: "steps",
      title: "Entity clean-up in four passes",
      items: [
        { title: "Write a canonical fact sheet", text: "One internal document with your legal name, trading name, one-sentence description, founding date, founders, address, phone, services and official profile URLs. Every future listing copies from it." },
        { title: "Publish a definitive About page", text: "State those facts in plain prose on one page: who you are, what you do, where, since when and who runs the business. This is the page other sources and systems can treat as authoritative." },
        { title: "Add Organization markup", text: "Mark up the homepage or About page with Organization (or a specific subtype) including name, legalName, url, logo, address and sameAs." },
        { title: "Reconcile external profiles", text: "Update Business Profile, LinkedIn, social accounts, industry directories and partner pages so names, descriptions and addresses match the fact sheet." },
      ],
    },
    { type: "h3", text: "Using sameAs properly" },
    {
      type: "p",
      text: "Schema.org defines [sameAs](https://schema.org/sameAs) as the URL of a reference page that unambiguously indicates the item's identity. Google's [Organization documentation](https://developers.google.com/search/docs/appearance/structured-data/organization) describes it as pages on other websites with additional information about your organisation, such as social or review profiles. Use it to point to profiles you genuinely own or that are definitively about you — your LinkedIn company page, Crunchbase record, Wikidata item if one exists — not to every page that mentions you.",
    },
    {
      type: "p",
      text: "The same documentation lists identifiers such as `vatID`, `leiCode`, `duns` and `iso6523Code`, which help distinguish your company from similarly named ones. If you have a registered identifier, include it. To set your preferred brand name in results, Google also recommends [WebSite structured data](https://developers.google.com/search/docs/appearance/site-names) on the homepage, with the name used consistently across the page. Our [schema generator](/tools/schema-generator) produces both blocks, and our [structured data guide](/blog/structured-data-guide) explains validation.",
    },
    {
      type: "callout",
      tone: "note",
      title: "Knowledge panels",
      text: "You cannot create a knowledge panel by adding markup. Google generates them automatically; if one appears for your business or for you as a person, Google lets the subject or an official representative claim it and suggest changes.",
    },

    { type: "h2", text: "What topical authority really means" },
    {
      type: "p",
      text: "“Topical authority” is used loosely in SEO, so it helps to be precise. Google has described a specific system called [topic authority](https://developers.google.com/search/blog/2023/05/understanding-news-topic-authority) for news, which looks at how notable a source is for a topic or location, how often its original reporting is cited by others, and its reputation, such as professional recognition. Google has not published an equivalent score for business websites.",
    },
    {
      type: "p",
      text: "Those news signals are still a useful model for everyone else, because they describe what expertise looks like from the outside: sustained focus on a subject, original contribution that others reference, and recognition from credible peers. In practice, a site earns that perception through three things working together.",
    },
    {
      type: "table",
      caption: "The three components of topical authority (a working model)",
      head: ["Component", "What it looks like", "How to check it"],
      rows: [
        ["Coverage", "Your site answers the core questions in a subject, not just the high-volume ones", "Compare your pages to a topic map of the subject's subtopics and questions."],
        ["Coherence", "Pages on a topic link to each other and to a clear hub page", "Crawl the cluster and confirm every page is reachable from the hub within two clicks."],
        ["Corroboration", "Others cite, quote or link to you on that subject", "Review referring domains and brand mentions for topical relevance, not just volume."],
      ],
    },

    { type: "h2", text: "Building a topic map around entities" },
    {
      type: "p",
      text: "A topic map turns that model into a content plan. Rather than starting from a keyword export, start from the entities your customers care about and the relationships between them.",
    },
    {
      type: "ol",
      items: [
        "List the core entities in your field: the services you sell, the problems they solve, the tools, standards and regulations involved.",
        "For each, list the questions buyers ask at each stage — definitions, comparisons, costs, how-to, risks.",
        "Group questions into clusters with one hub page and supporting articles, using a tool such as our [keyword cluster builder](/tools/keyword-cluster-builder) to check overlap.",
        "Mark gaps where you have no page and duplicates where two pages answer the same question.",
        "Plan internal links so every supporting page links to its hub and to closely related neighbours.",
      ],
    },
    {
      type: "p",
      text: "Hypothetical example: a commercial cleaning company in Leeds might choose “office cleaning” as a hub, with supporting pages on cleaning frequency for different office sizes, COSHH obligations, pricing models and what a cleaning specification should include. Each page names the same entities consistently and links back to the hub. The result is a site that demonstrably covers the subject rather than a page that repeats a keyword. Our guides to [SEO content strategy](/blog/seo-content-strategy) and [website architecture and internal linking](/blog/website-architecture-internal-linking) go deeper on execution.",
    },

    { type: "h2", text: "Signals beyond your own website" },
    {
      type: "p",
      text: "Corroboration is the component you cannot fully control, and it is the one most likely to separate you from competitors with similar content. Useful sources of it include industry association listings, conference speaker pages, podcast appearances, original data that journalists cite, and partner or supplier case pages. Each should describe your business in words that match your fact sheet. For how these mentions translate into visibility in AI answers specifically, see our guide to [improving visibility in AI search](/blog/ai-search-visibility).",
    },
  ],
  faqs: [
    {
      question: "Is entity SEO different from regular SEO?",
      answer:
        "It is a lens on the same work rather than a separate discipline. Technical health, useful content and links still matter; entity SEO adds deliberate attention to consistent facts, explicit identity markup and topical structure so systems can resolve who you are.",
    },
    {
      question: "How long does it take to build topical authority?",
      answer:
        "There is no fixed timeline, because it depends on how competitive the subject is and how much credible coverage you already have. Plan in quarters, not weeks, and measure progress by how many priority subtopics you rank or are cited for.",
    },
    {
      question: "Do I need a Wikipedia page to be an entity?",
      answer:
        "No. Google says its Knowledge Graph draws on many sources, and Wikipedia applies its own inclusion criteria that a business cannot control. Focus on consistent profiles you control, accurate directory listings and genuine third-party coverage.",
    },
    {
      question: "Can I create my own knowledge panel?",
      answer:
        "No. Google generates knowledge panels automatically when enough information exists. If one appears, the subject or an official representative can claim it and suggest corrections.",
    },
  ],
  conclusion: [
    "Entity SEO rewards discipline more than cleverness. Decide what is true about your business, say it the same way everywhere, mark it up on the pages you own, and build content that covers your subject thoroughly enough that others start referencing it. That combination makes you easier for both search engines and AI systems to identify and trust.",
    "If you would like help auditing your entity signals and building a topic map, our [SEO team](/services/seo) runs this as part of every strategy, and our [branding team](/services/branding) can tighten the positioning those facts describe.",
  ],
  sources: [
    { title: "Introducing the Knowledge Graph: things, not strings", publisher: "Google", url: "https://blog.google/products/search/introducing-knowledge-graph-things-not/", date: "2012-05-16" },
    { title: "How Google's Knowledge Graph works", publisher: "Google Knowledge Panel Help", url: "https://support.google.com/knowledgepanel/answer/9787176" },
    { title: "Knowledge Graph Search API", publisher: "Google for Developers", url: "https://developers.google.com/knowledge-graph" },
    { title: "Organization structured data", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/structured-data/organization" },
    { title: "sameAs", publisher: "Schema.org", url: "https://schema.org/sameAs" },
    { title: "Provide a site name to Google Search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/appearance/site-names" },
    { title: "Understanding news topic authority", publisher: "Google Search Central Blog", url: "https://developers.google.com/search/blog/2023/05/understanding-news-topic-authority", date: "2023-05-23" },
  ],
  related: ["structured-data-guide", "seo-content-strategy", "website-architecture-internal-linking", "ai-search-visibility"],
  services: ["seo", "branding"],
  tools: ["schema-generator", "keyword-cluster-builder"],
};
