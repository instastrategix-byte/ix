import type { Metadata } from "next";
import { Lock, Gauge, Calculator } from "lucide-react";
import { buildMetadata, breadcrumbSchema, jsonLd } from "@/lib/seo";
import { siteConfig } from "@/constants/site";
import { tools } from "@/data/tools";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { CTA } from "@/components/sections/cta";
import { Reveal } from "@/components/shared/reveal";
import { FAQ } from "@/components/shared/faq";
import { ToolsDirectory } from "@/components/tools/tools-directory";

export const metadata: Metadata = buildMetadata({
  title: "Free SEO & Marketing Tools | Instastrategix",
  absoluteTitle: true,
  path: "/tools",
  description:
    "12 free SEO and marketing tools: SERP preview, title checker, schema generator, robots.txt and sitemap validators, UTM builder, ROAS, CPA and readability calculators.",
});

const PRINCIPLES = [
  { icon: Lock, title: "Private by design", body: "Everything runs in your browser. Text, keyword lists and campaign numbers are not uploaded or stored." },
  { icon: Calculator, title: "Real formulas, shown", body: "Every calculation uses a standard formula and shows its working, so you can check the numbers yourself." },
  { icon: Gauge, title: "Honest about limits", body: "Tools analyse what you paste. Nothing pretends to crawl your site or predict rankings." },
];

const FAQS = [
  { question: "Are these tools really free?", answer: "Yes. There is no sign-up, usage limit or paid tier. They are tools we use in client work, published for anyone to use." },
  { question: "Is my data sent anywhere?", answer: "No. All analysis and calculation happens in your browser. Closing the tab discards your input." },
  { question: "Do the SEO tools fetch my website?", answer: "No. The validators and checkers work on the content you paste or upload. To check a live robots.txt or sitemap, open it in your browser and paste its contents." },
];

export default function ToolsPage() {
  const crumbs = [{ label: "Tools", href: "/tools" }];
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Free SEO & marketing tools",
    itemListElement: tools.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      url: `${siteConfig.url}/tools/${t.slug}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumbSchema(crumbs))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(itemList)} />
      <PageHero
        eyebrow="Free tools"
        title="SEO & marketing tools that do real work"
        description="Twelve focused tools for previewing snippets, validating technical files, planning content and checking campaign maths — free, private and running entirely in your browser."
        crumbs={crumbs}
      />

      <Section className="pt-0">
        <ToolsDirectory />
      </Section>

      <Section className="bg-muted/30">
        <div className="grid gap-4 md:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <div className="glass-card h-full p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl icon-tile text-icon">
                  <p.icon className="h-5 w-5" />
                </span>
                <h2 className="mt-5 font-semibold">{p.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-gradient md:text-4xl">Questions about the tools</h2>
            <p className="mt-4 text-muted-foreground">Each tool page also explains its method and limits in detail.</p>
          </div>
          <FAQ items={FAQS} />
        </div>
      </Section>

      <CTA
        title="Want the work done, not just measured?"
        description="Our team turns these checks into fixes — technical SEO, content and paid media that pay for themselves."
        secondaryLabel="Explore services"
        secondaryHref="/services"
      />
    </>
  );
}
