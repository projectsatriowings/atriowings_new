import Link from "next/link";
import { prisma } from "@/lib/prisma";
import PageContentEditor from "@/components/admin/PageContentEditor";
import { ArrowRight, Scale } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminContentPage() {
  const sections = await prisma.pageContent.findMany({
    orderBy: [{ pageKey: "asc" }, { sectionKey: "asc" }],
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#091e3e]">Website Content CMS</h1>
          <p className="mt-1 text-sm text-slate-500">
            Edit Home and About Us headings, descriptions, CTAs, and imagery directly from the database.
          </p>
        </div>
        <Link
          href="/admin/legal"
          className="inline-flex items-center gap-2 rounded-xl border border-[#06a3da]/30 bg-[#eef9ff] px-4 py-2 text-xs font-bold text-[#06a3da] hover:bg-[#06a3da] hover:text-white transition"
        >
          <Scale className="h-4 w-4" />
          Manage Privacy Policy &amp; Terms
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="space-y-5">
        {sections.map((section) => (
          <PageContentEditor key={section.id} section={section} />
        ))}
      </div>
    </div>
  );
}
