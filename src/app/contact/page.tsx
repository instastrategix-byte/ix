import type { Metadata } from "next";
import { Mail, MessageCircle, Clock, ArrowUpRight, MapPin } from "lucide-react";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import { siteConfig } from "@/constants/site";
import type { FAQItem } from "@/types";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { GradientBackdrop } from "@/components/shared/gradient-backdrop";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { FAQ } from "@/components/shared/faq";
import { ContactForm } from "@/components/forms/contact-form";
import { HeroTitle } from "@/components/sections/services/hero-title";

const DESCRIPTION =
  "Contact Instastrategix about digital marketing, SEO, paid media, websites or AI automation. Tell us your goals and we'll reply within one business day.";

export const metadata: Metadata = buildMetadata({
  title: "Contact Instastrategix | Book a Strategy Call",
  absoluteTitle: true,
  path: "/contact",
  description: DESCRIPTION,
});

const channels = [
  { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}`, note: "Best for briefs and attachments" },
  { icon: MapPin, label: "Office", value: siteConfig.address.short, href: siteConfig.address.mapsUrl, note: "Open in Google Maps" },
  { icon: Clock, label: "Response time", value: "Within 1 business day", note: "Monday to Friday" },
];

const nextSteps = [
  { title: "Send your brief", description: "Share where the business is today, what you want to change and any deadlines." },
  { title: "We reply within a day", description: "With a few questions or a time for a call, from someone who will work on it." },
  { title: "Strategy call", description: "We go through your goals, channels and constraints, and say honestly if we're not the right fit." },
  { title: "A scoped proposal", description: "Clear scope, deliverables, timeline and price, agreed before any work starts." },
];

const faqs: FAQItem[] = [
  {
    question: "What should I include in my message?",
    answer:
      "Your goals, the channels you use today, what is and isn't working, and any deadlines. Links to your website and ad accounts help, but you can share access later.",
  },
  {
    question: "I'm not sure which service I need. Should I still get in touch?",
    answer:
      "Yes. Choose \"Not sure yet\" in the form. We'll look at where you are and recommend a starting point, which is sometimes a single audit rather than an ongoing programme.",
  },
  {
    question: "What happens after I send the form?",
    answer:
      "We reply within one business day with questions or a time for a call. After the call you get a scoped proposal with deliverables, timeline and price before anything starts.",
  },
  {
    question: "Can I combine several services?",
    answer:
      "Yes. Most engagements join two or more, for example SEO with content, or paid ads with landing pages and lead automation, planned as one system and measured against the same goal.",
  },
  {
    question: "Who owns the work and accounts you set up?",
    answer:
      "You do. Ad accounts, analytics, content, code and automations are set up in your name or handed over to you, so you keep everything if we stop working together.",
  },
];

export default function ContactPage() {
  const crumbs = [{ label: "Contact", href: "/contact" }];
  const contactLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${siteConfig.name}`,
    url: `${siteConfig.url}/contact`,
    description: DESCRIPTION,
    mainEntity: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      email: siteConfig.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address.street,
        addressLocality: siteConfig.address.locality,
        addressRegion: siteConfig.address.region,
        postalCode: siteConfig.address.postalCode,
        addressCountry: siteConfig.address.country,
      },
      sameAs: Object.values(siteConfig.socials),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: siteConfig.email,
      },
    },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(contactLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(crumbs))} />

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden pb-10 pt-32 md:pb-14 md:pt-40">
        <GradientBackdrop />
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
            <div>
              <Reveal>
                <Badge>Contact</Badge>
              </Reveal>
              <HeroTitle text="Let's plan your next stage of growth" className="mt-5 max-w-xl lg:text-[2.75rem]" />
              <Reveal delay={0.25}>
                <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-muted-foreground md:text-base">
                  Tell us where the business is today and where you want it to be. We&apos;ll reply within one business day with
                  honest next steps, including when we&apos;re not the right fit.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <ul className="silver-frame divide-y divide-border rounded-4xl bg-card/80 p-2 backdrop-blur">
                {channels.map((c) => {
                  const inner = (
                    <>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl icon-tile text-icon">
                        <c.icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs text-muted-foreground">{c.label}</span>
                        <span className="block truncate font-medium">{c.value}</span>
                      </span>
                      <span className="hidden text-right text-xs text-muted-foreground sm:block">{c.note}</span>
                      {c.href && <ArrowUpRight className="h-4 w-4 shrink-0 text-icon" aria-hidden />}
                    </>
                  );
                  return (
                    <li key={c.label}>
                      {c.href ? (
                        <a
                          href={c.href}
                          {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="flex items-center gap-4 rounded-3xl p-4 transition-colors duration-200 hover:bg-tint"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 p-4">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ---------- Form + what happens next ---------- */}
      <Section id="form" className="scroll-mt-32 pb-16 pt-6 md:pb-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading size="compact" eyebrow="What happens next" title="From first message to a clear plan" />
            <ol className="relative mt-8 space-y-6">
              <span aria-hidden className="absolute bottom-3 left-[1.0625rem] top-3 w-px bg-gradient-to-b from-steel/60 via-border to-transparent" />
              {nextSteps.map((s, i) => (
                <li key={s.title}>
                  <Reveal delay={i * 0.06} className="relative flex gap-4">
                    <span className="relative z-[1] flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-foreground font-display text-xs font-semibold text-background ring-4 ring-background">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="pt-1.5">
                      <h3 className="font-semibold">{s.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </Section>

      {/* ---------- FAQ ---------- */}
      <Section className="py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <SectionHeading
            size="compact"
            eyebrow="FAQ"
            title="Before you get in touch"
            description="Short answers to what people usually ask before a first call."
          />
          <FAQ items={faqs} />
        </div>
      </Section>
    </>
  );
}
