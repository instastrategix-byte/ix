import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "agent-control-planes-vendor-platforms",
  headline: "OpenAI, Anthropic, Google and Microsoft all launched agent management platforms in 2026. Here is what changed for automation teams",
  subtitle:
    "Between February and May 2026 the big four AI vendors shifted from selling agent builders to selling places to run, identify and govern agents. We compare what each launched and what it means for buyers.",
  metaTitle: "Agent platforms 2026: OpenAI, Google, Microsoft",
  metaDescription:
    "OpenAI Frontier, Claude Managed Agents, Gemini Enterprise Agent Platform and Microsoft Agent 365 compared: what each launched in 2026 and what teams should do.",
  category: "ai-agents-automation",
  tags: ["ai-agents", "workflow-automation", "agent-protocols", "cybersecurity"],
  format: "analysis",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "developing",
    checkedOn: "2026-12-10",
    note: "Availability is moving: Frontier launched to a limited set of customers, Managed Agents launched in public beta, and parts of Agent 365 were in preview at launch. Check each vendor's current status before buying.",
  },
  takeaways: [
    "OpenAI Frontier (5 February 2026), Claude Managed Agents (8 April), Gemini Enterprise Agent Platform (23 April) and Microsoft Agent 365 general availability (1 May) all landed within three months.",
    "Every one of them gives agents their own identity or scoped permissions, which signals that governance, not model quality, is the new battleground.",
    "Microsoft priced Agent 365 at USD 15 per user per month standalone; Anthropic charges token rates plus $0.08 per session-hour of active runtime.",
    "OpenAI, Google and Microsoft all say their platforms manage agents built elsewhere, which makes open protocols such as MCP and A2A more important.",
  ],
  intro: [
    "For most of 2025, the agent pitch from big AI vendors was about building: SDKs, visual builders and templates. In the first half of 2026 that pitch changed. Within roughly three months, OpenAI, Anthropic, Google and Microsoft each launched a platform focused on running agents in production and controlling what they can do.",
    "The products differ, but the shared direction is clear. Vendors now expect businesses to run many agents, from several suppliers, and they want to be the layer that registers, secures and monitors them. That changes what automation teams should be evaluating.",
  ],
  body: [
    { type: "h2", text: "Four launches in three months" },
    {
      type: "p",
      text: "OpenAI moved first. On 5 February 2026 it introduced [OpenAI Frontier](https://openai.com/index/introducing-openai-frontier/), a platform for building, deploying and managing what it calls AI coworkers. Frontier connects data warehouses, CRMs, ticketing tools and internal apps into a shared business context, gives each agent its own identity, permissions and guardrails, and can run agents locally, in enterprise cloud infrastructure or on OpenAI-hosted runtimes. It launched to a limited set of customers, with HP, Intuit, Oracle, State Farm, Thermo Fisher Scientific and Uber named as early adopters.",
    },
    {
      type: "p",
      text: "Anthropic followed on 8 April with [Claude Managed Agents](https://claude.com/blog/claude-managed-agents), a set of APIs for deploying cloud-hosted agents in which Anthropic runs the harness, sandboxed execution, state and permissions. It arrived in public beta, with multi-agent coordination and self-evaluating outcome-based workflows held back as research previews. Notion, Rakuten and Asana were among the customers named.",
    },
    {
      type: "p",
      text: "Google announced the Gemini Enterprise Agent Platform on 23 April, describing it as the evolution of Vertex AI ([Google Cloud](https://cloud.google.com/blog/products/ai-machine-learning/the-new-gemini-enterprise-one-platform-for-agent-development)). It bundles agent development, an improved runtime for persistent agents, agent-to-agent orchestration and governance features, including Agent Identity, which assigns every agent a unique cryptographic ID, and Agent Gateway for securing agent-to-data interactions. Google says it supports both A2A and MCP.",
    },
    {
      type: "p",
      text: "Microsoft made Agent 365 generally available on 1 May, calling it a control plane to observe, govern and secure agents, including those from partners ([Microsoft Security Blog](https://www.microsoft.com/en-us/security/blog/2026/05/01/microsoft-agent-365-now-generally-available-expands-capabilities-and-integrations/)). It is included in Microsoft 365 E7 or sold standalone at USD 15 per user per month. Some pieces, such as registry sync with AWS Bedrock and Google Cloud, were still in public preview at that point.",
    },
    {
      type: "table",
      caption: "What each vendor launched (status as of each announcement)",
      head: ["Platform", "Launched", "Status at launch", "Governance emphasis"],
      rows: [
        ["OpenAI Frontier", "5 Feb 2026", "Limited customers", "Per-agent identity, permissions and guardrails"],
        ["Claude Managed Agents", "8 Apr 2026", "Public beta", "Scoped permissions, identity management, execution tracing"],
        ["Gemini Enterprise Agent Platform", "23 Apr 2026", "Not stated in launch post", "Cryptographic agent IDs, Agent Gateway, Model Armor"],
        ["Microsoft Agent 365", "1 May 2026", "Generally available; some features in preview", "Registry, observability and network controls across agents"],
      ],
    },
    { type: "h2", text: "Why identity and governance became the selling point" },
    {
      type: "p",
      text: "Read the four announcements side by side and the same words recur: identity, permissions, tracing, registry. That is not a coincidence. Once a business has more than a handful of agents touching email, CRM records or payments, the hard questions are who authorised an agent, what it can reach and what it did. Each vendor now treats an agent more like an employee account than a script.",
    },
    {
      type: "compare",
      title: "How the pitch changed",
      left: {
        label: "2025: build an agent",
        items: ["SDKs and visual builders", "One agent, one workflow", "Governance largely left to the customer", "Vendor-specific connectors"],
      },
      right: {
        label: "2026: run a fleet",
        items: ["Hosted runtimes and long-running sessions", "Many agents from several suppliers", "Built-in identity, permissions and audit trails", "Support for open protocols such as MCP and A2A"],
      },
    },
    {
      type: "p",
      text: "The cross-vendor promise is the most consequential part for buyers. OpenAI says Frontier works with agents built in-house or by other vendors; Microsoft lists partner agents from companies including Zendesk and n8n; Google supports A2A for delegation between agents. That only works because of the shared protocols covered in our briefing on [the Agentic AI Foundation](/digital-pulse/agentic-ai-foundation-interoperability-standards).",
    },
    { type: "h2", text: "What it means for automation teams and smaller firms" },
    {
      type: "p",
      text: "Most of these products are aimed at large enterprises, and pricing reflects that. A small business is more likely to meet them indirectly, through the Microsoft 365, Google Workspace or AI assistant subscriptions it already pays for, or through an agency building on top of them. Even so, the governance features set a useful bar for any automation you commission.",
    },
    {
      type: "ul",
      items: [
        "**Choose the control plane before the agents.** If you already run on Microsoft 365 or Google Cloud, their native governance layer may decide which agents are easiest to manage.",
        "**Insist on per-agent credentials.** Avoid automations that run on a shared admin login; every one of these platforms has moved away from that model.",
        "**Ask about portability.** Prefer agents that speak MCP or A2A so you are not locked into one vendor's management layer.",
        "**Budget for runtime, not just seats.** Consumption pricing such as Anthropic's per-session-hour charge means long-running agents cost money while they work.",
      ],
    },
    {
      type: "p",
      text: "If you are mapping which processes to hand to agents first, our guide to [automating repetitive business operations](/blog/automating-repetitive-business-operations) is a good starting point, and our [AI automation service](/services/ai-automation) can help you select and govern a platform.",
    },
    { type: "h2", text: "What we do not yet know" },
    {
      type: "p",
      text: "Several of these launches came with limited or beta availability, and vendors continued to add features after launch, so check current status before committing. It is also unclear how well cross-vendor management works in practice: the announcements describe intent and named partners, but there is little independent evidence yet of one vendor's control plane fully governing another's agents. Expect pricing and packaging to keep shifting through 2027.",
    },
  ],
  faqs: [
    {
      question: "Do I need one of these platforms to use AI agents?",
      answer:
        "No. Many agents run inside tools you already use. These platforms matter most once you have several agents from different suppliers and need one place to control and audit them.",
    },
    {
      question: "Which platform is best?",
      answer:
        "It depends mainly on your existing stack. The platform that matches the cloud and productivity suite you already use usually has the lowest integration and governance cost.",
    },
  ],
  sources: [
    {
      title: "Introducing OpenAI Frontier",
      publisher: "OpenAI",
      url: "https://openai.com/index/introducing-openai-frontier/",
      date: "2026-02-05",
      kind: "primary",
    },
    {
      title: "Claude Managed Agents: get to production 10x faster",
      publisher: "Anthropic",
      url: "https://claude.com/blog/claude-managed-agents",
      date: "2026-04-08",
      kind: "primary",
    },
    {
      title: "The new Gemini Enterprise: one platform for agent development, orchestration, and governance",
      publisher: "Google Cloud",
      url: "https://cloud.google.com/blog/products/ai-machine-learning/the-new-gemini-enterprise-one-platform-for-agent-development",
      date: "2026-04-23",
      kind: "primary",
    },
    {
      title: "Microsoft Agent 365, now generally available, expands capabilities and integrations",
      publisher: "Microsoft",
      url: "https://www.microsoft.com/en-us/security/blog/2026/05/01/microsoft-agent-365-now-generally-available-expands-capabilities-and-integrations/",
      date: "2026-05-01",
      kind: "primary",
    },
  ],
  relatedPulse: ["agentic-ai-foundation-interoperability-standards", "ai-agents-business-trends"],
  relatedBlog: ["automating-repetitive-business-operations", "ai-automation-security", "building-an-ai-ready-business"],
  services: ["ai-automation"],
  tools: [],
};
