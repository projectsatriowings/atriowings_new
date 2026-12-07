import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import LegalDocumentClient from "@/components/public/LegalDocumentClient";
import { DEFAULT_PRIVACY_POLICY, parseLegalDocument } from "@/lib/legal-content";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const settings = await prisma.siteSettings.findUnique({ where: { id: "default" } });
  const title = settings?.privacyPolicyTitle || DEFAULT_PRIVACY_POLICY.title;
  const description = settings?.privacyPolicySubtitle || DEFAULT_PRIVACY_POLICY.subtitle;
  return {
    title,
    description,
  };
}

export default async function PrivacyPage() {
  const settings = await prisma.siteSettings.findUnique({ where: { id: "default" } });

  const title = settings?.privacyPolicyTitle || DEFAULT_PRIVACY_POLICY.title;
  const subtitle = settings?.privacyPolicySubtitle || DEFAULT_PRIVACY_POLICY.subtitle;
  const updatedLabel = settings?.privacyPolicyUpdatedAt || DEFAULT_PRIVACY_POLICY.updatedAt;
  const parsed = parseLegalDocument(settings?.privacyPolicyContent, DEFAULT_PRIVACY_POLICY.content);

  return (
    <LegalDocumentClient
      type="privacy"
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
