import type { Article } from "../types";

export const article: Article = {
  slug: "ai-automation-security",
  title: "AI Automation Implementation and Security",
  metaTitle: "AI Automation Security: An Implementation Guide",
  metaDescription:
    "Secure AI automation from design to incident response: GDPR and DPIAs, vendor checks, prompt injection, the OWASP LLM Top 10, least privilege and logging.",
  excerpt:
    "A security-first implementation lifecycle for AI automations and agents, covering data protection, vendor assessment, prompt injection, least-privilege access, logging, evaluation and incident response.",
  category: "AI & Automation",
  primaryKeyword: "ai automation security",
  relatedKeywords: [
    "how to secure ai agents",
    "owasp top 10 for llm applications 2025",
    "prompt injection prevention",
    "least privilege for ai agents",
    "dpia for ai systems uk gdpr",
    "ai vendor security assessment questions",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Build security into each stage of an AI automation — design, data, vendor choice, build, testing, operation — rather than reviewing it at the end.",
    "Prompt injection cannot currently be eliminated; the UK's NCSC advises designing systems to limit its likelihood and impact instead.",
    "Least privilege is the most effective control for agents: give each automation only the tools, permissions and autonomy its task needs, and require human approval for high-impact actions.",
    "Where personal data is involved, AI is listed by the ICO as an innovative technology that can trigger the need for a DPIA.",
    "Log prompts, tool calls and outputs so you can detect misuse, investigate incidents and evaluate quality over time.",
  ],
  intro: [
    "AI automations behave differently from the software security teams are used to. A traditional integration does exactly what its code says. An AI-driven workflow reads untrusted text — emails, web pages, uploaded documents — and decides what to do next, sometimes with access to your CRM, inbox or payment tools. That combination of flexible behaviour and real permissions creates new ways for things to go wrong.",
    "This guide sets out a secure implementation lifecycle for AI automations and agents. It covers data protection obligations, assessing vendors, the OWASP Top 10 for LLM Applications with particular attention to prompt injection, least-privilege access, logging and evaluation, and incident response. Where it touches on regulation, it is general guidance, not legal advice; take specialist advice for your circumstances.",
  ],
  body: [
    { type: "h2", text: "A security-first implementation lifecycle" },
    {
      type: "p",
      text: "Most AI security problems trace back to early shortcuts: a broad API key granted for convenience, customer data sent to an unassessed tool, no logs because the pilot was “only a test”. Asking a security question at each stage prevents most of them.",
    },
    {
      type: "flow",
      title: "Secure AI automation lifecycle",
      items: ["Define use case & data", "Assess privacy & vendor", "Design permissions", "Build with guardrails", "Test adversarially", "Monitor & log", "Respond & improve"],
    },
    {
      type: "p",
      text: "The US NIST AI Risk Management Framework provides a useful backbone: govern (accountability and policy), map (context and risks of each system), measure (assess and monitor) and manage (prioritise and respond, including incidents). For the organisational groundwork — owners, policies and training — see our guide to [building an AI-ready business](/blog/building-an-ai-ready-business).",
    },

    { type: "h2", text: "Data protection and regulatory obligations" },
    {
      type: "p",
      text: "If an automation processes personal data — customer emails, CVs, call transcripts — UK GDPR or EU GDPR applies in full. The UK Information Commissioner's Office publishes guidance on AI and data protection covering accountability, lawfulness, fairness, transparency, accuracy, security and data minimisation, and solely automated decision-making. The ICO notes that this guidance is under review following the Data (Use and Access) Act, so check for updates before relying on specific points.",
    },
    {
      type: "p",
      text: "A data protection impact assessment (DPIA) is required where processing is likely to result in high risk to individuals. The ICO lists “innovative technologies … (including AI)” among the factors that, combined with another criterion such as profiling or processing sensitive data, indicate a DPIA is needed. In practice, run one for any automation that makes or informs decisions about people.",
    },
    {
      type: "ul",
      items: [
        "Identify the lawful basis and confirm the use is compatible with what people were told.",
        "Minimise data: send the model only the fields the task needs, and strip identifiers where possible.",
        "Establish controller and processor roles with each vendor and put a data processing agreement in place.",
        "Set retention periods for prompts, outputs and logs, which often contain personal data themselves.",
      ],
    },
    {
      type: "callout",
      tone: "note",
      title: "EU AI Act timing",
      text: "The EU AI Act entered into force on 1 August 2024; prohibitions and the AI literacy duty applied from 2 February 2025 and general-purpose AI model obligations from 2 August 2025. The Digital Omnibus amendments formally adopted in mid-2026 moved obligations for stand-alone high-risk systems to 2 December 2027 and for high-risk AI in regulated products to 2 August 2028. Most business automations will not be high-risk, but HR and credit-related uses may be. Take legal advice if you are unsure.",
    },

    { type: "h2", text: "Assessing AI vendors" },
    {
      type: "p",
      text: "Automations are assembled from third-party models, platforms and plugins, so supply-chain risk is unavoidable. A consistent vendor assessment catches the important gaps.",
    },
    {
      type: "table",
      caption: "Vendor assessment questions",
      head: ["Area", "Question to ask", "What a good answer looks like"],
      rows: [
        ["Training use", "Is our data used to train or improve models?", "No by default for business tiers, stated contractually"],
        ["Retention", "How long are prompts, files and outputs kept?", "Defined periods, with deletion options"],
        ["Location", "Where is data processed and stored?", "Named regions, with transfer mechanisms documented"],
        ["Access", "Who at the vendor can see our data, and when?", "Restricted, logged access for defined purposes"],
        ["Identity", "Do you support SSO, MFA and role-based access?", "Yes, with admin controls and audit logs"],
        ["Assurance", "What independent security attestations do you hold?", "Current, independently audited reports available on request"],
        ["Sub-processors", "Which third parties process our data?", "A published, maintained list with change notifications"],
      ],
    },

    { type: "h2", text: "Prompt injection and the OWASP Top 10 for LLMs" },
    {
      type: "p",
      text: "The OWASP Top 10 for LLM Applications (2025 edition) is the most widely used checklist of risks specific to language-model systems. Its entries are: prompt injection; sensitive information disclosure; supply chain; data and model poisoning; improper output handling; excessive agency; system prompt leakage; vector and embedding weaknesses; misinformation; and unbounded consumption. OWASP has also begun publishing material specifically on agentic AI.",
    },
    {
      type: "p",
      text: "Prompt injection heads the list. OWASP distinguishes **direct** injection, where a user's input alters the model's behaviour, from **indirect** injection, where instructions are hidden in content the model reads — a web page, an email, a document. Indirect injection is the bigger worry for automations, because the attacker never needs access to your system; they only need your agent to read something they wrote.",
    },
    {
      type: "answer",
      question: "Can prompt injection be prevented?",
      text: "Not completely, with current technology. The UK's National Cyber Security Centre warns that, unlike SQL injection, prompt injection may never be fully mitigated, because language models do not reliably separate instructions from data. The practical approach is to reduce its likelihood and, above all, limit its impact: restrict what the model can access and do, and require approval for consequential actions.",
    },
    {
      type: "p",
      text: "The NCSC's December 2025 blog describes LLMs as “inherently confusable” deputies. It suggests that when a model processes content from a party, its privileges should drop to that party's level — so an agent reading inbound email should not hold privileged tools — and cautions against deny-list filtering of phrases like “ignore previous instructions”.",
    },

    { type: "h2", text: "Least privilege for agents and automations" },
    {
      type: "p",
      text: "OWASP's “excessive agency” entry identifies three root causes of damaging agent actions: excessive functionality (tools the task does not need), excessive permissions (access broader than necessary) and excessive autonomy (high-impact actions without confirmation). Each maps to a control.",
    },
    {
      type: "steps",
      title: "Applying least privilege",
      items: [
        { title: "Minimise tools", text: "Expose only the functions the task requires. A summarising agent needs read access, not a delete function." },
        { title: "Prefer narrow tools", text: "Give an agent a specific “create draft invoice” action rather than general database or shell access." },
        { title: "Scope credentials", text: "Use dedicated service accounts with read-only or limited scopes, never an administrator's personal key." },
        { title: "Act in the user's context", text: "Where an agent acts for a user, enforce that user's own permissions downstream rather than a shared high-privilege identity." },
        { title: "Gate high-impact actions", text: "Require human approval before sending external messages, moving money, deleting data or changing access." },
      ],
    },
    {
      type: "p",
      text: "Crucially, authorisation must be enforced by your systems, not by instructions to the model. A system prompt saying “never issue refunds over £100” is a request; an API that rejects refunds over £100 from the agent's account is a control. Treat all model output as untrusted input too — validate it before it reaches a database, a browser or another system, which addresses OWASP's improper output handling risk. Our article on [AI agents vs traditional chatbots](/blog/ai-agents-vs-chatbots) explains how agent capabilities differ from simpler bots.",
    },

    { type: "h2", text: "Logging, evaluation and monitoring" },
    {
      type: "p",
      text: "You cannot secure what you cannot see. The NCSC recommends logging enough to detect suspicious activity, potentially including full model inputs and outputs, tool use and API calls, and notes that failed tool calls can be an early sign of an attacker probing. Logs also serve quality: they are the raw material for evaluating whether an automation still performs as intended.",
    },
    {
      type: "ul",
      items: [
        "**Log** prompts, retrieved context, outputs, tool calls, approvals and errors, with retention and access controls appropriate to their sensitivity.",
        "**Evaluate before launch** against a test set that includes normal cases, edge cases and adversarial inputs such as documents containing hidden instructions.",
        "**Re-evaluate on change** — whenever the model, prompt, tools or data sources change.",
        "**Set limits** on request volume and spend to contain runaway loops and abuse (OWASP's unbounded consumption risk).",
        "**Alert** on anomalies: spikes in tool calls, repeated failures, unusual destinations for outbound messages.",
      ],
    },
    {
      type: "p",
      text: "These controls sit alongside, not instead of, ordinary security hygiene for the systems an automation touches — MFA, patching and secure configuration, covered in our guide to [website security and performance](/blog/website-security-and-performance).",
    },

    { type: "h2", text: "Incident response for AI systems" },
    {
      type: "p",
      text: "Assume something will eventually go wrong, and add an AI-specific section to your incident plan.",
    },
    {
      type: "ol",
      items: [
        "**Contain:** have a documented kill switch for each automation — disable the workflow, revoke its credentials, or switch to manual handling.",
        "**Investigate:** use logs to establish what inputs triggered the behaviour, which tools were called and what data was exposed.",
        "**Notify:** assess whether a personal data breach has occurred. The ICO asks organisations to report breaches likely to pose a risk to people's rights and freedoms as soon as possible and, where feasible, within 72 hours.",
        "**Fix:** tighten permissions, add validation or approval steps, and add the triggering input to your evaluation test set.",
        "**Review:** record lessons and update the risk assessment for similar automations.",
      ],
    },
  ],
  faqs: [
    {
      question: "What is the OWASP Top 10 for LLM Applications?",
      answer:
        "It is a community-maintained list of the most critical security risks for applications built on large language models, published by the OWASP GenAI Security Project. The 2025 edition covers risks including prompt injection, sensitive information disclosure, supply chain, improper output handling, excessive agency and unbounded consumption, each with prevention guidance.",
    },
    {
      question: "Do I need a DPIA before deploying an AI automation?",
      answer:
        "If it processes personal data in a way likely to result in high risk — for example profiling, decisions about individuals or sensitive data — very probably yes. The ICO lists AI as an innovative technology that, combined with other risk factors, indicates a DPIA is required. Even when not mandatory, a DPIA is a useful discipline. This is not legal advice.",
    },
    {
      question: "Is it safe to connect an AI agent to my email or CRM?",
      answer:
        "It can be, with constraints. Give the agent its own limited account, expose only the actions it needs, require approval before it sends external messages or changes records in bulk, and log everything. Be especially careful when the agent reads inbound content, since that is the main route for indirect prompt injection.",
    },
    {
      question: "Can a security tool stop prompt injection?",
      answer:
        "Filters and classifiers can reduce some attacks, but the UK NCSC advises being extremely sceptical of any supplier claiming to stop prompt injection outright. Rely on architecture — least privilege, separation of untrusted content, output validation and human approval — to limit what a successful attack could achieve.",
    },
  ],
  conclusion: [
    "Secure AI automation is less about exotic defences than about disciplined implementation: know what data flows where, choose vendors deliberately, give every automation the smallest set of permissions that works, assume untrusted content will try to manipulate the model, and keep the logs and kill switches you will need on a bad day.",
    "If you want automations designed with these controls from the start, our [AI automation team](/services/ai-automation) builds and reviews AI workflows and agents with security and data protection in mind, and our [web development team](/services/website-development) can harden the systems they connect to.",
  ],
  sources: [
    { title: "OWASP Top 10 for LLM Applications 2025", publisher: "OWASP GenAI Security Project", url: "https://genai.owasp.org/llm-top-10/" },
    { title: "LLM01:2025 Prompt Injection", publisher: "OWASP GenAI Security Project", url: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/" },
    { title: "LLM06:2025 Excessive Agency", publisher: "OWASP GenAI Security Project", url: "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/" },
    { title: "Prompt injection is not SQL injection (it may be worse)", publisher: "National Cyber Security Centre", url: "https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection", date: "2025-12-08" },
    { title: "Guidance on AI and data protection", publisher: "Information Commissioner's Office", url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/", date: "2023-03-15" },
    { title: "When do we need to do a DPIA?", publisher: "Information Commissioner's Office", url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/when-do-we-need-to-do-a-dpia/" },
    { title: "Report a personal data breach", publisher: "Information Commissioner's Office", url: "https://ico.org.uk/for-organisations/report-a-breach/personal-data-breach/" },
    { title: "AI RMF Core", publisher: "NIST Trustworthy and Responsible AI Resource Center", url: "https://airc.nist.gov/airmf-resources/airmf/5-sec-core/" },
    { title: "EU AI Act Omnibus Agreement — Postponed High-Risk Deadlines and Other Key Changes", publisher: "Gibson Dunn", url: "https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/" },
    { title: "EU AI Act: key amendments adopted under Digital Omnibus package", publisher: "Loyens & Loeff", url: "https://www.loyensloeff.com/fr/insights/news--events/news/eu-ai-act-key-amendments-adopted-under-digital-omnibus-package/", date: "2026-06-30" },
  ],
  related: ["ai-agents-vs-chatbots", "building-an-ai-ready-business", "website-security-and-performance", "automating-repetitive-business-operations"],
  services: ["ai-automation", "website-development"],
  tools: [],
};
