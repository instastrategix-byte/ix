export type LegalSection = { heading: string; body: string[] };
export type LegalDoc = {
  slug: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

const placeholderNote =
  "This is template legal copy for demonstration. Replace it with language reviewed by your own legal counsel before publishing.";

export const legalDocs: Record<string, LegalDoc> = {
  privacy: {
    slug: "privacy",
    title: "Privacy Policy",
    updated: "August 1, 2026",
    intro:
      "This Privacy Policy explains how Instastrategix collects, uses, and protects information when you use our website and services.",
    sections: [
      {
        heading: "Information we collect",
        body: [
          "We collect information you provide directly — such as your name, email, and message when you contact us or submit a form.",
          "If you use the chat assistant on our website, we may store your messages, the page you were on and any details you choose to leave, so our team can reply and improve the assistant. The conversation is kept in your browser tab until you close it.",
          "We also collect limited usage data through analytics to understand how our site is used and to improve it.",
        ],
      },
      {
        heading: "How we use information",
        body: [
          "We use your information to respond to enquiries, deliver services, improve our site, and send communications you have requested.",
          "We do not sell your personal information.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "You may request access to, correction of, or deletion of your personal data at any time by contacting us.",
          placeholderNote,
        ],
      },
    ],
  },
  terms: {
    slug: "terms",
    title: "Terms of Service",
    updated: "August 1, 2026",
    intro:
      "These Terms govern your use of the Instastrategix website and services. By using our site, you agree to them.",
    sections: [
      {
        heading: "Use of our services",
        body: [
          "You agree to use our website and services lawfully and not to misuse, disrupt, or attempt to gain unauthorized access to them.",
        ],
      },
      {
        heading: "Intellectual property",
        body: [
          "All content on this site, unless otherwise stated, is owned by Instastrategix and may not be reproduced without permission.",
        ],
      },
      {
        heading: "Limitation of liability",
        body: [
          "Our services are provided on an as-is basis. To the fullest extent permitted by law, we are not liable for indirect or consequential damages.",
          placeholderNote,
        ],
      },
    ],
  },
  cookies: {
    slug: "cookies",
    title: "Cookie Policy",
    updated: "August 1, 2026",
    intro:
      "This Cookie Policy explains how and why we use cookies and similar technologies on our website.",
    sections: [
      {
        heading: "What are cookies",
        body: [
          "Cookies are small text files stored on your device that help websites function and understand how they are used.",
        ],
      },
      {
        heading: "How we use cookies",
        body: [
          "We use essential cookies to run the site and analytics cookies to measure and improve performance.",
          "You can control cookies through your browser settings and our cookie banner.",
          placeholderNote,
        ],
      },
    ],
  },
  refund: {
    slug: "refund",
    title: "Refund Policy",
    updated: "August 1, 2026",
    intro:
      "This Refund Policy describes the terms under which refunds may be issued for our services.",
    sections: [
      {
        heading: "Service engagements",
        body: [
          "Monthly engagements can be cancelled with notice as described in your agreement. Work already delivered or in progress is non-refundable.",
        ],
      },
      {
        heading: "How to request a refund",
        body: [
          "To request a refund, contact us with your account details and the reason for your request. We review each case individually.",
          placeholderNote,
        ],
      },
    ],
  },
};
