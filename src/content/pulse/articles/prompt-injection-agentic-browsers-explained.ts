import type { PulseArticle } from "../types";

export const article: PulseArticle = {
  slug: "prompt-injection-agentic-browsers-explained",
  headline: "Prompt Injection in AI Browsers Explained: Why Security Agencies Say It May Never Be Fully Fixed",
  subtitle:
    "Browser agents that read web pages can be steered by hidden instructions on those pages. Here is what the UK NCSC, the Five Eyes agencies, OWASP and Google have said, and what businesses should do.",
  metaTitle: "Prompt Injection and AI Browsers Explained",
  metaDescription:
    "Why AI browser agents can be hijacked by instructions hidden in web pages, what NCSC, CISA and OWASP advise, and the controls businesses should put in place now.",
  category: "technology-software",
  tags: ["cybersecurity", "ai-browsers", "ai-safety", "ai-agents"],
  format: "explainer",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: "pulse-desk",
  verification: {
    status: "verified",
    checkedOn: "2026-12-10",
    note: "Vendor defences change frequently. The guidance cited here reflects each organisation's position on its publication date.",
  },
  takeaways: [
    "Indirect prompt injection happens when an AI agent treats text on a web page, email or file as an instruction from its user.",
    "The UK NCSC argued in December 2025 that, unlike SQL injection, prompt injection may never be totally mitigated, so the aim is to limit likelihood and impact.",
    "Six Five Eyes agencies published joint guidance on adopting agentic AI on 1 May 2026, urging firms to restrict agent autonomy and layer defences.",
    "Google's Chrome agent design adds a separate checking model, limits on which sites the agent may act on and confirmations before purchases.",
    "For businesses, the practical controls are policy and permissions: decide where staff may use browser agents, keep them away from privileged accounts and require human approval for consequential actions.",
  ],
  intro: [
    "AI browsers promise to read pages, fill in forms and complete tasks on your behalf. The same ability creates a new kind of security problem. If an agent reads a web page that contains hidden instructions, it may follow them, while acting with your logged-in access to email, banking or business systems.",
    "This is called indirect prompt injection, and through 2025 and 2026 it moved from a research topic to the subject of formal government guidance. Google's Chrome security team calls it the primary new threat facing all agentic browsers. This explainer sets out what it is, why experts doubt it can be eliminated, and what organisations should do while the technology matures.",
  ],
  body: [
    { type: "h2", text: "What indirect prompt injection is" },
    {
      type: "answer",
      question: "What is prompt injection in an AI browser?",
      text: "It is an attack in which instructions planted in content the agent reads, such as a web page, comment, email or image, are treated by the AI model as if they came from the user. The agent may then take actions the user never asked for, using the user's own access.",
    },
    {
      type: "p",
      text: "The [OWASP Top 10 for LLM applications](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) ranks prompt injection first and separates two forms. Direct injection comes from what a user types. Indirect injection arrives through external content the model ingests, which is exactly what a browser agent does all day.",
    },
    {
      type: "flow",
      title: "How an indirect injection unfolds",
      items: ["User asks agent to do a task", "Agent reads a page with hidden text", "Model mistakes text for instructions", "Agent acts with the user's access"],
    },

    { type: "h2", text: "What researchers have demonstrated" },
    {
      type: "p",
      text: "Brave's security team published a series of findings on AI browsers in 2025. In an [October 2025 post](https://brave.com/blog/unseeable-prompt-injections/), it described instructions hidden in images as faint text that people would not notice but that the browser's text extraction would pass to the model. It reported that, in Perplexity's Comet, a user taking a screenshot of such an image and asking about it could trigger the hidden commands, and that in another browser, Fellou, simply asking the agent to open a page sent that page's content to the model in a way that could override the user's intent.",
    },
    {
      type: "p",
      text: "Brave's central point is the one businesses should take away. Long-standing browser protections such as the same-origin policy assume a web page cannot act on your other accounts. An agent that operates with your signed-in sessions breaks that assumption, which puts email, banking and cloud storage within reach of a malicious page.",
    },

    { type: "h2", text: "Why the NCSC says it is not like SQL injection" },
    {
      type: "p",
      text: "On 8 December 2025 the UK's National Cyber Security Centre published [a blog post](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection) arguing that comparing prompt injection to SQL injection is misleading. SQL injection can be properly fixed with parameterised queries, because databases can keep instructions and data apart. Large language models, the NCSC explained, do not enforce a security boundary between instructions and data inside a prompt.",
    },
    {
      type: "p",
      text: "The agency suggests treating a model as an \"inherently confusable deputy\" and designing around that. Its recommendations include assuming that anyone who can feed content to the model can reach the same tools the model can, preferring deterministic safeguards outside the model, reducing a model's privileges to those of whoever supplied the content it is processing, and being sceptical of any product that claims to stop prompt injection outright.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "If the residual risk is unacceptable",
      text: "The NCSC is explicit that if a system cannot tolerate the remaining risk of prompt injection, a large language model may not be the right tool for that job.",
    },

    { type: "h2", text: "What government agencies and vendors now recommend" },
    {
      type: "p",
      text: "On 1 May 2026, CISA, the NSA, Australia's ACSC, the Canadian Centre for Cyber Security, New Zealand's NCSC and the UK NCSC jointly released [Careful Adoption of Agentic AI Services](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/41544ff). The agencies point to privilege escalation, emergent behaviour and accountability gaps as risks, and recommend folding agentic AI into existing security frameworks, avoiding broad or unrestricted agent access to sensitive data and critical systems, layering defences with strong identity management and oversight, and continuous threat modelling and monitoring.",
    },
    {
      type: "p",
      text: "Vendors are building along the same lines. Google's [Chrome security post](https://blog.google/security/architecting-security-for-agentic/) of 8 December 2025 describes several layers for Gemini's agent in Chrome:",
    },
    {
      type: "table",
      caption: "Defences Google describes for agentic Chrome",
      head: ["Layer", "What it does"],
      rows: [
        ["User Alignment Critic", "A separate Gemini-based model checks each proposed action against the user's goal, seeing action metadata rather than untrusted web content"],
        ["Agent Origin Sets", "Limits which sites the agent may read from and which it may act on"],
        ["User confirmations", "Pauses before sensitive sites such as banking or medical pages, before password-manager sign-ins and before purchases or payments"],
        ["Injection classifier", "Checks pages the agent sees for indirect prompt injection, in parallel with planning"],
        ["Testing and rewards", "Continuous automated red teaming, and bug bounty payments of up to $20,000 for breaking these boundaries"],
      ],
    },
    {
      type: "p",
      text: "OWASP's own mitigation list is consistent with this: least privilege, human approval for high-risk actions, clearly separating untrusted content and regular adversarial testing, while acknowledging no method is foolproof.",
    },

    { type: "h2", text: "What businesses should do now" },
    {
      type: "steps",
      title: "Practical controls for teams using AI browsers",
      items: [
        { title: "Set a usage policy", text: "Decide which AI browsers and agent features staff may use, and for what. Treat agent features as a separate approval from ordinary browsing." },
        { title: "Separate privileged work", text: "Keep agents away from sessions signed in to admin consoles, finance tools, CMS logins and customer data. Brave recommends isolating agentic browsing from regular browsing." },
        { title: "Keep a human in the loop", text: "Require people to confirm payments, account changes, messages sent on the company's behalf and data exports." },
        { title: "Review vendor claims", text: "Ask suppliers how they reduce prompt injection risk, not whether they prevent it, in line with NCSC advice." },
        { title: "Log and monitor", text: "Where tools allow it, record agent actions so unusual behaviour can be spotted and investigated." },
      ],
    },
    {
      type: "p",
      text: "If you are building agents into your own workflows, the same principles apply. Our guide to [AI automation security](/blog/ai-automation-security) covers permissions and approvals in more depth, and our [AI automation team](/services/ai-automation) designs workflows with human checkpoints by default.",
    },
    {
      type: "p",
      text: "Website owners have a part to play too. User-generated areas such as reviews, comments and forums are where hidden instructions are easiest to plant, so moderation and sanitising of user content matter more when visitors' agents may read it. For the wider picture of how AI browsers are reshaping site traffic, see our analysis of the [AI browser shake-out](/digital-pulse/ai-browser-shakeout-what-it-means-for-websites).",
    },
  ],
  faqs: [
    {
      question: "Are some AI browsers safe from prompt injection?",
      answer: "No vendor claims complete protection, and the NCSC advises scepticism towards anyone who does. Products differ in how many layers they add, such as confirmations, site restrictions and checking models, which reduce risk rather than remove it.",
    },
    {
      question: "Should we ban AI browsers at work?",
      answer: "That is a risk decision for each organisation. A common middle path is to allow them for low-risk research while blocking agent features in sessions with access to sensitive systems, and to review the policy as vendors' defences mature.",
    },
  ],
  sources: [
    {
      title: "Prompt injection is not SQL injection (it may be worse)",
      publisher: "National Cyber Security Centre (UK)",
      url: "https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection",
      date: "2025-12-08",
      kind: "primary",
    },
    {
      title: "CISA and Partners Release Guidance on Adopting Agentic AI Services",
      publisher: "Cybersecurity and Infrastructure Security Agency",
      url: "https://content.govdelivery.com/accounts/USDHSCISA/bulletins/41544ff",
      date: "2026-05-01",
      kind: "primary",
    },
    {
      title: "Careful adoption of agentic AI services",
      publisher: "National Cyber Security Centre (New Zealand)",
      url: "https://www.ncsc.govt.nz/protect-your-organisation/careful-adoption-of-agentic-ai-services/",
      date: "2026-05-01",
      kind: "primary",
    },
    {
      title: "Architecting security for agentic capabilities in Chrome",
      publisher: "Google",
      url: "https://blog.google/security/architecting-security-for-agentic/",
      date: "2025-12-08",
      kind: "primary",
    },
    {
      title: "LLM01:2025 Prompt Injection",
      publisher: "OWASP Gen AI Security Project",
      url: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/",
      kind: "primary",
    },
    {
      title: "Unseeable prompt injections in screenshots: more vulnerabilities in Comet and other AI browsers",
      publisher: "Brave",
      url: "https://brave.com/blog/unseeable-prompt-injections/",
      date: "2025-10-21",
      kind: "primary",
    },
  ],
  relatedPulse: ["ai-browser-shakeout-what-it-means-for-websites", "tls-certificate-lifetimes-100-day-limit-2027"],
  relatedBlog: ["ai-automation-security", "website-security-and-performance"],
  services: ["ai-automation", "website-development"],
  tools: [],
};
