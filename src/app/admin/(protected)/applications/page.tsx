import { prisma } from "@/lib/prisma";
import ApplicationsManager from "@/components/admin/ApplicationsManager";

export const dynamic = "force-dynamic";

export default async function AdminApplicationsPage() {
  const [applications, jobs] = await Promise.all([
    prisma.careerApplication.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        job: { select: { id: true, title: true } },
        notes: { orderBy: { createdAt: "desc" } },
      },
    }),
    prisma.jobOpening.findMany({
      orderBy: { displayOrder: "asc" },
      select: { id: true, title: true },
    }),
  ]);

  const serialized = applications.map((a) => ({
    ...a,
    createdAt: a.createdAt.toISOString(),
    notes: a.notes.map((n) => ({
      ...n,
      createdAt: n.createdAt.toISOString(),
    })),
  }));

  return <ApplicationsManager applications={serialized} jobs={jobs} />;
}
