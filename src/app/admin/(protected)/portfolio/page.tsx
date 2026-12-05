import { prisma } from "@/lib/prisma";
import PortfolioManager from "@/components/admin/PortfolioManager";

export const dynamic = "force-dynamic";

export default async function AdminPortfolioPage() {
  const [projects, categories] = await Promise.all([
    prisma.portfolioProject.findMany({
      orderBy: { displayOrder: "asc" },
      include: { category: { select: { name: true } } },
    }),
    prisma.portfolioCategory.findMany({ orderBy: { displayOrder: "asc" } }),
  ]);

  return <PortfolioManager projects={projects} categories={categories} />;
}
