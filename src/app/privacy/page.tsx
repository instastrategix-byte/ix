import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/legal/legal-page";
import { legalDocs } from "@/data/legal";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  path: "/privacy",
  description: legalDocs.privacy.intro,
});

export default function PrivacyPage() {
  return <LegalPage doc={legalDocs.privacy} />;
}
