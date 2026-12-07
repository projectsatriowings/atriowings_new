import { prisma } from "@/lib/prisma";
import LegalPagesForm from "@/components/admin/LegalPagesForm";
import { DEFAULT_PRIVACY_POLICY, DEFAULT_TERMS_CONDITIONS } from "@/lib/legal-content";

export const dynamic = "force-dynamic";

export default async function AdminLegalPagesPage() {
  const settings = await prisma.siteSettings.findUnique({ where: { id: "default" } });

  const initialData = {
    privacyPolicyTitle: settings?.privacyPolicyTitle || DEFAULT_PRIVACY_POLICY.title,
    privacyPolicySubtitle: settings?.privacyPolicySubtitle || DEFAULT_PRIVACY_POLICY.subtitle,
    privacyPolicyUpdatedAt: settings?.privacyPolicyUpdatedAt || DEFAULT_PRIVACY_POLICY.updatedAt,
    privacyPolicyContent: settings?.privacyPolicyContent?.trim()
      ? settings.privacyPolicyContent
      : DEFAULT_PRIVACY_POLICY.content,
    termsTitle: settings?.termsTitle || DEFAULT_TERMS_CONDITIONS.title,
    termsSubtitle: settings?.termsSubtitle || DEFAULT_TERMS_CONDITIONS.subtitle,
    termsUpdatedAt: settings?.termsUpdatedAt || DEFAULT_TERMS_CONDITIONS.updatedAt,
    termsContent: settings?.termsContent?.trim()
      ? settings.termsContent
      : DEFAULT_TERMS_CONDITIONS.content,
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-[#091e3e]">Legal Pages Management</h1>
        <p className="mt-1 text-sm text-slate-500">
          Customize your public Privacy Policy and Terms &amp; Conditions titles, effective dates, and structured sections.
        </p>
      </div>

      <LegalPagesForm initialData={initialData} />
    </div>
  );
}
