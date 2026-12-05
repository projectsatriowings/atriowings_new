import { prisma } from "@/lib/prisma";
import SiteSettingsForm from "@/components/admin/SiteSettingsForm";

export const dynamic = "force-dynamic";

export default async function AdminSeoPage() {
  const settings = await prisma.siteSettings.findUnique({ where: { id: "default" } });
  if (!settings) {
    return <p className="text-sm text-slate-500">SEO settings not initialized.</p>;
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-[#091e3e]">SEO Settings</h1>
        <p className="mt-1 text-sm text-slate-500">
          Configure global default titles, meta descriptions, and Open Graph imagery.
        </p>
      </div>
      <SiteSettingsForm settings={settings} mode="seo" />
    </div>
  );
}
