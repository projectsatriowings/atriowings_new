import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ArrowLeft, Calendar, User } from "lucide-react";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || post.status !== "PUBLISHED") return {};

  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      images: post.ogImage || post.coverImage ? [{ url: (post.ogImage || post.coverImage)! }] : undefined,
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({
    where: { slug },
    include: { category: true },
  });

  if (!post || post.status !== "PUBLISHED") {
    notFound();
  }

  const related = await prisma.blogPost.findMany({
    where: {
      status: "PUBLISHED",
      id: { not: post.id },
      ...(post.categoryId ? { categoryId: post.categoryId } : {}),
    },
    take: 3,
    orderBy: { publishedAt: "desc" },
  });

  const blocks = post.content.split(/\n{2,}/).filter((b) => b.trim().length > 0);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://atriowings.in";
  const articleUrl = `${siteUrl}/blogs/${post.slug}`;

  return (
    <article className="bg-white">
      <header className="bg-[#091e3e] text-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-5">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#38bdf8] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Blogs
          </Link>

          {post.category && (
            <div>
              <span className="inline-flex rounded-full bg-[#06a3da]/20 border border-[#06a3da]/40 px-3 py-1 text-xs font-bold text-[#38bdf8]">
                {post.category.name}
              </span>
            </div>
          )}

          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-5 text-xs text-slate-300 pt-1">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4 text-[#06a3da]" />
              {post.authorName}
            </span>
            {post.publishedAt && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#06a3da]" />
                {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {post.coverImage && (
          <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-lg aspect-[16/9] bg-slate-100">
            <img
              src={post.coverImage}
              alt={post.title}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <p className="text-lg font-semibold text-slate-700 leading-relaxed border-l-4 border-[#06a3da] pl-4">
          {post.excerpt}
        </p>

        <div className="space-y-5 text-slate-700 leading-relaxed text-base">
          {blocks.map((block, idx) => {
            const trimmed = block.trim();
            if (trimmed.startsWith("## ")) {
              return (
                <h2 key={idx} className="text-2xl font-extrabold text-[#091e3e] pt-4">
                  {trimmed.replace(/^##\s+/, "")}
                </h2>
              );
            }
            if (trimmed.startsWith("- ")) {
              const items = trimmed
                .split("\n")
                .map((l) => l.replace(/^-\s+/, "").trim())
                .filter(Boolean);
              return (
                <ul key={idx} className="list-disc pl-6 space-y-2">
                  {items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              );
            }
            return <p key={idx}>{trimmed}</p>;
          })}
        </div>

        {/* Social Share */}
        <div className="border-t border-slate-200 pt-6 flex flex-wrap items-center justify-between gap-4">
          <span className="text-sm font-bold text-[#091e3e]">Share this article:</span>
          <div className="flex gap-2">
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#06a3da] hover:text-[#06a3da]"
            >
              LinkedIn
            </a>
            <a
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(articleUrl)}&text=${encodeURIComponent(post.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#06a3da] hover:text-[#06a3da]"
            >
              X / Twitter
            </a>
          </div>
        </div>
      </div>

      {/* Related Blogs */}
      {related.length > 0 && (
        <section className="bg-slate-50 py-16 border-t border-slate-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-extrabold text-[#091e3e] mb-8">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/blogs/${r.slug}`}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-lg transition"
                >
                  <img
                    src={r.coverImage || "/img/Services/webdesiging1.webp"}
                    alt={r.title}
                    className="h-44 w-full object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-bold text-[#091e3e] line-clamp-2">{r.title}</h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{r.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
