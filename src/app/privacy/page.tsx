import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import { privacyPolicy } from "@/data/legal";

export const metadata: Metadata = { title: privacyPolicy.title, description: privacyPolicy.description, alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return <LegalPage {...privacyPolicy} image={{ src: "/images/gallery/dark-fern.webp", alt: "" }} />;
}
