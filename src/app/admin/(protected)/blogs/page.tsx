import { prisma } from "@/lib/prisma";
import BlogsManager from "@/components/admin/BlogsManager";

export const dynamic = "force-dynamic";

export default async function AdminBlogsPage() {
  const [posts, categories] = await Promise.all([
    prisma.blogPost.findMany({
      orderBy: { createdAt: "desc" },
      include: { category: { select: { name: true } } },
    }),
    prisma.blogCategory.findMany({ orderBy: { name: "asc" } }),
  ]);

  const serialized = posts.map((p) => ({
    ...p,
    publishedAt: p.publishedAt ? p.publishedAt.toISOString() : null,
  }));

  return <BlogsManager posts={serialized} categories={categories} />;
}
