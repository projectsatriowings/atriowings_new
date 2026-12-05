import { prisma } from "@/lib/prisma";
import EnquiriesManager from "@/components/admin/EnquiriesManager";

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage() {
  const enquiries = await prisma.contactEnquiry.findMany({
    orderBy: { createdAt: "desc" },
  });

  const serialized = enquiries.map((e) => ({
    ...e,
    createdAt: e.createdAt.toISOString(),
  }));

  return <EnquiriesManager enquiries={serialized} />;
}
