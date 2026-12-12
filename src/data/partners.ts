import { Blocks, ClipboardCheck, Handshake, MessageSquareText, Network, ShieldCheck, UserRound, type LucideIcon } from "lucide-react";
import type { FAQItem } from "@/types";
import type { PartnerType } from "@/lib/partner";

/*
 * Partner programme content. Commercial terms (fees, margins, white-label
 * pricing) are agreed in writing with each partner, so none are stated here.
 */

export type PartnerTrack = {
  type: Exclude<PartnerType, "other">;
  title: string;
  icon: LucideIcon;
  who: string;
  description: string;
  points: string[];
  cta: string;
};

export const partnerTracks: PartnerTrack[] = [
  {
    type: "referral",
    cta: "Apply as a referral partner",
    title: "Referral partners",
    icon: Handshake,
    who: "Consultants, accountants, advisers, web designers and anyone whose clients need marketing help.",
    description: "Introduce businesses that need marketing or automation. We handle the work and keep you informed.",
    points: [
      "Simple introductions by email or a shared call",
      "Referral terms agreed in writing before you introduce anyone",
      "Updates on how each introduction is progressing",
    ],
  },
  {
    type: "agency",
    cta: "Apply as an agency partner",
    title: "Agency and freelancer partners",
    icon: Network,
    who: "Agencies, studios and freelancers who want extra delivery capacity or specialist skills.",
    description: "Add SEO, paid media, AI search or automation to what you offer, delivered with us behind the scenes or alongside you.",
    points: [
      "Specialist delivery in our 12 service areas",
      "Ways of working agreed per client: alongside you or under your brand",
      "Clear scopes, timelines and reporting you can share with your client",
    ],
  },
  {
    type: "technology",
    cta: "Apply as a technology partner",
    title: "Technology partners",
    icon: Blocks,
    who: "SaaS, CRM, analytics and AI platforms whose customers need help to get results from them.",
    description: "Help your customers implement, integrate and get value from your product with marketing and automation support.",
    points: [
      "Implementation and integration projects for shared customers",
      "Content and education for your user community",
      "Feedback from real client deployments",
    ],
  },
];

export const partnerPromises: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: ClipboardCheck, title: "Terms in writing", description: "How we work together, and any fees, are agreed in writing before the first introduction or project." },
  { icon: UserRound, title: "One point of contact", description: "A single contact for introductions, questions and updates, so nothing gets lost." },
  { icon: ShieldCheck, title: "Your clients looked after", description: "We treat the people you introduce the way you would, and are honest if we are not the right fit." },
  { icon: MessageSquareText, title: "Clear communication", description: "Plain-English updates on progress, so you always know where things stand." },
];

export const partnerSteps = [
  { title: "Apply", description: "Tell us who you are, who you work with and the partnership you have in mind." },
  { title: "Intro call", description: "We talk through your clients, our services and whether there is a good fit." },
  { title: "Agree terms", description: "We put the way we work together, and any fees, in writing." },
  { title: "Start working together", description: "Introductions or projects begin, with regular check-ins along the way." },
];

export const partnerFAQ: FAQItem[] = [
  {
    question: "Do you pay referral fees?",
    answer:
      "Referral arrangements, including any fees, are agreed in writing with each partner before introductions start. We'll discuss what works for you on the intro call.",
  },
  {
    question: "Can agencies work with you under their own brand?",
    answer:
      "We're open to it. Depending on the services and the client, we can work alongside your team or behind the scenes. We agree the approach per client.",
  },
  {
    question: "Do I need to be in one of your markets?",
    answer:
      "No. We work remotely, with a focus on the UK, USA, India, Canada and the UAE, and we're happy to talk to partners elsewhere.",
  },
  {
    question: "What happens after I apply?",
    answer:
      "We review your application and get back to you, either with a few questions or a time for an intro call. If it isn't the right fit, we'll say so.",
  },
  {
    question: "Will you contact my clients directly?",
    answer: "Only in the way we agree with you. For referrals, we usually start with an introduction you make, so your client knows who we are.",
  },
];
