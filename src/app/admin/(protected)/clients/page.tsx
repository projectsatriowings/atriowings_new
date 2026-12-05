import { prisma } from "@/lib/prisma";
import ClientsManager from "@/components/admin/ClientsManager";

export const dynamic = "force-dynamic";

export default async function AdminClientsPage() {
  const clients = await prisma.client.findMany({
    orderBy: { displayOrder: "asc" },
  });

  return <ClientsManager clients={clients} />;
}
