import { prisma } from "@/lib/prisma";
import SiteSettingsForm from "@/components/admin/SiteSettingsForm";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settings = await prisma.siteSettings.findUnique({ where: { id: "default" } });
  if (!settings) {
    return <p className="text-sm text-slate-500">Site settings not initialized.</p>;
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-[#091e3e]">Website Settings</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage company contact details, footer copy, and social media links.
        </p>
      </div>
      <SiteSettingsForm settings={settings} mode="general" />
    </div>
  );
}
