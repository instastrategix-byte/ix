import type { Article } from "../types";

export const article: Article = {
  slug: "ai-customer-support-systems",
  title: "AI-Powered Customer Support Systems",
  metaTitle: "AI Customer Support Systems: Architecture and Risks",
  metaDescription:
    "How AI customer support systems work: knowledge retrieval, triage, agent assist, escalation, honest resolution metrics and lessons from Moffatt v. Air Canada.",
  excerpt:
    "A component-by-component look at AI support — knowledge base, retrieval, triage, agent assist and escalation — with the metrics that reveal whether customers are actually being helped.",
  category: "AI & Automation",
  primaryKeyword: "ai customer support system",
  relatedKeywords: [
    "how does ai customer support work",
    "deflection rate vs resolution rate",
    "ai agent assist for support teams",
    "chatbot escalation to human agent",
    "ai chatbot liability air canada",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "An AI support system is only as accurate as the knowledge base it retrieves from; fixing content usually matters more than choosing a model.",
    "Deflection measures conversations that did not reach a human; resolution measures problems actually solved. Confusing the two hides failure.",
    "Agent assist — AI helping human staff rather than replacing them — has the strongest published evidence, with the largest gains for less experienced staff.",
    "Businesses remain responsible for what their support bots tell customers, so design escalation, grounding and policy controls before launch.",
  ],
  intro: [
    "Customer support was one of the first places businesses deployed generative AI, and it remains one of the most visible. When it works, customers get accurate answers at any hour and human agents spend their time on problems that need them. When it fails, customers loop through unhelpful replies, cannot reach a person, or receive confident misinformation that the business is then held to.",
    "This article breaks an AI support system into its components, explains how each should be designed, and sets out the metrics and failure modes to watch. It is aimed at support leaders and operations managers evaluating or improving a deployment.",
  ],
  body: [
    { type: "h2", text: "The architecture of an AI support system" },
    {
      type: "p",
      text: "Whatever the vendor, most AI support systems share the same building blocks. Understanding them lets you ask sharper questions of suppliers and locate problems when quality drops.",
    },
    {
      type: "flow",
      title: "How a customer query moves through the system",
      items: ["Incoming message", "Triage and intent", "Retrieve from knowledge base", "Draft grounded answer", "Resolve, act or escalate"],
    },
    {
      type: "table",
      caption: "Core components and what each is responsible for",
      head: ["Component", "Job", "Typical failure"],
      rows: [
        ["Knowledge base", "The approved source of policies, procedures and product facts", "Outdated, contradictory or missing articles"],
        ["Retrieval", "Finds the passages relevant to the customer's question", "Pulls the wrong article or misses the right one"],
        ["Answer generation", "Writes a reply grounded in what was retrieved", "Fills gaps with plausible invention"],
        ["Triage", "Classifies intent, urgency, language and sentiment", "Routes a complaint as a general enquiry"],
        ["Actions and integrations", "Looks up orders, updates records, issues refunds", "Acts without authority or on the wrong account"],
        ["Escalation", "Hands to a person with full context", "Customer trapped in a loop or forced to repeat everything"],
      ],
    },
    {
      type: "answer",
      question: "How does AI customer support work?",
      text: "Most AI customer support systems classify an incoming message, retrieve relevant passages from the company's knowledge base, and use a language model to write an answer grounded in those passages. Some can also look up account information or take actions through integrations. When the system cannot answer confidently, or the request is sensitive, it should hand the conversation to a human agent with full context.",
    },

    { type: "h2", text: "Knowledge and retrieval: where accuracy is won or lost" },
    {
      type: "p",
      text: "Most wrong answers trace back to the content, not the model. If two help articles give different refund windows, the system will sometimes cite one and sometimes the other. Before launch, audit the knowledge base: remove duplicates, date every policy, give each article a single owner and write clear statements of what is and is not allowed.",
    },
    {
      type: "p",
      text: "Then constrain generation. Anthropic's guidance on reducing hallucinations recommends explicitly permitting the model to say it does not know, restricting it to the documents provided rather than its general knowledge, and having it cite the source passage for its claims. The documentation is also clear that these techniques reduce hallucinations without eliminating them, which is why escalation design matters.",
    },
    {
      type: "callout",
      tone: "tip",
      title: "Review unanswered questions weekly",
      text: "Questions the system could not answer, or answered and then escalated, are a ready-made list of knowledge gaps. Turning them into reviewed articles is often the single most effective improvement you can make.",
    },

    { type: "h2", text: "Triage, deflection and agent assist" },
    {
      type: "p",
      text: "AI can play three distinct roles in support, and they carry very different risk profiles.",
    },
    { type: "h3", text: "Triage" },
    {
      type: "p",
      text: "Classifying incoming tickets by topic, urgency and sentiment so they reach the right queue. Mistakes cost time, not trust, making this a sensible first deployment.",
    },
    { type: "h3", text: "Customer-facing automation" },
    {
      type: "p",
      text: "Answering customers directly, and sometimes acting for them. This is where most of the promised savings — and most of the risk — sit. Vendors make ambitious claims here: TechCrunch reported in October 2025 that Zendesk expected its new autonomous agent to resolve 80% of support issues, a figure presented as the company's own expectation rather than an independently measured result. Treat any such figure as a hypothesis to test on your own ticket mix.",
    },
    { type: "h3", text: "Agent assist" },
    {
      type: "p",
      text: "AI that suggests replies, summarises history and surfaces relevant articles for human agents. The best-known study of this model, Brynjolfsson, Li and Raymond's *Generative AI at Work*, followed 5,172 support agents and found that access to an AI assistant raised issues resolved per hour by about 15% on average. Less experienced and lower-skilled workers improved in both speed and quality, while the most experienced saw small speed gains and small declines in quality. Customers were also more polite and less likely to ask for a manager. Our article on [human teams and AI](/blog/human-teams-and-ai) explores what this means for how support teams are organised.",
    },

    { type: "h2", text: "Designing escalation that customers trust" },
    {
      type: "p",
      text: "Escalation is not a fallback; it is a core feature. OpenAI's guide to building agents names two triggers that typically warrant human intervention: exceeding failure thresholds, such as repeatedly failing to understand what a customer wants, and high-risk actions, with cancelling orders, authorising large refunds and making payments given as examples.",
    },
    {
      type: "steps",
      title: "An escalation design checklist",
      items: [
        { title: "Always offer a route to a person", text: "Customers who ask for a human should get one, or a clear time when one will respond. Never hide the option." },
        { title: "Escalate on signals, not just requests", text: "Repeated rephrasing, negative sentiment, complaints, vulnerability indicators and legal or safety topics should trigger handoff." },
        { title: "Gate sensitive actions", text: "Refunds, account changes and exceptions to policy need approval or should be handled by staff until the system has a proven record." },
        { title: "Transfer the context", text: "Pass the transcript, retrieved articles and attempted steps so the agent can continue without starting again." },
        { title: "Close the loop", text: "Tag why each conversation escalated and review the reasons to improve content, rules or routing." },
      ],
    },
    {
      type: "p",
      text: "If you are deciding how much autonomy a support system should have, our comparison of [AI agents and traditional chatbots](/blog/ai-agents-vs-chatbots) walks through the options and their risks.",
    },

    { type: "h2", text: "Metrics: measuring resolution, not just deflection" },
    {
      type: "p",
      text: "Deflection rate — the share of conversations that never reached a human — is the easiest number to report and the easiest to flatter. A customer who gives up and phones instead, or simply leaves angry, can count as deflected. Look at how vendors define their headline metric. Intercom's documentation for its Fin agent, for instance, distinguishes a **confirmed resolution**, where the customer responds affirmatively, from an **assumed resolution**, where the customer leaves without requesting further help. Both are useful, but they are not the same thing, and you should report them separately.",
    },
    {
      type: "table",
      caption: "A balanced support scorecard for AI deployments",
      head: ["Metric", "What it tells you", "Watch out for"],
      rows: [
        ["Confirmed resolution rate", "Share of AI conversations customers say were solved", "Low response rates to confirmation prompts"],
        ["Assumed resolution / deflection", "Share closed without human contact", "Silent abandonment counted as success"],
        ["Repeat contact within 7 days", "Whether the issue really went away", "Customers switching channel to try again"],
        ["CSAT for AI vs human conversations", "Satisfaction by channel", "Survey bias toward happier customers"],
        ["First contact resolution (FCR)", "Solved without follow-up", "Different definitions across tools"],
        ["Escalation rate and reasons", "Where the system struggles", "Escalation suppressed to improve numbers"],
        ["Answer accuracy (sampled)", "Whether replies were correct and on-policy", "Nobody reviewing transcripts"],
      ],
    },
    {
      type: "p",
      text: "Sampled accuracy review deserves particular emphasis. Have a team lead read a fixed number of AI conversations each week against a simple rubric: correct, on-policy, appropriately escalated. It is the only metric that catches confident wrong answers before a customer does. When you build a business case, use the [ROI calculator](/tools/roi-roas-calculator) with your measured resolution rates rather than vendor benchmarks.",
    },

    { type: "h2", text: "Failure modes and liability" },
    {
      type: "p",
      text: "The clearest warning so far is *Moffatt v. Air Canada* (2024 BCCRT 149). A customer asked the airline's website chatbot about bereavement fares and was told he could book a full fare and request a partial refund afterwards. That was not the airline's policy. Before British Columbia's Civil Resolution Tribunal, Air Canada argued it could not be held liable for information provided by one of its agents, including the chatbot. Tribunal member Christopher Rivers rejected that defence, finding the airline owed the customer a duty of care and had not taken reasonable care to ensure its chatbot was accurate. He awarded a partial refund of CAD $650.88 plus interest and fees.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "The bot speaks for the business",
      text: "It is a small-claims decision, but its logic is hard to argue with: a customer should not need to double-check one part of your website against another. Whatever your support system says carries your authority.",
    },
    {
      type: "ul",
      items: [
        "**Hallucinated policy** — invented terms, refund windows or eligibility rules. Mitigate with grounding, citations and policy-specific escalation.",
        "**Stale knowledge** — correct last quarter, wrong today. Assign content owners and review dates.",
        "**Prompt manipulation** — users coaxing the system into off-policy promises or revealing data. See our guide to [AI automation security](/blog/ai-automation-security).",
        "**Escalation dead ends** — no route to a person, which damages trust faster than any wrong answer.",
        "**Data exposure** — account lookups without proper identity verification.",
      ],
    },
  ],
  faqs: [
    {
      question: "Can AI replace a customer support team?",
      answer:
        "For many businesses, AI can handle a share of routine questions and speed up human agents, but complex, sensitive and high-value issues still need people. The strongest published evidence supports AI assisting agents, particularly newer ones, rather than removing them entirely.",
    },
    {
      question: "What is the difference between deflection and resolution?",
      answer:
        "Deflection counts conversations that did not reach a human agent. Resolution counts problems that were actually solved. A deflected conversation might be resolved, or the customer might have given up. Measure resolution directly, through confirmation, repeat-contact rates and sampled review.",
    },
    {
      question: "Is a business liable for what its chatbot says?",
      answer:
        "In Moffatt v. Air Canada, a Canadian tribunal held the airline responsible for its chatbot's inaccurate advice and rejected the argument that the chatbot was responsible for its own statements. Laws differ by country, but businesses should assume they are accountable for their support systems' answers.",
    },
    {
      question: "Where should we start with AI in customer support?",
      answer:
        "Start by cleaning up the knowledge base and using AI for ticket triage or agent assist, where errors are caught by staff. Move to customer-facing answers for a narrow set of well-documented topics, with clear escalation, and widen scope as measured accuracy supports it.",
    },
  ],
  conclusion: [
    "AI can make support faster and more consistent, but only when the system is built on accurate knowledge, measured on genuine resolution and designed to hand over to people gracefully. Treat the knowledge base as a product, the escalation path as a feature, and every answer as one your business will be held to.",
    "If you are planning or reviewing an AI support deployment, our [AI automation team](/services/ai-automation) can help you design the architecture, prepare your knowledge content and set up the metrics that show whether customers are actually being helped.",
  ],
  sources: [
    { title: "Generative AI at Work", publisher: "arXiv (Brynjolfsson, Li and Raymond)", url: "https://arxiv.org/abs/2304.11771", date: "2024-11-06" },
    { title: "AI Gone Wild: Airline Has to Honor a Refund Policy Its Chatbot Fabricated", publisher: "Manatt, Phelps & Phillips", url: "https://manatt.com/insights/newsletters/advertising-law/ai-gone-wild-airline-has-to-honor-a-refund-policy", date: "2024-02-28" },
    { title: "Fin AI Agent outcomes", publisher: "Intercom Help Center", url: "https://www.intercom.com/help/en/articles/8205718-fin-ai-agent-outcomes" },
    { title: "Zendesk says its new AI agent can solve 80% of support issues", publisher: "TechCrunch", url: "https://techcrunch.com/2025/10/08/zendesk-says-its-new-ai-agent-can-solve-80-of-support-issues", date: "2025-10-08" },
    { title: "Reduce hallucinations", publisher: "Anthropic (Claude Docs)", url: "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations" },
    { title: "A practical guide to building agents", publisher: "OpenAI", url: "https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf" },
  ],
  related: ["ai-agents-vs-chatbots", "human-teams-and-ai", "ai-automation-security", "ai-automation-for-business"],
  services: ["ai-automation"],
  tools: ["roi-roas-calculator"],
};
