import type { Article } from "../types";

export const article: Article = {
  slug: "human-teams-and-ai",
  title: "Human Teams and AI: The Best Working Model",
  metaTitle: "Human Teams and AI: Designing the Best Working Model",
  metaDescription:
    "How to divide work between people and AI: what the research shows, human-in-the-loop vs on-the-loop, task decomposition, accountability and quality control.",
  excerpt:
    "What published research says about AI and productivity, and how to design a working model that splits tasks sensibly, keeps people accountable and catches errors before they reach customers.",
  category: "AI & Automation",
  primaryKeyword: "human in the loop ai",
  relatedKeywords: [
    "human in the loop vs human on the loop",
    "how should teams work with ai",
    "jagged technological frontier",
    "does ai improve employee productivity",
    "who is accountable for ai mistakes at work",
    "ai quality control process",
  ],
  searchIntent: "informational",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  takeaways: [
    "Field and experimental studies show AI can raise productivity substantially — but gains are uneven across workers and tasks, and performance can fall on tasks outside AI's capabilities.",
    "Design at the level of tasks, not jobs: decompose work, then decide for each task whether a person, AI, or both should do it and how closely it is supervised.",
    "Match oversight to consequence — human-in-the-loop for high-impact or irreversible actions, human-on-the-loop for high-volume, low-risk work.",
    "Accountability must sit with a named person, never with the tool; quality control should be designed into the workflow, not bolted on.",
  ],
  intro: [
    "The debate about AI at work tends to swing between two caricatures: AI as a replacement for staff, or AI as a harmless productivity add-on. Neither helps a manager deciding on Monday morning which parts of their team's work should change.",
    "A more useful question is how to divide labour. Which tasks should people keep, which should AI draft or execute, and how closely should humans supervise each? This article draws on published research about AI and productivity, then sets out a practical working model: oversight levels, task decomposition, accountability and quality control, plus the skills shifts that follow.",
  ],
  body: [
    { type: "h2", text: "What the research says about AI and productivity" },
    {
      type: "p",
      text: "Two studies are particularly useful because they measured real work rather than self-reported impressions.",
    },
    {
      type: "p",
      text: "In *Generative AI at Work*, Erik Brynjolfsson, Danielle Li and Lindsey Raymond studied 5,172 customer support agents at a company that introduced a generative AI conversational assistant. Productivity, measured as issues resolved per hour, rose by about 15% on average. The gains were concentrated among novice and lower-skilled workers, who improved in both speed and quality; the most experienced and highest-skilled agents saw small speed gains and small declines in quality. The paper was published in the *Quarterly Journal of Economics* in 2025.",
    },
    {
      type: "p",
      text: "The second is the 2023 working paper *Navigating the Jagged Technological Frontier* by Fabrizio Dell'Acqua and colleagues from Harvard Business School and other institutions, run with 758 Boston Consulting Group consultants. As summarised by Harvard Business School's Working Knowledge, consultants using GPT-4 on tasks within the AI's capabilities completed 12% more work, 25% faster, with results rated 40% higher in quality. Consultants who had scored below the median gained 43%, against 17% for top performers. But on a task deliberately chosen to sit outside the AI's capabilities, AI users were 19 percentage points less likely to reach the right answer than those working without it.",
    },
    {
      type: "callout",
      tone: "note",
      title: "Why “jagged” matters",
      text: "The frontier is jagged because AI capability does not track human intuitions about difficulty: a model may handle a sophisticated drafting task well and fail a simpler-looking analytical one. Teams cannot assume that because AI did one task well it will do an adjacent task well. Each task type needs testing.",
    },
    {
      type: "p",
      text: "How people actually use AI is also shifting. Anthropic's Economic Index report of January 2026 classified 52% of sampled Claude.ai conversations in November 2025 as augmentation (learning, iterating on a task, or validating one's own work) and 45% as automation (handing over a task to be completed). On its developer API, by contrast, roughly three-quarters of interactions were classified as automation. Collaboration and delegation coexist, often within the same organisation.",
    },

    { type: "h2", text: "In the loop, on the loop, out of the loop" },
    {
      type: "p",
      text: "Oversight is not all-or-nothing. It helps to name three levels and assign one deliberately to each task.",
    },
    {
      type: "table",
      caption: "Three levels of human oversight",
      head: ["Level", "How it works", "Best suited to", "Example"],
      rows: [
        ["Human-in-the-loop", "AI proposes; a person approves each item before it takes effect", "High-impact, irreversible or customer-facing actions", "Approving a refund, sending a contract, publishing an article"],
        ["Human-on-the-loop", "AI acts; a person monitors samples, dashboards and alerts, and can intervene", "High-volume, low-risk, reversible work", "Tagging support tickets, categorising expenses"],
        ["Human-out-of-the-loop", "AI acts without routine supervision; people review periodically", "Deterministic, well-tested, trivial-consequence tasks", "Renaming files, routing internal notifications"],
      ],
    },
    {
      type: "answer",
      question: "What is the difference between human-in-the-loop and human-on-the-loop?",
      text: "With human-in-the-loop, a person must approve each AI output before it takes effect, so nothing happens without sign-off. With human-on-the-loop, the AI acts on its own while a person monitors results, reviews samples and can step in to correct or stop it. The first suits high-stakes decisions; the second suits high-volume, low-risk work.",
    },
    {
      type: "p",
      text: "Vendors are converging on the same principle for autonomous tools. OpenAI, for example, says its ChatGPT agent is trained to ask for permission before taking actions with real-world consequences, such as making a purchase. Your own workflows should make that boundary explicit rather than relying on a tool's defaults. Under UK GDPR, decisions about people made solely by automated means with legal or similarly significant effects carry additional restrictions and safeguards, which the ICO's AI guidance discusses — another reason to keep a person genuinely involved in such decisions.",
    },

    { type: "h2", text: "Decomposing work into tasks" },
    {
      type: "p",
      text: "Jobs are bundles of tasks, and AI's usefulness varies task by task. The jagged-frontier research found two successful styles among consultants: “centaurs”, who split work cleanly between themselves and the AI, and “cyborgs”, who interleaved the two at a fine-grained level. Both start from the same move — breaking the work down.",
    },
    {
      type: "steps",
      title: "A task decomposition method",
      items: [
        { title: "List the tasks", text: "Break a role or workflow into discrete tasks with a clear input and output: research, draft, check, decide, communicate." },
        { title: "Test AI on each", text: "Run real examples through the tools you have and judge results against what a competent person would produce." },
        { title: "Rate the consequence of error", text: "Ask what happens if the output is wrong and nobody notices. That sets the oversight level." },
        { title: "Assign and specify", text: "Decide who does each task, what the handover looks like and what the reviewer is checking for." },
        { title: "Re-test periodically", text: "Model capabilities change; a task that failed six months ago may now work, and vice versa." },
      ],
    },
    {
      type: "p",
      text: "Take a hypothetical client-reporting workflow. Pulling data and producing a first-draft narrative may be strong AI tasks; interpreting why a metric moved, deciding what to recommend and handling a difficult client conversation remain human. The marketing team-specific version of this exercise is laid out in our guide to [practical AI workflows for marketing teams](/blog/ai-workflows-for-marketing-teams).",
    },

    { type: "h2", text: "Accountability: someone owns every output" },
    {
      type: "p",
      text: "A model cannot be accountable. When an AI-drafted email misquotes a price or an automated triage sends an urgent complaint to the wrong queue, a person and a team must own the consequence and the fix. Make that ownership explicit.",
    },
    {
      type: "ul",
      items: [
        "Every AI-assisted workflow has a named process owner responsible for its results.",
        "Whoever sends, publishes or acts on AI output is responsible for it as if they had written it themselves.",
        "Reviewers know what they are checking — facts, tone, compliance, calculations — rather than giving a vague glance.",
        "Errors are reported and analysed without blame, so problems surface early instead of being hidden.",
      ],
    },
    {
      type: "p",
      text: "Customer-facing systems raise the stakes further, because customers treat what an AI says as what the company says. Our article on [AI-powered customer support systems](/blog/ai-customer-support-systems) looks at escalation design for that setting.",
    },

    { type: "h2", text: "Quality control that scales" },
    {
      type: "p",
      text: "Reviewing every item by hand defeats the point of automation at volume, but reviewing nothing invites drift. The answer is layered checks.",
    },
    {
      type: "flow",
      title: "Layered quality control",
      items: ["Automated validation", "Confidence or risk flag", "Human review of flagged items", "Random sample audit", "Feedback into prompts & rules"],
    },
    {
      type: "p",
      text: "Automated checks catch format and rule violations — missing fields, numbers that do not reconcile, banned phrases. Flagged items go to a person. A small random sample of unflagged items is reviewed too, because the errors that matter most are often the confident ones. Findings feed back into prompts, rules and training. Track the error rate over time: if it rises, the work has changed or the tool has.",
    },
    {
      type: "callout",
      tone: "warning",
      title: "Beware automation complacency",
      text: "Reviewers who see hundreds of correct outputs start approving on autopilot. Rotate reviewers, keep review batches small, and occasionally seed known errors to confirm the check is still working.",
    },

    { type: "h2", text: "The skills shift" },
    {
      type: "p",
      text: "The customer-support study suggests AI can spread the know-how of top performers to newer staff, narrowing gaps quickly. That is good news for onboarding, but it raises a design question: if juniors lean on AI for tasks they would once have learned by doing, how do they develop the judgement needed to review it? Deliberate practice without AI, mentoring and explanation of *why* an answer is right become more important, not less.",
    },
    {
      type: "p",
      text: "The skills gaining value are those the working model depends on: framing tasks clearly, judging output against domain knowledge, spotting when a task has strayed outside the frontier, and owning decisions. Organisational foundations for building those skills are covered in our guide to [building an AI-ready business](/blog/building-an-ai-ready-business).",
    },
  ],
  faqs: [
    {
      question: "Does AI make every employee more productive?",
      answer:
        "Not uniformly. In the large customer-support study, gains were concentrated among less experienced workers, while top performers saw small speed gains and slight quality declines. In the consulting experiment, AI helped on tasks within its capabilities and hurt accuracy on a task outside them. Results depend on the task and the person.",
    },
    {
      question: "Who is responsible when AI makes a mistake at work?",
      answer:
        "The organisation, and within it the person who acted on the output and the owner of the workflow. AI tools cannot hold responsibility. Good practice is to name an owner for every AI-assisted process and to treat AI output that someone sends or acts on as that person's work.",
    },
    {
      question: "How much AI output should a person review?",
      answer:
        "Match review to consequence. Approve every item where errors are costly or irreversible. For high-volume, low-risk work, review everything the system flags plus a random sample of the rest, and increase sampling if the error rate climbs.",
    },
    {
      question: "Will AI replace my team?",
      answer:
        "Current evidence points more to tasks changing than to whole roles disappearing, though some roles will shrink and others grow. Teams that decompose their work, hand suitable tasks to AI and redeploy people towards judgement, relationships and oversight are better placed than those that ignore the shift.",
    },
  ],
  conclusion: [
    "The best working model between people and AI is not a fixed ratio but a deliberate design: decompose the work, test AI task by task, set oversight according to the consequence of error, keep a named person accountable, and build quality control into the flow. The research is clear that AI can lift performance substantially — and equally clear that it can make capable people worse when they trust it outside its frontier.",
    "If you want help designing AI-assisted workflows with the right checkpoints, our [AI automation team](/services/ai-automation) maps tasks, builds the automations and sets up the review layers with your staff.",
  ],
  sources: [
    { title: "Generative AI at Work", publisher: "arXiv (Brynjolfsson, Li & Raymond; Quarterly Journal of Economics, 2025)", url: "https://arxiv.org/abs/2304.11771", date: "2024-11-06" },
    { title: "Humans vs. Machines: Untangling the Tasks AI Can (and Can't) Handle", publisher: "Harvard Business School Working Knowledge", url: "https://www.library.hbs.edu/working-knowledge/humans-vs-machines-untangling-the-tasks-ai-can-and-cant-handle", date: "2023-11-22" },
    { title: "Anthropic Economic Index report: January 2026", publisher: "Anthropic", url: "https://www.anthropic.com/research/anthropic-economic-index-january-2026-report", date: "2026-01-15" },
    { title: "Introducing ChatGPT agent", publisher: "OpenAI", url: "https://openai.com/index/introducing-chatgpt-agent/", date: "2025-07-17" },
    { title: "Guidance on AI and data protection", publisher: "Information Commissioner's Office", url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/", date: "2023-03-15" },
  ],
  related: ["ai-workflows-for-marketing-teams", "ai-customer-support-systems", "building-an-ai-ready-business", "automating-repetitive-business-operations"],
  services: ["ai-automation"],
  tools: [],
};
