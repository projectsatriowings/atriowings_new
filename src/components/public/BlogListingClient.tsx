"use client";

import { useState } from "react";
import Link from "next/link";
import { StaggerCard, StaggerGrid } from "@/components/motion/MotionPrimitives";
import { ArrowRight, Search } from "lucide-react";

interface BlogPostItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string | null;
  authorName: string;
  isFeatured: boolean;
  publishedAt: string | null;
  category: { id: string; name: string; slug: string } | null;
}

export default function BlogListingClient({
  posts,
  categories,
}: {
  posts: BlogPostItem[];
  categories: Array<{ id: string; name: string; slug: string }>;
}) {
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("all");

  const featured = posts.find((p) => p.isFeatured) || posts[0];

  const filtered = posts.filter((p) => {
    const matchCat = selectedCat === "all" || p.category?.slug === selectedCat;
    const matchSearch =
      !search.trim() ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-12">
      {/* Featured Blog */}
      {featured && !search && selectedCat === "all" && (
        <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-md grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto bg-slate-100">
            <img
              src={featured.coverImage || "/img/Services/webdesiging1.webp"}
              alt={featured.title}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center space-y-4">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#eef9ff] px-3 py-1 text-xs font-bold text-[#06a3da]">
                Featured Article
              </span>
              {featured.category && (
                <span className="text-xs font-semibold text-slate-500">
                  {featured.category.name}
                </span>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#091e3e]">
              <Link href={`/blogs/${featured.slug}`} className="hover:text-[#06a3da] transition">
                {featured.title}
              </Link>
            </h2>
            <p className="text-slate-600 leading-relaxed">{featured.excerpt}</p>
            <Link
              href={`/blogs/${featured.slug}`}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#06a3da] hover:underline pt-2"
            >
              Read Full Article <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}

      {/* Search & Category Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCat("all")}
            className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
              selectedCat === "all"
                ? "bg-[#06a3da] text-white"
                : "bg-white border border-slate-200 text-slate-700 hover:border-[#06a3da]"
            }`}
          >
            All Topics
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedCat(c.slug)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
                selectedCat === c.slug
                  ? "bg-[#06a3da] text-white"
                  : "bg-white border border-slate-200 text-slate-700 hover:border-[#06a3da]"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles..."
            className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2 text-sm"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
          No articles match your search criteria.
        </div>
      ) : (
        <StaggerGrid
          key={`${selectedCat}:${search.trim().toLowerCase()}`}
          animateOnMount
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.map((post) => (
            <StaggerCard
              key={post.id}
              className="group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col justify-between"
            >
              <div>
                <Link href={`/blogs/${post.slug}`} className="block aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={post.coverImage || "/img/Services/webdesiging1.webp"}
                    alt={post.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </Link>
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-bold text-[#06a3da]">
                      {post.category?.name || "Insights"}
                    </span>
                    {post.publishedAt && (
                      <span suppressHydrationWarning>
                        {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          timeZone: "UTC",
                        })}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-[#091e3e] group-hover:text-[#06a3da] transition">
                    <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="text-sm text-slate-600 line-clamp-3">{post.excerpt}</p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <Link
                  href={`/blogs/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#06a3da]"
                >
                  Read Article <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </StaggerCard>
          ))}
        </StaggerGrid>
      )}
    </div>
  );
}
