import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import { termsOfUse } from "@/data/legal";

export const metadata: Metadata = { title: termsOfUse.title, description: termsOfUse.description, alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return <LegalPage {...termsOfUse} image={{ src: "/images/gallery/dark-fern.webp", alt: "" }} />;
}
