import Link from "next/link";
import { prisma } from "@/lib/prisma";
import SiteSettingsForm from "@/components/admin/SiteSettingsForm";
import { ArrowRight, Scale } from "lucide-react";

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

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="h-10 w-10 rounded-xl bg-[#eef9ff] text-[#06a3da] flex items-center justify-center shrink-0">
            <Scale className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-[#091e3e]">Privacy Policy &amp; Terms &amp; Conditions</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Edit titles, updated dates, and structured legal sections published on /privacy and /terms.
            </p>
          </div>
        </div>
        <Link
          href="/admin/legal"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#091e3e] px-4 py-2 text-xs font-bold text-white hover:bg-[#06a3da] transition"
        >
          Edit Legal Pages
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
