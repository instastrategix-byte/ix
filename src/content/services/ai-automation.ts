import type { ServiceDetail } from "./types";

export const service: ServiceDetail = {
  slug: "ai-automation",
  metaTitle: "AI Automation: Agents, Workflows & CRM Sync",
  metaDescription:
    "AI agents and workflow automation that qualify leads, answer customers and keep your CRM accurate, built with human oversight, GDPR care and proper documentation.",
  headline: "AI automation that takes the busywork off your team, safely",
  standfirst:
    "Lead qualification, chat and voice agents, and workflow automation wired into your CRM, designed with human review where it matters and documented so you stay in control.",
  overview: [
    "Most growing businesses lose time in the gaps between systems. Leads sit in an inbox until someone copies them into the CRM, the same customer questions get answered by hand every day, and reports are stitched together from spreadsheets on a Friday afternoon. None of it is difficult work, but it is slow, error-prone and it pulls people away from the conversations that win business.",
    "Our AI automation work starts with the process, not the technology. We map how work actually flows today, pick the steps where automation is reliable and worth the effort, and only reach for a language model where judgement on unstructured text is genuinely needed. Plenty of the value comes from plain rule-based workflows; AI earns its place on the tasks rules cannot handle, such as reading an enquiry, summarising a call or drafting a reply.",
    "We build with the risks in view. Consequential decisions keep a person in the loop, personal data is handled in line with GDPR, agents get only the access they need, and every automation is tested, monitored and documented so your team can understand it, change it or switch it off without calling us.",
  ],
  signals: [
    "Inbound leads wait hours or days for a first response because someone has to read and route each one.",
    "Your team answers the same customer questions by email, chat or phone every day.",
    "Data is copied by hand between forms, spreadsheets, your CRM and other tools, and it often drifts out of sync.",
    "Sales reps spend more time updating records than talking to prospects.",
    "You have tried an off-the-shelf chatbot and it frustrated customers more than it helped them.",
    "You want to use AI but are unsure how to do it without putting customer data or your reputation at risk.",
  ],
  audience: [
    {
      title: "Service businesses with steady enquiry volume",
      description:
        "Firms that receive enough enquiries each week that triage, qualification and follow-up have become a bottleneck for the team.",
    },
    {
      title: "B2B sales teams",
      description:
        "Teams running HubSpot or Salesforce who want leads enriched, scored and routed consistently, with reps freed from manual data entry.",
    },
    {
      title: "Customer support and operations teams",
      description:
        "Teams handling repeat questions and repetitive back-office steps who want faster responses without losing the human touch on difficult cases.",
    },
    {
      title: "Ecommerce brands",
      description:
        "Stores that want order, returns and product questions answered quickly, and customer data kept in sync across the store, helpdesk and email platform.",
    },
  ],
  notFor: [
    "Processes that are not documented or agreed yet. Automating a process nobody can describe just makes the confusion faster; we can help map it first.",
    "Very low volumes. If a task happens a few times a month, the cost of building and maintaining an automation usually outweighs the time it saves.",
    "Anyone wanting AI to make final decisions on hiring, credit, medical or legal matters without human review. We will not build that.",
  ],
  deliverables: [
    {
      title: "Lead qualification and routing",
      description: "Get every enquiry read, enriched and in front of the right person quickly.",
      items: [
        "Qualification criteria agreed with sales and turned into scoring rules",
        "AI reading of free-text enquiries to extract intent, budget signals and urgency",
        "Enrichment from company data sources where lawful and useful",
        "Routing and assignment rules with instant notifications to owners",
        "Automated first-response emails reviewed and approved by your team",
      ],
    },
    {
      title: "Chat and voice agents",
      description: "Agents that answer common questions accurately and hand over cleanly when they should.",
      items: [
        "Website chat agent grounded in your own approved knowledge base",
        "Voice agent for call answering, booking and message taking",
        "Escalation rules and human handover with full conversation context",
        "Guardrails on topics, tone and actions the agent may take",
        "Clear disclosure to customers that they are talking to an AI",
      ],
    },
    {
      title: "Workflow automation and CRM sync",
      description: "Remove copy-and-paste work and keep systems agreeing with each other.",
      items: [
        "Process mapping of current workflows with automation candidates prioritised",
        "Integrations between forms, CRM, helpdesk, email and finance tools",
        "Two-way CRM sync with deduplication and field mapping",
        "Call and meeting summaries logged to the right CRM record",
        "Error handling, retries and alerts when a step fails",
      ],
    },
    {
      title: "Responsible AI and security",
      description: "Safeguards that make automation something you can trust and defend.",
      items: [
        "Human-in-the-loop review steps for consequential actions",
        "Data protection review covering lawful basis, data minimisation and processor agreements",
        "Prompt-injection defences, input validation and least-privilege access for agents",
        "Evaluation test sets run before launch and after every significant change",
        "Logging and monitoring of agent outputs, costs and failure rates",
      ],
    },
    {
      title: "Handover and documentation",
      description: "Everything your team needs to own what we build.",
      items: [
        "Plain-English documentation of each workflow, its triggers and its owners",
        "Prompt and configuration library under version control",
        "Runbook for common failures and how to pause an automation",
        "Training session for the people who will operate and adjust it",
      ],
    },
  ],
  process: [
    {
      title: "Discovery and process mapping",
      timing: "Weeks 1–2",
      description:
        "We interview the people who do the work, map current processes step by step, review your systems and data, and identify where automation is reliable, lawful and worth building.",
      outputs: ["Process maps", "Prioritised automation shortlist", "Data protection notes"],
    },
    {
      title: "Design and sign-off",
      timing: "Weeks 2–3",
      description:
        "For each priority workflow we define triggers, logic, where AI is used and why, human review points, failure handling and how success will be measured. You approve the design before we build.",
      outputs: ["Workflow specifications", "Evaluation criteria", "Measurement plan"],
    },
    {
      title: "Build and test",
      timing: "Weeks 3–8, depending on scope",
      description:
        "We build in a staging environment, test against real historical examples and deliberately awkward inputs, including attempts to misuse the agent, and refine until results meet the agreed criteria.",
      outputs: ["Working automations in staging", "Evaluation results"],
    },
    {
      title: "Pilot launch",
      timing: "Usually 2–4 weeks",
      description:
        "Automations go live with a limited scope or in shadow mode alongside your team, with closer human review, so issues surface before they reach every customer.",
      outputs: ["Pilot review", "Adjusted prompts and rules"],
    },
    {
      title: "Rollout and handover",
      timing: "After a successful pilot",
      description:
        "We widen the scope, switch on monitoring and alerts, and hand over documentation and training so your team can run the system day to day.",
      outputs: ["Documentation and runbook", "Team training", "Monitoring dashboard"],
    },
    {
      title: "Monitor and improve",
      timing: "Ongoing, if you choose",
      description:
        "We review outputs, failures and costs on a regular cadence, rerun evaluations when models or processes change, and add new workflows as the first ones prove themselves.",
      outputs: ["Monthly review", "Improvement backlog"],
    },
  ],
  metrics: [
    { name: "Lead response time", why: "How quickly enquiries get a relevant first reply, which strongly shapes whether a prospect stays interested." },
    { name: "Qualified lead accuracy", why: "How often sales agrees with the automated score or routing, so the system is judged by the people who use it." },
    { name: "Resolution and escalation rate", why: "How many conversations the agent resolves and how many it correctly hands to a person, tracked alongside customer feedback." },
    { name: "Manual steps removed", why: "Which tasks no longer need a person, measured against the process maps from discovery." },
    { name: "Error and exception rate", why: "How often workflows fail, need retries or produce outputs a reviewer rejects, so problems are caught early." },
    { name: "Running cost per task", why: "Model, platform and API costs per completed task, so automation stays cheaper than the work it replaces." },
  ],
  engagements: [
    {
      name: "Automation audit and roadmap",
      description:
        "Process mapping, a prioritised shortlist of automation opportunities with risks and effort, and a plan your team or another partner can execute.",
      timeline: "2–3 weeks",
      bestFor: "Businesses that want a clear view of where automation will help before committing to a build.",
    },
    {
      name: "Automation build",
      description:
        "Design, build, testing, pilot and handover for one or more priority workflows, such as lead qualification, a chat agent or CRM sync.",
      timeline: "Typically 6–12 weeks per phase",
      bestFor: "Teams with a defined problem and the volume to justify automating it.",
    },
    {
      name: "Ongoing optimisation",
      description:
        "Monitoring, evaluation reruns, prompt and rule updates, model changes and new workflows, with a regular review call.",
      timeline: "Monthly, after an initial build",
      bestFor: "Businesses running several automations that want them kept accurate as tools and processes change.",
    },
  ],
  stack: ["n8n", "Make", "Zapier", "OpenAI API", "Anthropic API", "HubSpot", "Salesforce", "Twilio", "Slack", "Google Workspace", "Microsoft 365"],
  faqs: [
    {
      question: "Will AI replace my team?",
      answer:
        "That is not how we approach it. We automate repetitive steps such as data entry, routing and first responses so your people spend more time on judgement, relationships and difficult cases. Consequential decisions stay with a person.",
    },
    {
      question: "Is our customer data safe?",
      answer:
        "We review what personal data each workflow needs and keep it to the minimum, check the lawful basis for processing under GDPR, use providers with appropriate data processing agreements and settings that exclude your data from model training where available, and restrict each automation's access to only the systems it needs.",
    },
    {
      question: "What happens when the AI gets something wrong?",
      answer:
        "Language models can make mistakes, so we design for it. Agents are grounded in your approved content, limited in what actions they can take, and escalate to a person when unsure. We test against real examples before launch, log outputs and monitor error rates so problems are spotted and fixed.",
    },
    {
      question: "Can someone trick our chatbot into doing something it shouldn't?",
      answer:
        "Prompt injection is a real risk for any AI agent that reads outside input. We limit agent permissions, validate inputs and outputs, keep sensitive actions behind human approval or fixed rules, and include misuse attempts in our test sets. No system is immune, which is why we limit what an agent can do in the first place.",
    },
    {
      question: "Why n8n, Make or Zapier rather than custom code?",
      answer:
        "Workflow platforms are faster to build on, easier for your team to read and cheaper to maintain for most business processes. We choose based on your volume, data residency needs and in-house skills, and write custom code only where a platform cannot do the job well.",
    },
    {
      question: "Do we own what you build?",
      answer:
        "Yes. Automations run in accounts you own, and you receive the documentation, prompts and configuration. If you part ways with us, your team or another partner can pick up where we left off.",
    },
    {
      question: "How do you decide whether a task should use AI at all?",
      answer:
        "If a task can be handled reliably with clear rules, we use rules: they are cheaper, faster and predictable. We use a language model only where the task needs reading or writing unstructured text, and we measure whether it performs well enough to keep.",
    },
  ],
  relatedServices: ["email-marketing", "website-development", "google-ads"],
  tools: ["utm-builder", "conversion-rate-calculator", "cpc-cpa-calculator"],
  guides: [
    "ai-automation-for-business",
    "ai-lead-qualification",
    "ai-agents-vs-chatbots",
    "ai-customer-support-systems",
    "ai-automation-security",
  ],
};
