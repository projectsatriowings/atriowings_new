import { prisma } from "@/lib/prisma";
import CareersManager from "@/components/admin/CareersManager";

export const dynamic = "force-dynamic";

export default async function AdminCareersPage() {
  const jobs = await prisma.jobOpening.findMany({
    orderBy: { displayOrder: "asc" },
    include: { _count: { select: { applications: true } } },
  });

  const serialized = jobs.map((j) => ({
    ...j,
    closingDate: j.closingDate ? j.closingDate.toISOString() : null,
  }));

  return <CareersManager jobs={serialized} />;
}
