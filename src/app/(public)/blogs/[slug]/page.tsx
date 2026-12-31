import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { isHtmlContent, sanitizeBlogHtml } from "@/lib/sanitize-html";
import { ArrowLeft, ArrowRight, Calendar, Clock, Share2, User } from "lucide-react";
import ArticleTocCard from "@/components/public/ArticleTocCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || post.status !== "PUBLISHED") return {};

  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;
  const ogImg = post.ogImage || post.coverImage || "/img/og-image.png";

  return {
    title,
    description,
    alternates: {
      canonical: `/blogs/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/blogs/${slug}`,
      images: [{ url: ogImg }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImg],
    },
  };
}

function toAnchorId(text: string, idx: number): string {
  const slug = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return slug || `section-${idx}`;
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

  // Record reader view in PostgreSQL
  await prisma.blogPost
    .update({
      where: { id: post.id },
      data: { viewCount: { increment: 1 } },
    })
    .catch(() => {});

  const related = await prisma.blogPost.findMany({
    where: {
      status: "PUBLISHED",
      id: { not: post.id },
      ...(post.categoryId ? { categoryId: post.categoryId } : {}),
    },
    take: 4,
    orderBy: { publishedAt: "desc" },
  });

  const htmlMode = isHtmlContent(post.content);
  let renderedHtml = "";
  let headings: Array<{ id: string; text: string }> = [];

  if (htmlMode) {
    let idx = 0;
    renderedHtml = sanitizeBlogHtml(post.content).replace(
      /<(h[1-3])([^>]*)>([\s\S]*?)<\/\1>/gi,
      (_full, tag: string, attrs: string, inner: string) => {
        const plain = inner.replace(/<[^>]+>/g, "").trim();
        const id = toAnchorId(plain, idx++);
        headings.push({ id, text: plain });
        const cleanAttrs = attrs.replace(/\s+id\s*=\s*["'][^"']*["']/i, "");
        return `<${tag}${cleanAttrs} id="${id}" class="scroll-mt-24">${inner}</${tag}>`;
      }
    );
  }

  const blocks = htmlMode
    ? []
    : post.content.split(/\n{2,}/).filter((b) => b.trim().length > 0);

  if (!htmlMode) {
    headings = blocks
      .map((b, idx) => {
        const trimmed = b.trim();
        if (!trimmed.startsWith("## ")) return null;
        const text = trimmed.replace(/^##\s+/, "");
        return { id: toAnchorId(text, idx), text };
      })
      .filter((h): h is { id: string; text: string } => h !== null);
  }

  const plainWords = post.content
    .replace(/<[^>]+>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const readTimeLabel = post.readTime || `${Math.max(2, Math.ceil(plainWords / 200))} min read`;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://atriowings.in";
  const articleUrl = `${siteUrl}/blogs/${post.slug}`;

  return (
    <article className="bg-slate-50 min-h-screen">
      {/* Clean Light Editorial Header */}
      <header className="relative overflow-hidden bg-gradient-to-b from-[#eef9ff]/80 via-white to-slate-50 border-b border-slate-200/70 pt-28 pb-10">
        <div className="pointer-events-none absolute -top-24 right-1/4 h-64 w-64 rounded-full bg-[#06a3da]/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-[#091e3e] hover:border-[#06a3da] hover:text-[#06a3da] transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Blogs
            </Link>

            {post.category && (
              <span className="inline-flex rounded-full bg-[#eef9ff] border border-[#06a3da]/25 px-3.5 py-1.5 text-xs font-bold text-[#06a3da]">
                {post.category.name}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight text-[#091e3e] max-w-5xl">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-600 pt-1">
            <span className="inline-flex items-center gap-2 font-semibold text-[#091e3e]">
              <User className="h-4 w-4 text-[#06a3da]" />
              {post.authorName}
            </span>
            {post.publishedAt && (
              <span className="inline-flex items-center gap-2" suppressHydrationWarning>
                <Calendar className="h-4 w-4 text-[#06a3da]" />
                {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                  timeZone: "UTC",
                })}
              </span>
            )}
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#06a3da]" />
              {readTimeLabel}
            </span>
          </div>
        </div>
      </header>

      {/* Main Full-Container 2-Column Editorial Layout */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Article Body */}
          <div className="lg:col-span-8 rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-sm space-y-8">
            {post.coverImage && (
              <div className="overflow-hidden rounded-2xl border border-slate-100 aspect-[16/9] bg-slate-100">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="rounded-2xl border-l-4 border-[#06a3da] bg-[#eef9ff]/50 px-5 py-4 text-base sm:text-lg font-semibold text-[#091e3e] leading-relaxed">
              {post.excerpt}
            </div>

            {htmlMode ? (
              <div
                className="space-y-4 text-slate-700 leading-relaxed text-[16px] sm:text-[17px] [&_h1]:text-2xl [&_h1]:sm:text-3xl [&_h1]:font-extrabold [&_h1]:text-[#091e3e] [&_h1]:pt-4 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-[#091e3e] [&_h2]:pt-4 [&_h2]:pb-1 [&_h2]:border-b [&_h2]:border-slate-100 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-[#091e3e] [&_h3]:pt-3 [&_p]:my-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_blockquote]:border-l-4 [&_blockquote]:border-[#06a3da] [&_blockquote]:bg-slate-50 [&_blockquote]:px-4 [&_blockquote]:py-2 [&_blockquote]:italic [&_a]:text-[#06a3da] [&_a]:underline"
                dangerouslySetInnerHTML={{ __html: renderedHtml }}
              />
            ) : (
              <div className="space-y-5 text-slate-700 leading-relaxed text-[16px] sm:text-[17px]">
                {blocks.map((block, idx) => {
                  const trimmed = block.trim();
                  if (trimmed.startsWith("## ")) {
                    const text = trimmed.replace(/^##\s+/, "");
                    return (
                      <h2
                        key={idx}
                        id={toAnchorId(text, idx)}
                        className="scroll-mt-24 text-2xl sm:text-[1.65rem] font-extrabold text-[#091e3e] pt-5 pb-1 border-b border-slate-100"
                      >
                        {text}
                      </h2>
                    );
                  }
                  if (trimmed.startsWith("- ")) {
                    const items = trimmed
                      .split("\n")
                      .map((l) => l.replace(/^-\s+/, "").trim())
                      .filter(Boolean);
                    return (
                      <ul key={idx} className="space-y-2.5 pl-5 list-disc marker:text-[#06a3da]">
                        {items.map((item, i) => (
                          <li key={i} className="pl-1">
                            {item}
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  return <p key={idx}>{trimmed}</p>;
                })}
              </div>
            )}

            {/* Social Share Footer */}
            <div className="border-t border-slate-200 pt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-[#091e3e]">
                <Share2 className="h-4 w-4 text-[#06a3da]" />
                Share this article
              </span>
              <div className="flex gap-2.5">
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#06a3da] hover:bg-[#eef9ff] hover:text-[#06a3da] transition"
                >
                  LinkedIn
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(articleUrl)}&text=${encodeURIComponent(post.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700 hover:border-[#06a3da] hover:bg-[#eef9ff] hover:text-[#06a3da] transition"
                >
                  X / Twitter
                </a>
              </div>
            </div>
          </div>

          {/* Sticky Editorial Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <ArticleTocCard headings={headings} />

            {/* Consultation CTA Card */}
            <div className="rounded-3xl bg-[#091e3e] text-white p-6 shadow-md space-y-4 relative overflow-hidden">
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#06a3da]/25 blur-2xl" />
              <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]">
                Atriowings Technologies
              </span>
              <h2 className="text-xl font-extrabold leading-snug">
                Need help scaling your website or digital marketing?
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Talk to our engineering and growth specialists for a tailored roadmap.
              </p>
              <Link
                href="/contact?tab=quote"
                className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0487b6] transition"
              >
                Request a Free Quote
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Sidebar Related Articles */}
            {related.length > 0 && (
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#091e3e]">
                  More Articles
                </h2>
                <div className="divide-y divide-slate-100">
                  {related.map((r) => (
                    <Link
                      key={r.id}
                      href={`/blogs/${r.slug}`}
                      className="group flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <img
                        src={r.coverImage || "/img/Services/webdesiging1.webp"}
                        alt={r.title}
                        className="h-14 w-20 rounded-xl object-cover shrink-0 bg-slate-100"
                      />
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-[#091e3e] group-hover:text-[#06a3da] transition line-clamp-2 leading-snug">
                          {r.title}
                        </h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </article>
  );
}
