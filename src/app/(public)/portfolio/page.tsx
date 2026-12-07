import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import PortfolioFilterGrid from "@/components/public/PortfolioFilterGrid";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Portfolio | Client Projects & Case Studies",
  description:
    "Explore websites, digital marketing campaigns, and UI/UX systems delivered by Atriowings Technologies.",
};

export default async function PortfolioPage() {
  const [projects, categories] = await Promise.all([
    prisma.portfolioProject.findMany({
      where: { isPublished: true },
      orderBy: { displayOrder: "asc" },
      include: { category: true },
    }),
    prisma.portfolioCategory.findMany({ orderBy: { displayOrder: "asc" } }),
  ]);

  return (
    <>
      <section className="bg-[#091e3e] text-white pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex rounded-full border border-[#06a3da]/30 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
            Our Work
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold">
            Client Portfolio &amp; Delivered Solutions
          </h1>
          <p className="mx-auto max-w-2xl text-slate-300">
            Real-world web applications, corporate portals, and growth campaigns built for our clients.
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PortfolioFilterGrid projects={projects} categories={categories} />
        </div>
      </section>
    </>
  );
}
