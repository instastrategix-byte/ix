import type { Article } from "../types";

export const article: Article = {
  slug: "ai-agents-vs-chatbots",
  title: "AI Agents vs Traditional Chatbots",
  metaTitle: "AI Agents vs Chatbots: Differences and When to Use Each",
  metaDescription:
    "Scripted bots, LLM chatbots and AI agents compared: what each can do, the risks of giving software tools and autonomy, and how to design human handoff.",
  excerpt:
    "Not every conversational system is an agent, and not every problem needs one. A practical comparison of scripted bots, LLM chatbots and tool-using agents — and how to choose.",
  category: "AI & Automation",
  primaryKeyword: "ai agents vs chatbots",
  relatedKeywords: [
    "what is the difference between an ai agent and a chatbot",
    "when should you use an ai agent",
    "rule-based chatbot vs llm chatbot",
    "ai agent human handoff design",
    "risks of autonomous ai agents",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "There are three distinct things sold under the 'chatbot' label: scripted decision-tree bots, LLM chatbots that converse and answer, and agents that use tools to take actions towards a goal.",
    "The defining feature of an agent is not fluency but control: the model decides which steps to take and which tools to call, and can change the state of other systems.",
    "Agents are worth their extra cost and risk only where rules have become unmanageable, decisions depend on context, or inputs are unstructured; otherwise a simpler system is better.",
    "Design for failure from the start: limit tool permissions, require human approval for high-impact actions, and make handoff to a person fast and seamless.",
  ],
  intro: [
    "Vendors now describe almost every conversational product as an \"AI agent\". The label covers everything from a menu-driven widget on a pricing page to software that can read a customer's account, issue a refund and update the order system without anyone watching. Those are very different things, with very different costs, risks and appropriate uses.",
    "This article separates the categories, compares what each can and cannot do, and sets out how to decide which one a given problem needs. It closes with the design decisions — permissions, guardrails and human handoff — that matter most once software is allowed to act rather than just talk.",
  ],
  body: [
    { type: "h2", text: "Three generations of conversational software" },
    {
      type: "p",
      text: "It helps to treat the market as three categories rather than two. Each one can be the right answer; the mistake is buying the third when the problem only needs the first.",
    },
    { type: "h3", text: "Scripted or rule-based bots" },
    {
      type: "p",
      text: "These follow a decision tree written by a person: buttons, keyword matches and fixed responses. They cannot understand a question phrased in an unexpected way, but they also cannot invent an answer. For narrow tasks — booking a slot, checking opening hours, choosing a department — their predictability is a strength.",
    },
    { type: "h3", text: "LLM chatbots" },
    {
      type: "p",
      text: "A chatbot built on a large language model understands varied phrasing and generates natural replies, often grounded in a knowledge base. It answers questions but does not usually change anything in your systems. Its main risk is a confident, wrong answer.",
    },
    { type: "h3", text: "AI agents" },
    {
      type: "p",
      text: "OpenAI's practical guide to building agents defines them as \"systems that independently accomplish tasks on your behalf\", and draws a clear line: applications that use a language model but do not let it control workflow execution — it gives simple chatbots and single-turn LLM calls as examples — are not agents. Anthropic makes a similar distinction between workflows, where models and tools follow predefined code paths, and agents, where the model dynamically directs its own process and tool use.",
    },
    {
      type: "answer",
      question: "What is the difference between an AI agent and a chatbot?",
      text: "A chatbot converses: it answers questions, either from a script or by generating text from a language model. An AI agent pursues a goal: a model decides which steps to take, calls tools such as APIs or databases to gather information and act, checks results and continues until the task is done or it hands back to a person. Agents can change things; chatbots mostly inform.",
    },

    { type: "h2", text: "Side-by-side comparison" },
    {
      type: "table",
      caption: "How the three categories differ in practice",
      head: ["Dimension", "Scripted bot", "LLM chatbot", "AI agent"],
      rows: [
        ["Understands free-form language", "Poorly", "Well", "Well"],
        ["Takes actions in other systems", "Only pre-built ones", "Rarely", "Yes, via tools it selects"],
        ["Predictability", "High", "Medium", "Lower; varies run to run"],
        ["Main failure mode", "Dead ends and frustration", "Plausible but wrong answers", "Wrong actions, compounding errors"],
        ["Build and running cost", "Low", "Moderate", "Higher: more calls, testing and monitoring"],
        ["Best suited to", "Narrow, repetitive flows", "Answering questions from known content", "Multi-step tasks needing judgement"],
      ],
    },
    {
      type: "p",
      text: "The cost row is easy to underestimate. Anthropic notes that agentic systems often trade latency and cost for better task performance, and that greater autonomy brings higher costs and the potential for compounding errors — one wrong step early in a run can send every later step in the wrong direction.",
    },

    { type: "h2", text: "When an agent is genuinely the right choice" },
    {
      type: "p",
      text: "OpenAI's guide suggests prioritising agents for workflows that have resisted traditional automation, and names three signals: complex decision-making involving judgement and exceptions; rule sets that have become unwieldy and error-prone to maintain; and heavy reliance on unstructured data such as documents and natural-language conversations. It adds that if a use case does not clearly meet these criteria, a deterministic solution may suffice.",
    },
    {
      type: "ol",
      items: [
        "**Can the task be written as a flowchart?** If yes, build a workflow or a scripted bot. An agent adds cost without adding value.",
        "**Is the main job answering questions from known content?** An LLM chatbot grounded in your knowledge base is probably enough.",
        "**Does the task need several steps across systems, with choices that depend on what is found along the way?** This is where an agent can earn its place.",
        "**What is the worst action it could take?** If the answer is expensive or irreversible, plan human approval for that action before anything else.",
      ],
    },
    {
      type: "p",
      text: "A practical example: a customer asks to change a delivery address. A scripted bot can collect the new address and create a ticket. An LLM chatbot can explain the policy. An agent could look up the order, check whether it has shipped, update the address if allowed, and confirm — but only if it has been given those tools and the permissions to use them. Whether that is worth building depends on volume and on how costly a mistake would be. Our guide to [AI-powered customer support systems](/blog/ai-customer-support-systems) looks at this trade-off across a whole support operation.",
    },

    { type: "h2", text: "The risks that come with autonomy" },
    {
      type: "p",
      text: "Giving software the ability to act raises the stakes of its mistakes. The OWASP Top 10 for LLM Applications lists **excessive agency** as a distinct risk: a system performing damaging actions in response to unexpected, ambiguous or manipulated model output, whether the cause is a hallucination or a prompt injection. OWASP attributes it to three root causes — excessive functionality, excessive permissions and excessive autonomy.",
    },
    {
      type: "p",
      text: "Even answer-only bots carry liability. In *Moffatt v. Air Canada* (2024 BCCRT 149), a British Columbia tribunal considered a website chatbot that told a customer he could claim a bereavement fare refund after travelling, which was not the airline's policy. Air Canada argued it could not be held liable for information provided by one of its agents, including the chatbot. The tribunal rejected that, found the airline had not taken reasonable care to ensure the chatbot was accurate, and awarded the customer a partial refund plus interest and fees. If a business is accountable for what its chatbot says, it will certainly be accountable for what its agent does.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "An agent's permissions are your attack surface",
      text: "Anything an agent can do, a manipulated input might persuade it to do. Grant only the tools and data access a task needs, and enforce authorisation in the systems it calls rather than trusting the model to decide what it is allowed to do.",
    },

    { type: "h2", text: "Design considerations: guardrails and human handoff" },
    {
      type: "steps",
      title: "Five design decisions to make before launch",
      items: [
        { title: "Scope the tools", text: "List every tool the system can call and remove any it does not need. Prefer read-only access where the task only requires looking things up." },
        { title: "Classify actions by risk", text: "Mark which actions are reversible and low-cost, and which are sensitive or irreversible, such as refunds, cancellations or payments." },
        { title: "Set approval points", text: "Require a person to approve high-impact actions. OWASP recommends human-in-the-loop control for exactly this purpose." },
        { title: "Define stopping conditions", text: "Cap retries and steps. OpenAI suggests escalating to a person when an agent exceeds failure thresholds, such as repeatedly failing to understand what a customer wants." },
        { title: "Make handoff seamless", text: "Pass the full conversation and what the system has already tried to the human, so the customer never has to repeat themselves." },
      ],
    },
    {
      type: "p",
      text: "Anthropic recommends extensive testing in sandboxed environments with appropriate guardrails before agents go live, and building them so they can pause for human feedback at checkpoints. In practice that means running the agent against realistic test cases — including awkward and adversarial ones — and reviewing its logs before it ever touches a live customer account. Our article on [AI automation implementation and security](/blog/ai-automation-security) covers access control, logging and prompt injection defences in more detail.",
    },
    {
      type: "p",
      text: "Finally, decide who is accountable. Agents shift work from doing tasks to supervising them, which changes job roles; [human teams and AI](/blog/human-teams-and-ai) discusses how to divide that responsibility sensibly.",
    },

    { type: "h2", text: "Choosing for your business" },
    {
      type: "flow",
      title: "A simple escalation path",
      items: ["Scripted flow", "LLM answers from your content", "Agent with read-only tools", "Agent with approved actions", "Wider autonomy, if earned"],
    },
    {
      type: "p",
      text: "Move along this path one stage at a time, and only when the previous stage has evidence behind it: resolution rates, error rates and customer feedback you have actually measured. Many businesses will find the second or third stage gives them most of the benefit at a fraction of the risk. If you are still deciding where automation fits at all, start with our guide to [AI automation for small and medium businesses](/blog/ai-automation-for-business).",
    },
  ],
  faqs: [
    {
      question: "Is ChatGPT an AI agent or a chatbot?",
      answer:
        "It depends on how it is being used. Answering questions in a conversation is chatbot behaviour. When an assistant is given tools — browsing, running code, acting in connected apps — and decides for itself which to use to complete a task, it is behaving as an agent. The same model can power both.",
    },
    {
      question: "Are rule-based chatbots obsolete?",
      answer:
        "No. For narrow, high-volume tasks such as booking appointments or routing enquiries, a scripted flow is cheaper, faster and more predictable than a language model. Many effective systems use a scripted layer for structured steps and a language model only where free-form understanding is needed.",
    },
    {
      question: "Can an AI agent be held legally responsible for its mistakes?",
      answer:
        "Generally the business deploying it remains responsible. In Moffatt v. Air Canada, a tribunal rejected the airline's argument that it was not liable for its chatbot's misinformation. Treat any system that speaks or acts for you as part of your business, with the same duty of care.",
    },
    {
      question: "How do I stop an AI agent doing something harmful?",
      answer:
        "Limit what it can do in the first place: give it the fewest tools and narrowest permissions possible, enforce authorisation in downstream systems, require human approval for high-impact actions, cap its retries, and log every action so problems can be traced and reversed.",
    },
  ],
  conclusion: [
    "The useful question is not \"chatbot or agent?\" but \"how much autonomy does this task justify?\" Scripted bots, LLM chatbots and agents each have a place. Choosing the least powerful option that solves the problem keeps costs down and keeps failures small, and you can always add capability once you have evidence it is needed.",
    "If you are weighing up a conversational system or an agent for your business, our [AI automation service](/services/ai-automation) can help you scope the right level of autonomy, design the guardrails and build the handoff to your team.",
  ],
  sources: [
    { title: "A practical guide to building agents", publisher: "OpenAI", url: "https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf" },
    { title: "Building effective agents", publisher: "Anthropic", url: "https://www.anthropic.com/engineering/building-effective-agents", date: "2024-12-19" },
    { title: "LLM06:2025 Excessive Agency", publisher: "OWASP Gen AI Security Project", url: "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/" },
    { title: "AI Gone Wild: Airline Has to Honor a Refund Policy Its Chatbot Fabricated", publisher: "Manatt, Phelps & Phillips", url: "https://manatt.com/insights/newsletters/advertising-law/ai-gone-wild-airline-has-to-honor-a-refund-policy", date: "2024-02-28" },
  ],
  related: ["ai-customer-support-systems", "ai-automation-security", "human-teams-and-ai", "ai-automation-for-business"],
  services: ["ai-automation"],
  tools: [],
};
