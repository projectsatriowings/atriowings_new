import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import LegalDocumentClient from "@/components/public/LegalDocumentClient";
import { DEFAULT_TERMS_CONDITIONS, parseLegalDocument } from "@/lib/legal-content";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await prisma.siteSettings.findUnique({ where: { id: "default" } });
  const title = settings?.termsTitle || DEFAULT_TERMS_CONDITIONS.title;
  const description = settings?.termsSubtitle || DEFAULT_TERMS_CONDITIONS.subtitle;
  return {
    title,
    description,
  };
}

export default async function TermsPage() {
  const settings = await prisma.siteSettings.findUnique({ where: { id: "default" } });

  const title = settings?.termsTitle || DEFAULT_TERMS_CONDITIONS.title;
  const subtitle = settings?.termsSubtitle || DEFAULT_TERMS_CONDITIONS.subtitle;
  const updatedLabel = settings?.termsUpdatedAt || DEFAULT_TERMS_CONDITIONS.updatedAt;
  const parsed = parseLegalDocument(settings?.termsContent, DEFAULT_TERMS_CONDITIONS.content);

  return (
    <LegalDocumentClient
      type="terms"
      title={title}
      subtitle={subtitle}
      updatedLabel={updatedLabel}
      companyName={settings?.companyName || "Atriowings Technologies"}
      address={
        settings?.address ||
        "No. 1, Gurudev Complex, 57th St, Venkatraman Nagar, Korattur, Chennai, Tamil Nadu 600080."
      }
      email={settings?.email || "info@atriowings.in"}
      phone={settings?.phone || "+91 8825948859"}
      introHtml={parsed.introHtml}
      sections={parsed.sections}
      readTimeMinutes={parsed.readTimeMinutes}
    />
  );
}
