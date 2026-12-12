import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/legal/legal-page";
import { legalDocs } from "@/data/legal";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  path: "/terms",
  description: legalDocs.terms.intro,
});

export default function TermsPage() {
  return <LegalPage doc={legalDocs.terms} />;
}
