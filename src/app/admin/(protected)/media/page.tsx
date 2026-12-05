import { prisma } from "@/lib/prisma";
import MediaManager from "@/components/admin/MediaManager";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  const assets = await prisma.mediaAsset.findMany({
    orderBy: { createdAt: "desc" },
  });

  const serialized = assets.map((a) => ({
    ...a,
    createdAt: a.createdAt.toISOString(),
  }));

  return <MediaManager assets={serialized} />;
}
