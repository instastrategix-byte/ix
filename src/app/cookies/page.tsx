import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/sections/legal/legal-page";
import { legalDocs } from "@/data/legal";

export const metadata: Metadata = buildMetadata({
  title: "Cookie Policy",
  path: "/cookies",
  description: legalDocs.cookies.intro,
});

export default function CookiesPage() {
  return <LegalPage doc={legalDocs.cookies} />;
}
