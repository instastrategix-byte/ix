import type { ServiceDetail } from "./types";

export const service: ServiceDetail = {
  slug: "geo-ai-search",
  metaTitle: "GEO & AI Search Optimisation Services",
  metaDescription:
    "Help ChatGPT, Google AI Overviews, Perplexity, Gemini and Copilot find, understand and cite your business, with entity, schema, content and visibility tracking.",
  headline: "Be a source AI search can find, understand and cite",
  standfirst:
    "Entity clarity, structured data, answer-ready content and third-party presence that make your business easier for AI assistants and AI search features to recommend, measured honestly.",
  overview: [
    "More buyers now start research by asking an AI assistant. ChatGPT search, Google AI Overviews and AI Mode, Perplexity, Gemini and Microsoft Copilot summarise an answer and cite a handful of sources. If your business is not among them, you may never know the conversation happened.",
    "Generative engine optimisation (GEO) is the work of becoming one of those sources. Much of it overlaps with good SEO: pages must be crawlable and indexed, content must answer real questions clearly, and your brand needs a credible presence beyond your own website. What changes is emphasis. AI systems extract passages rather than ranking whole pages, lean heavily on consistent facts about entities, and draw on reviews, forums, directories and press as well as your site.",
    "We are careful about what is known and what is not. Google has said there are no special requirements for AI Overviews beyond being indexed and eligible for a snippet. AI assistants change how they choose sources often, and results vary from one query to the next. Some popular tactics, such as llms.txt files, are proposals with no confirmed adoption by the major AI search products; we will implement them if you want, but we will not sell them as a lever.",
    "So our approach is to strengthen the signals that are well supported, track visibility with methods that acknowledge the noise, and report on what we can actually measure, including AI referral traffic and citations across a defined set of prompts.",
  ],
  signals: [
    "You have no idea whether ChatGPT, Perplexity or Google's AI features mention your business.",
    "AI assistants describe your company inaccurately, or recommend competitors for your core services.",
    "Organic clicks are falling on informational queries where AI Overviews now appear.",
    "Your brand details differ across your website, directories, social profiles and review sites.",
    "Your site has little or no structured data and its key pages rely on client-side rendering.",
    "Leadership is asking about AI search and you need a plan grounded in evidence, not hype.",
  ],
  audience: [
    {
      title: "B2B and professional services firms",
      description:
        "Businesses whose buyers ask research questions before shortlisting suppliers, and who need to appear in the answers.",
    },
    {
      title: "Brands with established SEO",
      description:
        "Teams with solid organic foundations who want to extend them to AI search rather than start a separate programme.",
    },
    {
      title: "SaaS and technology companies",
      description:
        "Products that buyers compare through questions like which tool is best for a given job, where AI answers increasingly shape the shortlist.",
    },
    {
      title: "Ecommerce and consumer brands",
      description:
        "Stores whose products are researched through comparison and recommendation queries in AI assistants.",
    },
  ],
  notFor: [
    "Anyone expecting guaranteed mentions in ChatGPT or AI Overviews. No one controls which sources these systems cite, and answers change between runs.",
    "Sites with serious crawl, indexation or content-quality problems. Those need fixing through SEO first, because AI search draws on the same foundations.",
  ],
  deliverables: [
    {
      title: "AI visibility audit",
      description: "A baseline of how AI systems currently see and describe your business.",
      items: [
        "Prompt set built from real buyer questions across your services",
        "Citation and mention sampling across ChatGPT, Perplexity, Gemini, Copilot and Google AI features",
        "Accuracy review of how AI assistants describe your brand",
        "Competitor share-of-voice comparison",
        "AI crawler access review of robots.txt, rendering and blocking",
      ],
    },
    {
      title: "Entities and structured data",
      description: "Clear, consistent facts about who you are, what you offer and how you connect to your topics.",
      items: [
        "Organization, Person, Product and Service schema in JSON-LD",
        "sameAs links connecting your official profiles",
        "Brand facts aligned across directories, profiles and knowledge sources",
        "About, team and author pages that establish expertise",
        "Optional llms.txt file, implemented with its unproven status made clear",
      ],
    },
    {
      title: "Answer-ready content",
      description: "Pages structured so AI systems can extract accurate, self-contained answers.",
      items: [
        "Rewrites of priority pages with answer-first sections",
        "New pages for buyer questions you do not yet cover",
        "Comparison, definition and FAQ content with clear entities",
        "Tables, lists and semantic HTML that make facts easy to lift",
        "Freshness reviews with visible update dates",
      ],
    },
    {
      title: "Off-site presence",
      description: "The third-party sources AI systems draw on when they decide who to mention.",
      items: [
        "Review platform and directory presence plan",
        "Digital PR and expert commentary in relevant publications",
        "Guidance on genuine participation in forums and communities",
        "Unlinked brand mention monitoring",
      ],
    },
    {
      title: "Measurement",
      description: "Tracking that shows direction of travel without overstating precision.",
      items: [
        "AI referral traffic segment in GA4",
        "Monthly prompt tracking for citations and mentions",
        "Search Console review for queries showing AI features",
        "Quarterly visibility report with commentary",
      ],
    },
  ],
  process: [
    {
      title: "Baseline audit",
      timing: "Weeks 1–3",
      description:
        "We build a prompt set from your buyers' real questions, sample answers across the main AI platforms, check crawler access and rendering, and review your entity data and content.",
      outputs: ["AI visibility baseline", "Technical access review", "Entity consistency report"],
    },
    {
      title: "Plan",
      timing: "Weeks 3–4",
      description:
        "We prioritise fixes by likely impact and effort, separating well-supported work from experiments, and agree the prompts and metrics we will track.",
      outputs: ["Prioritised GEO roadmap", "Tracking plan"],
    },
    {
      title: "Foundations",
      timing: "Months 1–2",
      description:
        "We fix crawl and rendering issues, implement structured data, align brand facts across the web and strengthen about and author pages.",
      outputs: ["Schema deployed", "Profiles and directories aligned"],
    },
    {
      title: "Content and presence",
      timing: "Month 2 onwards",
      description:
        "We restructure priority pages, publish content for uncovered questions and work on reviews, PR and community presence.",
      outputs: ["Updated and new pages each month", "Off-site activity log"],
    },
    {
      title: "Track and refine",
      timing: "Every month",
      description:
        "We re-run the prompt set, track AI referral traffic and citations, and adjust the plan as platforms and results change.",
      outputs: ["Monthly visibility report", "Quarterly roadmap refresh"],
    },
  ],
  metrics: [
    { name: "Citation rate across tracked prompts", why: "How often your site is cited for the questions that matter, sampled repeatedly because AI answers vary." },
    { name: "Brand mentions and share of voice", why: "Whether AI assistants name you, and how often compared with competitors, even when they do not link." },
    { name: "AI referral traffic and conversions", why: "Visits and enquiries from chatgpt.com, perplexity.ai, Copilot and similar sources show whether visibility turns into business." },
    { name: "Accuracy of brand descriptions", why: "Being mentioned is only useful if the facts are right. We log errors and track whether they are corrected." },
    { name: "Structured data and entity coverage", why: "Valid schema and consistent brand facts across key sources are inputs we can control and verify." },
  ],
  engagements: [
    {
      name: "AI visibility audit",
      description:
        "A baseline across the main AI platforms, a technical and entity review and a prioritised roadmap your team can act on.",
      timeline: "3–4 weeks",
      bestFor: "Teams who want to understand where they stand before committing to ongoing work.",
    },
    {
      name: "Ongoing GEO programme",
      description:
        "Audit, foundations, content and off-site work with monthly prompt tracking and reporting, run alongside or within your SEO.",
      timeline: "Monthly, with a 6-month initial term",
      bestFor: "Businesses that want AI search visibility managed as a continuing programme.",
    },
    {
      name: "GEO added to ongoing SEO",
      description:
        "AI visibility tracking, entity work and answer-ready content folded into an existing SEO retainer with us.",
      timeline: "Monthly, alongside SEO",
      bestFor: "Current SEO clients who want one joined-up search programme.",
    },
  ],
  stack: [
    "Google Search Console",
    "Google Analytics 4",
    "Bing Webmaster Tools",
    "ChatGPT",
    "Perplexity",
    "Gemini",
    "Microsoft Copilot",
    "Schema.org",
    "Google Rich Results Test",
    "Screaming Frog",
    "Ahrefs",
  ],
  faqs: [
    {
      question: "What is the difference between GEO and SEO?",
      answer:
        "SEO aims to rank pages in search results; GEO aims to be cited or mentioned in AI-generated answers. They share the same foundations, so we treat GEO as an extension of good SEO rather than a replacement, with extra focus on entities, extractable passages and third-party presence.",
    },
    {
      question: "Can you get us into ChatGPT or Google AI Overviews?",
      answer:
        "We can make you a stronger candidate, but nobody can promise inclusion. These systems choose sources per query and change often. What we commit to is doing the well-supported work and measuring visibility honestly over time.",
    },
    {
      question: "Do we need an llms.txt file?",
      answer:
        "It is optional. llms.txt is a proposal, and the major AI search products have not confirmed they use it. It is cheap to add, so we will create one if you want, but we do not treat it as a ranking or citation factor.",
    },
    {
      question: "Should we block AI crawlers?",
      answer:
        "It depends on your goals. Search-focused crawlers such as OAI-SearchBot and PerplexityBot affect whether you can be cited, while training crawlers such as GPTBot or controls such as Google-Extended work differently. We explain each one and help you make a deliberate choice rather than a default.",
    },
    {
      question: "How do you measure AI search visibility?",
      answer:
        "With several imperfect signals together: repeated prompt sampling across platforms, AI referral traffic in analytics, Search Console data and brand mention monitoring. No single tool gives a complete picture, so we report trends with their limitations stated.",
    },
    {
      question: "Does structured data help with AI search?",
      answer:
        "It helps search engines understand your entities and is required for many Google rich results. How much individual AI assistants rely on it is not publicly documented, so we implement it because it is good practice and low risk, not because it guarantees citations.",
    },
    {
      question: "How long does it take to see changes?",
      answer:
        "Technical and entity fixes can be picked up within weeks once pages are recrawled. Shifts in citations and mentions usually take a few months to show as a trend, and off-site reputation work takes longer.",
    },
  ],
  relatedServices: ["seo", "content-marketing", "website-development", "local-seo"],
  tools: ["schema-generator", "robots-txt-validator", "content-readability-checker", "sitemap-validator"],
  guides: [
    "generative-engine-optimisation-guide",
    "ai-search-visibility",
    "google-ai-overviews-content-discovery",
    "content-for-ai-search-systems",
    "measuring-ai-search-visibility",
    "preparing-website-for-ai-search",
  ],
};
