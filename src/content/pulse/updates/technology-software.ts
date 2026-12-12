import type { PulseUpdate } from "../types";

export const updates: PulseUpdate[] = [
  {
    id: "openai-sunsets-chatgpt-atlas-browser",
    date: "2026-07-09",
    organisation: "OpenAI",
    headline: "OpenAI adds a built-in browser to its desktop app and begins sunsetting ChatGPT Atlas",
    summary:
      "OpenAI said its updated desktop app for Windows and Mac includes a built-in browser and that its Chrome extension would bring ChatGPT to Chrome's sidebar. It said it would begin sunsetting the standalone Atlas browser launched in October 2025.",
    category: "technology-software",
    topics: ["ai-browsers", "browsers"],
    source: {
      title: "ChatGPT for your most ambitious work",
      publisher: "OpenAI",
      url: "https://openai.com/index/chatgpt-for-your-most-ambitious-work",
      date: "2026-07-09",
      kind: "primary",
    },
    articleSlug: "ai-browser-shakeout-what-it-means-for-websites",
    verifiedOn: "2026-12-10",
  },
  {
    id: "five-eyes-agentic-ai-adoption-guidance",
    date: "2026-05-01",
    organisation: "CISA and partner agencies",
    headline: "CISA, NSA, NCSC-UK and partners publish joint guidance on adopting agentic AI services",
    summary:
      "Six cyber agencies from the US, UK, Australia, Canada and New Zealand released Careful Adoption of Agentic AI Services, recommending restricted agent access to sensitive systems, layered defences, strong identity management and continuous monitoring.",
    category: "technology-software",
    topics: ["cybersecurity", "ai-agents", "ai-safety"],
    source: {
      title: "CISA and Partners Release Guidance on Adopting Agentic AI Services",
      publisher: "Cybersecurity and Infrastructure Security Agency",
      url: "https://content.govdelivery.com/accounts/USDHSCISA/bulletins/41544ff",
      date: "2026-05-01",
      kind: "primary",
    },
    articleSlug: "prompt-injection-agentic-browsers-explained",
    verifiedOn: "2026-12-10",
  },
  {
    id: "lets-encrypt-45-day-certificate-schedule",
    date: "2025-12-02",
    organisation: "Let's Encrypt",
    headline: "Let's Encrypt sets dates to cut default certificate lifetimes from 90 to 45 days by 2028",
    summary:
      "Let's Encrypt said its opt-in tlsserver profile would issue 45-day certificates from 13 May 2026, with the default profile moving to 64 days on 10 February 2027 and 45 days on 16 February 2028.",
    category: "technology-software",
    topics: ["cybersecurity", "web-platform"],
    source: {
      title: "Decreasing Certificate Lifetimes to 45 Days",
      publisher: "Let's Encrypt",
      url: "https://letsencrypt.org/2025/12/02/from-90-to-45",
      date: "2025-12-02",
      kind: "primary",
    },
    articleSlug: "tls-certificate-lifetimes-100-day-limit-2027",
    verifiedOn: "2026-12-10",
  },
];
