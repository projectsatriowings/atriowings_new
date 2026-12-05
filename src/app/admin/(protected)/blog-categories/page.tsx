import { prisma } from "@/lib/prisma";
import BlogCategoriesManager from "@/components/admin/BlogCategoriesManager";

export const dynamic = "force-dynamic";

export default async function AdminBlogCategoriesPage() {
  const categories = await prisma.blogCategory.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { posts: true } } },
  });

  return <BlogCategoriesManager categories={categories} />;
}
