import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import BlogListingClient from "@/components/public/BlogListingClient";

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
      <section className="bg-[#091e3e] text-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex rounded-full border border-[#06a3da]/30 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
            Atriowings Insights
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold">
            Technology &amp; Digital Marketing Blog
          </h1>
          <p className="mx-auto max-w-2xl text-slate-300">
            Practical guides on web engineering, SEO, analytics, and digital growth.
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogListingClient posts={serialized} categories={categories} />
        </div>
      </section>
    </>
  );
}
