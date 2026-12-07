import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import BlogListingClient from "@/components/public/BlogListingClient";
import { AnimatedHeadline } from "@/components/motion/MotionPrimitives";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blogs | Technology, Web Development & Digital Marketing",
  description:
    "Read the latest insights, guides, and strategies on web development, digital marketing, SEO, and product design from Atriowings Technologies.",
};

export default async function BlogsPage() {
  const [posts, categories] = await Promise.all([
    prisma.blogPost.findMany({
      where: { status: "PUBLISHED" },
      orderBy: { publishedAt: "desc" },
      include: { category: { select: { id: true, name: true, slug: true } } },
    }),
    prisma.blogCategory.findMany({ orderBy: { name: "asc" } }),
  ]);

  const serialized = posts.map((p) => ({
    ...p,
    publishedAt: p.publishedAt ? p.publishedAt.toISOString() : null,
  }));

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#eef9ff]/80 via-white to-slate-50 pt-28 pb-10 border-b border-slate-100">
        <div className="pointer-events-none absolute -top-24 right-1/4 h-64 w-64 rounded-full bg-[#06a3da]/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#06a3da]/25 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#06a3da] shadow-xs">
              Atriowings Journal
            </span>
            <AnimatedHeadline
              text="Ideas, Engineering & Digital Growth"
              className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#091e3e]"
            />
          </div>
          <p className="max-w-md text-sm sm:text-base text-slate-600 leading-relaxed">
            Deep dives, practical playbooks, and lessons from building fast web platforms and measurable marketing systems.
          </p>
        </div>
      </section>

      <section className="py-12 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogListingClient posts={serialized} categories={categories} />
        </div>
      </section>
    </>
  );
}
