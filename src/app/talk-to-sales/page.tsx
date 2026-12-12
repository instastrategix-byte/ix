import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarCheck,
  Check,
  ClipboardList,
  Compass,
  FileText,
  Mail,
  MessageCircle,
  PhoneCall,
  Target,
  Video,
  X,
} from "lucide-react";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import { siteConfig } from "@/constants/site";
import type { FAQItem } from "@/types";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { GradientBackdrop } from "@/components/shared/gradient-backdrop";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { OpenChatButton } from "@/components/chat/open-chat-button";
import { FAQ } from "@/components/shared/faq";
import { HeroTitle } from "@/components/sections/services/hero-title";
import { BookingWidget } from "@/components/forms/booking-widget";

const DESCRIPTION =
  "Book a call with the Instastrategix sales team. Pick a time that suits you for a discovery call, a pricing review or an AI automation consultation.";

export const metadata: Metadata = buildMetadata({
  title: "Talk to Sales | Book a Call with Instastrategix",
  absoluteTitle: true,
  path: "/talk-to-sales",
  description: DESCRIPTION,
});

/**
 * Optional: a scheduling tool's embed URL (Cal.com, Calendly, HubSpot Meetings,
 * Google Calendar appointment page). When set, it replaces the built-in
 * booking widget so bookings are confirmed against the team's live calendar.
 */
const EMBED_URL = process.env.NEXT_PUBLIC_BOOKING_EMBED_URL;

const HERO_POINTS = [
  { icon: Video, text: "Video call, 30 to 45 minutes" },
  { icon: CalendarCheck, text: "Times shown in your time zone" },
  { icon: FileText, text: "Clear next steps in writing" },
];

const AGENDA = [
  { icon: Target, title: "Your goals", description: "What you want more of, the numbers you track today and the timeline you're working to." },
  { icon: Compass, title: "Where you are now", description: "Your channels, website, tracking and the manual work slowing your team down." },
  { icon: ClipboardList, title: "Options and scope", description: "Which services, package or plan fit, and what a first 90 days could include." },
  { icon: FileText, title: "Next steps", description: "If it's a fit, what goes into your scoped proposal. If it isn't, we'll say so." },
];

const GOOD_FIT = [
  "You want to grow leads, sales or visibility and need a plan across channels",
  "You're comparing plans or packages and want a scoped recommendation",
  "You have a workflow you'd like to automate with AI, safely",
  "You're ready to start in the next few months",
];

const ELSEWHERE = [
  { text: "Just looking for prices?", href: "/pricing", link: "See pricing" },
  { text: "Want to send a written brief instead?", href: "/contact", link: "Use the contact form" },
  { text: "Interested in partnering with us?", href: "/partners", link: "Partner programme" },
];

const faqs: FAQItem[] = [
  {
    question: "Is there a charge for the call?",
    answer: "No. Sales calls are free, and there is no obligation to go ahead afterwards.",
  },
  {
    question: "Who will I speak to?",
    answer:
      "A strategist from our team who understands the services you're asking about. If your question needs a specialist, for example on AI automation, we'll bring them in.",
  },
  {
    question: "How do I join the call?",
    answer:
      "You'll receive a calendar invite with a video call link at the email you give us. You don't need to install anything new to join.",
  },
  {
    question: "What should I prepare?",
    answer:
      "Nothing formal. It helps to know your goals, your rough monthly budget and which channels you use today. Add any notes or links when you book and we'll review them first.",
  },
  {
    question: "Can I reschedule or cancel?",
    answer: `Yes. Reply to your calendar invite or email ${siteConfig.email} and we'll find another time.`,
  },
  {
    question: "Which time zone are the times in?",
    answer:
      "Times are shown in your own time zone, detected from your browser. You can switch time zones above the calendar if you're booking for someone elsewhere.",
  },
];

export default function TalkToSalesPage() {
  const crumbs = [{ label: "Talk to Sales", href: "/talk-to-sales" }];
  const pageLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Talk to Sales",
    url: `${siteConfig.url}/talk-to-sales`,
    description: DESCRIPTION,
    mainEntity: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: siteConfig.email, url: `${siteConfig.url}/talk-to-sales` }],
    },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(pageLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(crumbs))} />

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden pb-10 pt-32 md:pb-12 md:pt-40">
        <GradientBackdrop />
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <Badge>
                <PhoneCall className="h-3.5 w-3.5 text-icon" aria-hidden /> Talk to Sales
              </Badge>
            </Reveal>
            <HeroTitle text="Book a call with our growth team" className="mx-auto mt-5 max-w-2xl lg:text-[3rem]" />
            <Reveal delay={0.25}>
              <p className="mx-auto mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-muted-foreground md:text-base">
                Pick a time that suits you. We&apos;ll talk through your goals, where you are today and whether we&apos;re the right team to
                help, with no obligation to go ahead.
              </p>
              <ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-3">
                {HERO_POINTS.map((p) => (
                  <li key={p.text} className="flex items-center gap-2 text-sm font-medium">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg icon-tile text-icon">
                      <p.icon className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    {p.text}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------- Booking ---------- */}
      <Section id="book" className="scroll-mt-24 pb-16 pt-4 md:pb-24">
        <Reveal>
          {EMBED_URL ? (
            <div className="silver-frame overflow-hidden rounded-[2rem] bg-card shadow-soft">
              <iframe src={EMBED_URL} title="Book a call with our sales team" className="h-[46rem] w-full border-0" loading="lazy" />
            </div>
          ) : (
            <BookingWidget />
          )}
        </Reveal>
      </Section>

      {/* ---------- Agenda ---------- */}
      <Section className="py-16 md:py-24">
        <SectionHeading size="compact" eyebrow="On the call" title="What we'll cover" description="A focused conversation, led by your questions." />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AGENDA.map((a, i) => (
            <li key={a.title}>
              <Reveal delay={i * 0.05} className="h-full">
                <div className="silver-frame flex h-full flex-col rounded-3xl bg-card p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl icon-tile text-icon">
                      <a.icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="font-display text-sm font-semibold text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-5 font-semibold">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------- Is it right for you ---------- */}
      <Section className="py-16 md:py-24">
        <div className="grid gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="silver-frame h-full rounded-4xl bg-card p-6 md:p-8">
              <h2 className="font-display text-2xl font-semibold tracking-tight">This call is a good fit if…</h2>
              <ul className="mt-6 space-y-3.5">
                {GOOD_FIT.map((g) => (
                  <li key={g} className="flex gap-3 text-sm leading-relaxed">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full icon-tile text-icon">
                      <Check className="h-3 w-3" aria-hidden />
                    </span>
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <div className="h-full rounded-4xl border border-border bg-muted/40 p-6 md:p-8">
              <h2 className="font-display text-2xl font-semibold tracking-tight">Something else?</h2>
              <ul className="mt-6 space-y-3">
                {ELSEWHERE.map((e) => (
                  <li key={e.href} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-background/70 px-4 py-3.5 text-sm">
                    <span className="flex items-center gap-2.5">
                      <X className="h-3.5 w-3.5 text-muted-foreground" aria-hidden /> {e.text}
                    </span>
                    <Link href={e.href} className="inline-flex items-center gap-1 font-semibold underline-offset-4 hover:underline">
                      {e.link} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ---------- FAQ + other channels ---------- */}
      <Section className="py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <div>
            <SectionHeading size="compact" eyebrow="FAQ" title="Before you book" />
            <div className="mt-8 space-y-3">
              <p className="text-sm font-semibold">Prefer another way?</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="silver-frame flex items-center gap-3 rounded-2xl bg-card px-4 py-3.5 text-sm transition-shadow hover:shadow-glow"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl icon-tile text-icon">
                  <Mail className="h-4 w-4" aria-hidden />
                </span>
                <span>
                  <span className="block font-medium">Email</span>
                  <span className="text-muted-foreground">{siteConfig.email}</span>
                </span>
              </a>
              <OpenChatButton className="silver-frame flex w-full items-center gap-3 rounded-2xl bg-card px-4 py-3.5 text-left text-sm transition-shadow hover:shadow-glow">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl icon-tile text-icon">
                  <MessageCircle className="h-4 w-4" aria-hidden />
                </span>
                <span>
                  <span className="block font-medium">Chat with us</span>
                  <span className="text-muted-foreground">Quick questions, answered on this page</span>
                </span>
              </OpenChatButton>
              <Button href="/contact" variant="outline" className="mt-2">
                Send a written brief <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <FAQ items={faqs} />
        </div>
      </Section>
    </>
  );
}
