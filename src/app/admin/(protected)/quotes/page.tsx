import { prisma } from "@/lib/prisma";
import QuotesManager from "@/components/admin/QuotesManager";

export const dynamic = "force-dynamic";

export default async function AdminQuotesPage() {
  const quotes = await prisma.quoteRequest.findMany({
    orderBy: { createdAt: "desc" },
  });

  const serialized = quotes.map((q) => ({
    ...q,
    createdAt: q.createdAt.toISOString(),
  }));

  return <QuotesManager quotes={serialized} />;
}
