import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "agentic-ai-foundation-interoperability-standards",
  headline: "MCP and A2A now share one neutral home as the Agentic AI Foundation grows to ten projects",
  subtitle:
    "In under a year the Linux Foundation's Agentic AI Foundation has gathered the main agent protocols under shared governance, while MCP shipped a breaking, stateless revision. Here is what changed and who needs to act.",
  metaTitle: "Agentic AI Foundation: MCP, A2A and ten projects",
  metaDescription:
    "The Agentic AI Foundation now hosts MCP, A2A and eight other agent projects, and MCP's July 2026 spec went stateless. What changed and what builders should do next.",
  category: "ai-agents-automation",
  tags: ["agent-protocols", "ai-agents", "developer-tools"],
  format: "briefing",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "developing",
    checkedOn: "2026-12-10",
    note: "MCP's deprecated features have at least a twelve-month window from July 2026, and the foundation is still adding projects. Statuses are as of December 2026.",
  },
  takeaways: [
    "The Linux Foundation formed the Agentic AI Foundation (AAIF) on 9 December 2025 with MCP, goose and AGENTS.md as founding projects.",
    "Google's Agent2Agent protocol, at the Linux Foundation since June 2025, became an AAIF hosted project on 17 August 2026.",
    "On 22 October 2026 the AAIF added Agent Skills, Open Responses, OpenEnv and OpenSandbox, taking it to ten projects.",
    "MCP's 2026-07-28 specification retired protocol sessions and deprecated several features, so server and client builders face real migration work.",
  ],
  intro: [
    "A year ago, the protocols that let AI agents talk to tools and to each other were each steered by the company that created them. That has changed quickly. As of December 2026, Anthropic's Model Context Protocol (MCP), Google's Agent2Agent (A2A) protocol and OpenAI's AGENTS.md all sit inside the same vendor-neutral body, the Agentic AI Foundation, run under the Linux Foundation.",
    "For businesses buying or building agent automations, this matters less as an industry politics story and more as a buying signal: the plumbing is consolidating around shared, openly governed standards, and the main one has just had a significant technical overhaul.",
  ],
  body: [
    { type: "h2", text: "How the agent standards ended up under one roof" },
    {
      type: "p",
      text: "The sequence started with A2A. On 23 June 2025, at Open Source Summit North America in Denver, the Linux Foundation launched the Agent2Agent project to host the protocol Google had introduced that April, stating it would remain vendor neutral and citing support from more than 100 technology companies ([Linux Foundation](https://linuxfoundation.org/press/linux-foundation-launches-the-agent2agent-protocol-project-to-enable-secure-intelligent-communication-between-ai-agents)).",
    },
    {
      type: "p",
      text: "Six months later, on 9 December 2025, the Linux Foundation announced the Agentic AI Foundation. Its founding projects were MCP from Anthropic, the goose agent framework from Block and AGENTS.md from OpenAI. Platinum members were AWS, Anthropic, Block, Bloomberg, Cloudflare, Google, Microsoft and OpenAI. At launch, the foundation reported more than 10,000 published MCP servers and said AGENTS.md had been adopted by more than 60,000 open source projects and agent frameworks ([Linux Foundation, December 2025](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation)).",
    },
    {
      type: "flow",
      title: "Timeline of agent protocol governance",
      items: [
        "Jun 2025: A2A moves to Linux Foundation",
        "Dec 2025: AAIF formed with MCP, goose, AGENTS.md",
        "Mar 2026: A2A v1.0 stable spec",
        "Jul 2026: MCP 2026-07-28 spec",
        "Aug 2026: A2A joins AAIF",
        "Oct 2026: AAIF reaches ten projects",
      ],
    },
    {
      type: "p",
      text: "On 17 August 2026, A2A moved from the wider Linux Foundation portfolio into the AAIF as a hosted project. The foundation's announcement said A2A had over 150 backing organisations, that its first stable specification, v1.0, shipped in March 2026 with signed agent cards for identity verification, and that Google Cloud, Microsoft Azure AI Foundry and AWS Bedrock AgentCore support it ([AAIF](https://aaif.io/blog/a2a-joins-aaif)).",
    },
    { type: "h2", text: "Ten projects, and what each layer does" },
    {
      type: "p",
      text: "At AGNTCon + MCPCon North America in San Jose on 22 October 2026, the AAIF added four more projects, bringing its total to ten ([Linux Foundation, October 2026](https://www.linuxfoundation.org/press/agentic-ai-foundation-announces-four-new-projects-agent-skills-open-responses-openenv-and-opensandbox)). The full list in that release is A2A, Agent Router, agentgateway, AGENTS.md, goose, MCP, Agent Skills, Open Responses, OpenEnv and OpenSandbox.",
    },
    {
      type: "table",
      caption: "Selected AAIF projects and the job they do",
      head: ["Project", "Contributed by", "What it standardises"],
      rows: [
        ["Model Context Protocol (MCP)", "Anthropic", "How agents connect to tools, data sources and services"],
        ["Agent2Agent (A2A)", "Google", "How independent agents discover each other, delegate tasks and return results"],
        ["goose", "Block", "An open source, local-first agent framework that uses MCP for integrations"],
        ["Agent Skills", "Anthropic", "Packaged instructions, scripts and resources that agents load on demand"],
        ["Open Responses", "OpenAI", "An interoperable LLM interface across model providers, based on the Responses API"],
        ["OpenSandbox", "Alibaba", "A general-purpose sandbox for running AI applications"],
      ],
    },
    {
      type: "answer",
      question: "Do MCP and A2A compete?",
      text: "No. The AAIF describes them as complementary layers: MCP connects an agent to tools and data, while A2A lets separate agents, possibly from different vendors, hand work to one another.",
    },
    { type: "h2", text: "MCP's July 2026 revision: the change builders must plan for" },
    {
      type: "p",
      text: "Governance is only half the story. On 28 July 2026, MCP's lead maintainers published the 2026-07-28 specification, which turns MCP's core into a stateless protocol ([MCP blog](https://blog.modelcontextprotocol.io/posts/2026-07-28/)). The initialise handshake and the `Mcp-Session-Id` header are retired; each request now carries its protocol version, client identity and capabilities.",
    },
    {
      type: "ul",
      items: [
        "**Sessions:** servers that relied on protocol sessions must instead have tools return an explicit handle the model passes back on later calls.",
        "**Routing:** HTTP requests carry `Mcp-Method` and `Mcp-Name` headers, so gateways can route and meter traffic without reading message bodies.",
        "**Authorisation:** stricter issuer validation, and a move from Dynamic Client Registration (now deprecated but still working) to Client ID Metadata Documents.",
        "**Deprecations:** Roots, Sampling, Logging and the legacy HTTP+SSE transport are deprecated, with a stated minimum window of twelve months.",
        "**SDKs:** the TypeScript, Python, Go and C# SDKs supported the new version at release; Rust support was in beta.",
      ],
    },
    {
      type: "callout",
      tone: "note",
      title: "Who is affected",
      text: "If you only use MCP connectors inside an off-the-shelf assistant, your vendor carries most of this work. If your team or agency built a custom MCP server for your CRM, website or internal data, ask now whether it depends on sessions or deprecated features.",
    },
    { type: "h2", text: "What to do now" },
    {
      type: "steps",
      items: [
        { title: "Inventory your integrations", text: "List every custom MCP server, A2A endpoint or agent connector you run, and who maintains it." },
        { title: "Check spec versions", text: "Ask maintainers which MCP revision each one targets and whether it uses sessions, Sampling or SSE." },
        { title: "Prefer open standards in procurement", text: "When comparing agent tools, favour ones that support MCP and A2A over proprietary connectors." },
        { title: "Schedule the migration", text: "Use the twelve-month deprecation window to plan upgrades rather than waiting for breakage." },
      ],
    },
    {
      type: "p",
      text: "Standard protocols lower switching costs, but they also widen the surface an attacker can reach, so pair any new connector with the controls in our guide to [AI automation security](/blog/ai-automation-security). If you want help auditing or rebuilding integrations, our [AI automation team](/services/ai-automation) and [website development service](/services/website-development) work on exactly this kind of connector. For context on how vendors are packaging these protocols into products, see our analysis of [agent control planes](/digital-pulse/agent-control-planes-vendor-platforms).",
    },
    { type: "h2", text: "What is still unsettled" },
    {
      type: "p",
      text: "Neutral governance does not guarantee convergence. The AAIF now hosts overlapping efforts, and it is too early to know which of the newer projects will see wide adoption. Migration to stateless MCP will also take time across thousands of community servers, so expect mixed versions in the wild through 2027.",
    },
  ],
  faqs: [
    {
      question: "Does Anthropic still control MCP?",
      answer:
        "MCP is now an AAIF project under the Linux Foundation rather than a single-company project. The July 2026 specification was published by its lead maintainers, David Soria Parra and Den Delimarsky, on the project's own blog.",
    },
    {
      question: "Will my existing MCP connectors stop working?",
      answer:
        "Not immediately. Deprecated features keep a minimum twelve-month window, but servers that depend on sessions face the largest changes and should be reviewed.",
    },
  ],
  sources: [
    {
      title: "Linux Foundation Launches the Agent2Agent Protocol Project",
      publisher: "Linux Foundation",
      url: "https://linuxfoundation.org/press/linux-foundation-launches-the-agent2agent-protocol-project-to-enable-secure-intelligent-communication-between-ai-agents",
      date: "2025-06-23",
      kind: "primary",
    },
    {
      title: "Linux Foundation Announces the Formation of the Agentic AI Foundation",
      publisher: "Linux Foundation",
      url: "https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation",
      date: "2025-12-09",
      kind: "primary",
    },
    {
      title: "The 2026-07-28 Specification",
      publisher: "Model Context Protocol Blog",
      url: "https://blog.modelcontextprotocol.io/posts/2026-07-28/",
      date: "2026-07-28",
      kind: "primary",
    },
    {
      title: "A2A joins the Agentic AI Foundation",
      publisher: "Agentic AI Foundation",
      url: "https://aaif.io/blog/a2a-joins-aaif",
      date: "2026-08-17",
      kind: "primary",
    },
    {
      title: "Agentic AI Foundation Announces Four New Projects: Agent Skills, Open Responses, OpenEnv, and OpenSandbox",
      publisher: "Linux Foundation",
      url: "https://www.linuxfoundation.org/press/agentic-ai-foundation-announces-four-new-projects-agent-skills-open-responses-openenv-and-opensandbox",
      date: "2026-10-22",
      kind: "primary",
    },
  ],
  relatedPulse: ["agent-control-planes-vendor-platforms", "ai-agents-business-trends"],
  relatedBlog: ["ai-automation-security", "ai-agents-vs-chatbots"],
  services: ["ai-automation", "website-development"],
  tools: [],
};
