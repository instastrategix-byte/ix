import type { Article } from "../types";

export const article: Article = {
  slug: "generative-engine-optimisation-guide",
  title: "What Is Generative Engine Optimisation?",
  metaTitle: "What Is Generative Engine Optimisation (GEO)?",
  metaDescription:
    "Generative engine optimisation explained: where GEO came from, how AI engines pick and cite sources, what the research proves and how GEO relates to SEO.",
  excerpt:
    "GEO is the practice of earning visibility inside AI-generated answers. Here is where the idea came from, how generative engines choose sources, and which claims about it actually hold up.",
  category: "AI Search",
  primaryKeyword: "generative engine optimisation",
  relatedKeywords: [
    "what is generative engine optimization",
    "geo vs seo",
    "how do ai search engines choose sources",
    "generative engine optimization research paper",
    "does geo actually work",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Generative engine optimisation (GEO) means improving how often and how prominently your content is used and cited in AI-generated answers.",
    "The term comes from a 2023 research paper that tested nine content edits on a benchmark of 10,000 queries and found that adding quotations, statistics and citations raised visibility most.",
    "Generative engines mostly retrieve pages from a search index before writing an answer, so being crawlable, indexed and relevant is still the entry ticket.",
    "Separate what platforms officially document from controlled experiments, correlation studies and pure speculation — most GEO advice sits in the last two groups.",
  ],
  intro: [
    "Ask ChatGPT, Perplexity or Google's AI Mode a question and you rarely get ten blue links. You get a written answer with a handful of sources attached. For a business, the commercial question changes from “do we rank?” to “are we one of the sources the answer is built from?” Generative engine optimisation, usually shortened to GEO, is the name that has stuck for working on that second question.",
    "The label arrived faster than the evidence behind it. This guide explains where the term came from, what the original research tested, how generative engines actually choose and cite pages, and which popular GEO claims are documented, which are plausible and which are guesswork.",
  ],
  body: [
    { type: "h2", text: "Generative engine optimisation, defined" },
    {
      type: "p",
      text: "A generative engine is a search system that uses a large language model to compose an answer from retrieved web sources rather than simply listing them. GEO is the set of practices intended to make a site's content more likely to be retrieved, used and credited in those composed answers.",
    },
    {
      type: "answer",
      question: "What is generative engine optimisation?",
      text: "Generative engine optimisation (GEO) is the practice of shaping your content and online presence so AI-powered search tools — such as ChatGPT search, Perplexity, Copilot and Google's AI Overviews — are more likely to draw on it and cite it when they write answers. It builds on SEO rather than replacing it, because these tools mostly retrieve sources from search indexes first.",
    },
    {
      type: "p",
      text: "Two outcomes are worth distinguishing from the start. A **citation** is a linked source shown alongside an answer. A **mention** is your brand or product named in the answer text, with or without a link. Both matter, but they are measured differently and influenced by different work, which is why our guide to [improving AI search visibility](/blog/ai-search-visibility) treats them as separate goals.",
    },

    { type: "h2", text: "Where the term came from: the 2023 GEO paper" },
    {
      type: "p",
      text: "The phrase was popularised by [GEO: Generative Engine Optimization](https://arxiv.org/abs/2311.09735), a paper by Pranjal Aggarwal, Vishvak Murahari, Tanmay Rajpurohit, Ashwin Kalyan, Karthik Narasimhan and Ameet Deshpande. The first version appeared on arXiv in November 2023, and the paper was accepted to the KDD 2024 conference. Its abstract reports that GEO methods can boost visibility in generative engine responses by up to 40%.",
    },
    {
      type: "p",
      text: "The authors built GEO-bench, a set of 10,000 queries drawn from nine datasets and spanning 25 domains. They then rewrote source pages using nine different methods and measured how much of each generated answer was attributed to the edited source. Visibility was scored with a position-adjusted word count — how many words in the answer cite the source, weighted towards earlier citations — and a model-judged “subjective impression” score.",
    },
    {
      type: "table",
      caption: "Selected results from the GEO paper (position-adjusted word count, GPT-3.5 setup; unedited baseline 19.5)",
      head: ["Method", "What the edit did", "Score", "Direction"],
      rows: [
        ["Quotation addition", "Added relevant quotations from credible sources", "27.8", "Largest gain"],
        ["Statistics addition", "Replaced vague claims with figures", "25.9", "Strong gain"],
        ["Fluency optimisation", "Improved the readability and flow of the text", "25.1", "Strong gain"],
        ["Cite sources", "Added references to supporting sources", "24.9", "Strong gain"],
        ["Unique words", "Inserted distinctive vocabulary", "20.7", "Marginal"],
        ["Keyword stuffing", "Repeated query keywords", "17.8", "Worse than baseline"],
      ],
    },
    {
      type: "p",
      text: "Two findings travel well beyond the lab. Keyword stuffing, the oldest trick in SEO, made content *less* visible. And the gains were uneven by position: adding citations helped sources that ranked fifth in the underlying results far more than those ranking first, which the authors read as an opportunity for smaller sites.",
    },
    { type: "h3", text: "What the paper does not prove" },
    {
      type: "p",
      text: "The main experiments used the authors' own engine — Google's top five results fed to GPT-3.5 — plus a 200-query test on Perplexity in which the sources were uploaded as files. The authors state that they did not evaluate how GEO methods affect search rankings, and they note that methods may need to change as engines evolve. Treat the paper as evidence that *content characteristics* influence how a model uses a source it has already retrieved, not as a recipe for being retrieved in the first place.",
    },

    { type: "h2", text: "How generative engines select and cite sources" },
    {
      type: "p",
      text: "Commercial AI search products differ in detail but share a broad shape. The model does not answer from memory alone; it searches, reads, then writes. Google calls this retrieval-augmented generation, or grounding, and its [optimisation guide for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says AI Overviews and AI Mode rely on Google's core ranking systems to retrieve relevant, up-to-date pages from the Search index.",
    },
    {
      type: "flow",
      title: "A simplified generative search pipeline",
      items: ["User prompt", "Query fan-out", "Retrieval from an index", "Reading candidate pages", "Synthesised answer", "Citations shown"],
    },
    {
      type: "p",
      text: "The second step is where generative search departs most from classic search. Google describes AI Mode's [query fan-out technique](https://blog.google/products/search/google-search-ai-mode-update/) as breaking a question into subtopics and issuing many queries at once. OpenAI's [help page on ChatGPT search](https://help.openai.com/en/articles/9237897-chatgpt-search) says ChatGPT typically rewrites a question into targeted queries and sometimes works with other search providers. A page can therefore be retrieved for a sub-question it answers well, even if it would never rank for the user's original wording.",
    },
    {
      type: "p",
      text: "Each platform also has its own front door. OpenAI states that sites must allow its `OAI-SearchBot` crawler to be eligible to appear in ChatGPT search answers, and Perplexity says `PerplexityBot` is what surfaces and links sites in its results. Our [AI search readiness checklist](/blog/preparing-website-for-ai-search) covers those crawler decisions in detail.",
    },

    { type: "h2", text: "Proven, plausible or speculative? Sorting GEO claims" },
    {
      type: "p",
      text: "Most GEO advice online mixes four very different kinds of evidence. Labelling each claim before acting on it is the single most useful habit we recommend.",
    },
    {
      type: "table",
      caption: "How strong is the evidence behind common GEO claims?",
      head: ["Claim", "Evidence type", "Where it comes from"],
      rows: [
        ["Pages must be indexed and snippet-eligible to support Google's AI features", "Official documentation", "Google's generative AI optimisation guide"],
        ["Blocking OAI-SearchBot removes you from ChatGPT search answers", "Official documentation", "OpenAI's crawler documentation"],
        ["Quotations, statistics and cited sources increase use in answers", "Controlled experiment", "The 2023 GEO paper, in a research setting"],
        ["Brands mentioned widely across the web appear more in AI Overviews", "Correlation study", "Ahrefs analysis of 75,000 brands"],
        ["llms.txt files, special schema or chunked pages help Google's AI features", "Contradicted for Google", "Google lists these as unnecessary"],
      ],
    },
    {
      type: "p",
      text: "The correlation row deserves a closer look. [Ahrefs' study of 75,000 brands](https://ahrefs.com/blog/ai-overview-brand-correlation/) found that branded web mentions had the strongest relationship with appearing in AI Overviews (a Spearman correlation of 0.664), ahead of Domain Rating at 0.326. The authors stress that correlation is not causation: well-known brands are mentioned more *and* cited more, partly because they are well known.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Check GEO advice against platform documentation",
      text: "Google's guide explicitly says you do not need llms.txt files, AI-specific markup, content split into tiny chunks, or text rewritten for AI systems to appear in its generative features. Other platforms may treat some of these differently, but any vendor selling them as essential for Google is contradicting Google.",
    },

    { type: "h2", text: "How GEO relates to classic SEO" },
    {
      type: "p",
      text: "Google's position is blunt: optimising for generative AI search is optimising for the search experience, and therefore still SEO. Because its AI features are grounded in the same index and ranking systems, the work that makes a page eligible to rank also makes it eligible to be cited.",
    },
    {
      type: "compare",
      title: "Shared foundation, different emphasis",
      left: {
        label: "Carries over from SEO",
        items: ["Crawlable, indexable pages", "Relevance to the query and its sub-questions", "Helpful, original content", "Good page experience", "Accurate business information"],
      },
      right: {
        label: "Gets extra weight in GEO",
        items: ["Decisions about AI-specific crawlers", "Passages that make sense when quoted alone", "Verifiable facts, figures and sources", "Brand presence on third-party sites", "Citation and mention tracking"],
      },
    },
    {
      type: "p",
      text: "In other words, GEO is best understood as a lens on SEO rather than a separate discipline. Our comparison of [SEO, GEO and AEO](/blog/seo-vs-geo-vs-aeo) sets out where the goals and metrics genuinely diverge.",
    },

    { type: "h2", text: "Where to start if you are new to GEO" },
    {
      type: "steps",
      title: "A first pass at generative engine optimisation",
      items: [
        { title: "Confirm you can be retrieved", text: "Check indexing in Search Console, review robots.txt rules for AI search crawlers, and make sure your CDN is not blocking them." },
        { title: "Pick the questions that matter", text: "List the 20–30 questions buyers ask before choosing a provider like you, including comparison and “best for” questions." },
        { title: "Strengthen the pages that answer them", text: "Add specific figures, named sources and first-hand detail; remove padding that buries the answer." },
        { title: "Earn mentions elsewhere", text: "Prioritise genuine coverage on sites your buyers and the engines already trust, rather than manufactured mentions." },
        { title: "Measure citations, not just clicks", text: "Use the AI reports in Search Console and Bing Webmaster Tools alongside a fixed set of test prompts." },
      ],
    },
    {
      type: "p",
      text: "For the page-writing side of that work, see our guide to [building content AI search systems can understand](/blog/content-for-ai-search-systems). For the measurement side, our article on [measuring AI search visibility](/blog/measuring-ai-search-visibility) explains what each data source can and cannot tell you.",
    },
  ],
  faqs: [
    {
      question: "Is GEO the same as SEO?",
      answer:
        "Not quite, but it overlaps heavily. SEO aims to rank pages and win clicks; GEO aims to have content used and cited inside AI-generated answers. Because most generative engines retrieve sources from a search index, strong SEO is a prerequisite for GEO rather than an alternative to it.",
    },
    {
      question: "Who invented generative engine optimisation?",
      answer:
        "The term was introduced in the paper “GEO: Generative Engine Optimization” by Aggarwal and colleagues, first posted to arXiv in November 2023 and accepted to KDD 2024. Practitioners have since used it more loosely to cover any work aimed at visibility in AI search tools.",
    },
    {
      question: "Can you guarantee a citation in ChatGPT or AI Overviews?",
      answer:
        "No. Both OpenAI and Google state that meeting their requirements does not guarantee placement. Answers vary by prompt, user and time, so GEO improves your odds across many questions rather than securing a fixed position for any one of them.",
    },
    {
      question: "Does keyword stuffing work for AI search?",
      answer:
        "The evidence says no. In the GEO paper's experiments, pages edited with keyword stuffing performed worse than unedited pages. Google also says its AI systems understand synonyms and general meaning, so there is no need to repeat every variation of a phrase.",
    },
  ],
  conclusion: [
    "Generative engine optimisation is a useful name for a real shift: buyers increasingly meet brands inside answers rather than on results pages. The research behind it is promising but narrow, and the platforms' own documentation keeps pointing back to the same fundamentals — be retrievable, be genuinely useful, and be verifiable.",
    "If you want help turning that into a plan for your site, our [SEO team](/services/seo) builds GEO into search strategy from the technical foundation upwards, and you can [talk to us](/contact) about where your brand currently appears in AI answers.",
  ],
  sources: [
    { title: "GEO: Generative Engine Optimization", publisher: "arXiv (Aggarwal et al.), KDD 2024", url: "https://arxiv.org/abs/2311.09735", date: "2024-06-28" },
    { title: "Google's Guide to Optimizing for Generative AI Features on Google Search", publisher: "Google Search Central", url: "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" },
    { title: "AI in Search: Going beyond information to intelligence", publisher: "Google (The Keyword)", url: "https://blog.google/products/search/google-search-ai-mode-update/", date: "2025-05-20" },
    { title: "ChatGPT search", publisher: "OpenAI Help Center", url: "https://help.openai.com/en/articles/9237897-chatgpt-search" },
    { title: "Overview of OpenAI Crawlers", publisher: "OpenAI", url: "https://developers.openai.com/api/docs/bots" },
    { title: "Perplexity Crawlers", publisher: "Perplexity", url: "https://docs.perplexity.ai/guides/bots" },
    { title: "An Analysis of AI Overview Brand Visibility Factors (75K Brands Studied)", publisher: "Ahrefs", url: "https://ahrefs.com/blog/ai-overview-brand-correlation/", date: "2025-05-26" },
    { title: "Generative AI performance report (Search)", publisher: "Google Search Console Help", url: "https://support.google.com/webmasters/answer/16984139" },
    { title: "Introducing AI Performance in Bing Webmaster Tools Public Preview", publisher: "Microsoft Bing Webmaster Blog", url: "https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview", date: "2026-02-10" },
  ],
  related: ["seo-vs-geo-vs-aeo", "ai-search-visibility", "content-for-ai-search-systems", "measuring-ai-search-visibility"],
  services: ["seo"],
  tools: ["robots-txt-validator", "content-readability-checker"],
};
