import { prisma } from "@/lib/prisma";
import PageContentEditor from "@/components/admin/PageContentEditor";

export const dynamic = "force-dynamic";

export default async function AdminContentPage() {
  const sections = await prisma.pageContent.findMany({
    orderBy: [{ pageKey: "asc" }, { sectionKey: "asc" }],
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#091e3e]">Website Content CMS</h1>
        <p className="mt-1 text-sm text-slate-500">
          Edit Home and About Us headings, descriptions, CTAs, and imagery directly from the database.
        </p>
      </div>

      <div className="space-y-5">
        {sections.map((section) => (
          <PageContentEditor key={section.id} section={section} />
        ))}
      </div>
    </div>
  );
}
