import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/legal/legal-page";
import { legalDocs } from "@/data/legal";

export const metadata: Metadata = buildMetadata({
  title: "Refund Policy",
  path: "/refund",
  description: legalDocs.refund.intro,
});

export default function RefundPage() {
  return <LegalPage doc={legalDocs.refund} />;
}
