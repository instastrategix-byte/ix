import type { ServiceDetail } from "./types";

export const service: ServiceDetail = {
  slug: "content-marketing",
  metaTitle: "Content Marketing: Strategy, Writing & Distribution",
  metaDescription:
    "Content strategy, editorial calendars, expert writing and distribution built to rank, convert and be cited by AI search. See what is included and how we work.",
  headline: "Content marketing that answers buyer questions and earns its place",
  standfirst:
    "Guides, articles and resources planned around what your customers actually ask, written with real expertise, and distributed so the right people find them in search, AI answers and their inboxes.",
  overview: [
    "Most business blogs are a list of posts written because someone said you should publish regularly. They chase keywords with no commercial value, repeat what every competitor already says, and sit unread because nobody planned how anyone would find them. The result is a lot of effort and very little pipeline.",
    "We start from the other end: the questions your buyers ask before they choose a supplier, the objections your sales team hears every week, and the topics where you have something genuinely useful to say. From there we build a content strategy and editorial calendar where every piece has a job, whether that is attracting search traffic, helping a prospect decide, or giving sales something to send.",
    "Search is changing how content gets found. Google's AI Overviews, ChatGPT search and Perplexity summarise answers and cite the sources they trust. Clear, well-structured, accurate content written by people who know the subject is what both search engines and AI systems reward, so that is what we produce, and we measure whether it is being found, read, cited and acted on.",
  ],
  signals: [
    "You publish regularly but cannot point to a single enquiry or sale that came from your content.",
    "Your articles rank for terms nobody who buys from you would search for.",
    "Content is written by whoever has time, with no plan, brief or consistent standard.",
    "Competitors appear in AI answers and featured snippets for questions you should own.",
    "Your sales team keeps answering the same questions by email because there is nothing good to send.",
    "Old posts are out of date, overlap with each other or contradict your current offer.",
  ],
  audience: [
    {
      title: "B2B and professional services firms",
      description:
        "Businesses with considered purchases where buyers research for weeks, compare suppliers and need expert content that builds trust before they get in touch.",
    },
    {
      title: "SaaS and technology companies",
      description:
        "Teams that need product-led guides, comparison pages and educational content that brings in qualified sign-ups rather than casual readers.",
    },
    {
      title: "Ecommerce brands",
      description:
        "Stores that want buying guides, category content and how-to resources that support product pages and help shoppers choose with confidence.",
    },
    {
      title: "Teams with subject-matter experts but no time",
      description:
        "Businesses where the knowledge sits with founders, engineers or consultants who cannot write regularly but can spare time for an interview.",
    },
  ],
  notFor: [
    "Anyone wanting high volumes of cheap, AI-generated articles to fill a blog. Search engines treat scaled low-value content as spam, and it does nothing for your reputation.",
    "Businesses that need enquiries next week. Content compounds over months; paid search or lead generation work is usually the better short-term lever.",
  ],
  deliverables: [
    {
      title: "Content strategy",
      description: "A clear plan for what to publish, why, and for whom.",
      items: [
        "Audience and buyer-question research, including interviews with your sales and support teams",
        "Content audit of existing pages with keep, update, merge or remove recommendations",
        "Topic clusters mapped to commercial value and funnel stage",
        "Competitor and search results analysis, including AI answer visibility",
        "Tone of voice and editorial guidelines",
      ],
    },
    {
      title: "Editorial calendar",
      description: "A realistic publishing plan your team can see and contribute to.",
      items: [
        "Rolling quarterly calendar balancing new pieces and refreshes",
        "Detailed briefs covering search intent, angle, structure, sources and internal links",
        "Subject-matter expert interview schedule",
        "Approval workflow agreed with your team",
      ],
    },
    {
      title: "Writing and editing",
      description: "Content written by people who understand the subject and your buyers.",
      items: [
        "Long-form guides, articles and pillar pages",
        "Comparison, alternatives and buying-guide pages",
        "Case studies and customer stories written from interviews",
        "Expert editing, fact-checking and source citation",
        "On-page optimisation: titles, meta descriptions, headings, schema and internal links",
        "Answer-first structure that AI search systems can extract and cite",
      ],
    },
    {
      title: "Distribution and repurposing",
      description: "Getting each piece in front of the people it was written for.",
      items: [
        "Newsletter features and email nurture inclusion",
        "LinkedIn and social posts adapted from each piece",
        "Sales enablement snippets and one-page summaries",
        "Outreach for mentions and links where the content deserves them",
      ],
    },
    {
      title: "Measurement",
      description: "Reporting that connects content to traffic, citations and enquiries.",
      items: [
        "GA4 and Search Console set-up for content reporting",
        "Monthly content performance report with commentary",
        "AI search visibility sampling for priority topics",
        "Refresh and pruning recommendations based on the data",
      ],
    },
  ],
  process: [
    {
      title: "Discovery and audit",
      timing: "Weeks 1–2",
      description:
        "We learn about your offer, customers and sales process, interview the people who talk to buyers, and audit your existing content, search visibility and analytics.",
      outputs: ["Content audit", "Buyer-question inventory", "Analytics check"],
    },
    {
      title: "Strategy and topic plan",
      timing: "Weeks 2–4",
      description:
        "We prioritise topics by business value and realistic ranking opportunity, group them into clusters and agree tone, formats and approval workflow with you.",
      outputs: ["Content strategy", "Topic cluster map", "Editorial guidelines"],
    },
    {
      title: "Calendar and briefs",
      timing: "Weeks 3–4",
      description:
        "We build the first quarter's calendar, write detailed briefs and book expert interviews so writing can start with the right inputs.",
      outputs: ["Quarterly editorial calendar", "First set of briefs"],
    },
    {
      title: "Production",
      timing: "From week 4, ongoing",
      description:
        "Writers draft from briefs and interviews, editors check accuracy and clarity, and you review and approve every piece before it is published.",
      outputs: ["Published content", "Updated refreshes"],
    },
    {
      title: "Distribution and reporting",
      timing: "Every month",
      description:
        "We distribute each piece through email, social and outreach, report on what is working, and feed the results back into the next quarter's plan.",
      outputs: ["Distribution assets", "Monthly report", "Updated calendar"],
    },
  ],
  metrics: [
    { name: "Organic traffic to content", why: "Visits from search to the pieces we produce show whether topics and optimisation are working." },
    { name: "Rankings and impressions for priority topics", why: "Search Console data shows progress on the clusters that matter before traffic fully arrives." },
    { name: "Enquiries and conversions assisted by content", why: "The number that matters most: whether readers go on to sign up, enquire or buy." },
    { name: "AI search citations and mentions", why: "Sampling how often you are cited in AI Overviews, ChatGPT and Perplexity answers for your key questions." },
    { name: "Engagement on key pages", why: "Scroll depth, time engaged and onward clicks show whether content is actually being read." },
    { name: "Content decay", why: "Pages losing traffic or rankings over time, so refreshes are scheduled before performance slips." },
  ],
  engagements: [
    {
      name: "Content strategy and audit",
      description:
        "A full content audit, buyer research, topic cluster map, editorial guidelines and a first quarter's calendar with briefs, handed over for your team to produce.",
      timeline: "4–6 weeks",
      bestFor: "Businesses with in-house writers who need a clear plan and standard to work to.",
    },
    {
      name: "Managed content programme",
      description:
        "Strategy, briefs, writing, editing, optimisation, distribution and reporting run end to end, with an agreed number of pieces and refreshes each month.",
      timeline: "Monthly, with a 6-month initial term",
      bestFor: "Businesses that want content run as a growth channel without building a team.",
    },
    {
      name: "Content refresh sprint",
      description:
        "A focused project to update, merge and improve your existing content so the pages you already have perform better.",
      timeline: "Usually 4–8 weeks",
      bestFor: "Sites with a large back catalogue of ageing or overlapping articles.",
    },
  ],
  stack: ["Google Search Console", "GA4", "Ahrefs", "Semrush", "Surfer", "Google Docs", "WordPress", "Notion"],
  faqs: [
    {
      question: "Do you use AI to write the content?",
      answer:
        "We use AI tools for research, outlining and checking, but every piece is written and edited by a person who understands the subject, and facts are checked against sources. Google's guidance is that it rewards helpful content however it is produced, but scaled low-value content is treated as spam. Expertise and accuracy are what matter.",
    },
    {
      question: "How long before content starts bringing in traffic?",
      answer:
        "New content usually takes several months to rank and build traffic, depending on your site's authority and how competitive the topics are. Refreshes of existing pages can move faster. We report on impressions and rankings from the first month so you can see progress before traffic arrives.",
    },
    {
      question: "How many articles should we publish each month?",
      answer:
        "Fewer, better pieces almost always beat volume. The right number depends on your goals, competition and how much expert input you can give. We would rather publish a few genuinely useful guides and keep them up to date than fill a calendar with thin posts.",
    },
    {
      question: "How does content help with AI search?",
      answer:
        "AI systems such as Google's AI Overviews and ChatGPT search draw on pages that are indexed, clear and trustworthy. We write answer-first sections, define terms plainly, cite sources and structure pages so passages make sense on their own, which helps both classic search and AI citation. Nobody controls exactly which sources an AI chooses.",
    },
    {
      question: "Who writes the content, and do they know our industry?",
      answer:
        "We match writers to your sector and pair them with your subject-matter experts through short interviews. That is how the content ends up reflecting your real knowledge rather than a rewrite of what already ranks.",
    },
    {
      question: "Do we get final approval?",
      answer:
        "Yes. Nothing is published without your sign-off. We agree a review process at the start so approvals are quick and do not hold the calendar up.",
    },
    {
      question: "Will you publish the content on our website?",
      answer:
        "We can upload and format content in WordPress, Webflow, headless CMSs and most common platforms, including images, internal links and schema, or hand over ready-to-publish documents if your team prefers.",
    },
  ],
  relatedServices: ["seo", "geo-ai-search", "email-marketing", "social-media"],
  tools: ["content-readability-checker", "keyword-cluster-builder", "title-tag-checker", "seo-meta-preview"],
  guides: [
    "seo-content-strategy",
    "content-for-ai-search-systems",
    "keyword-research-search-intent",
    "entity-seo-topical-authority",
    "ai-workflows-for-marketing-teams",
  ],
};
