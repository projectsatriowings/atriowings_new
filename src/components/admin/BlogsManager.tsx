"use client";

import { useActionState, useState } from "react";
import {
  upsertBlogPostAction,
  deleteBlogPostAction,
  type ActionResponse,
} from "@/app/actions/admin-cms";
import { Plus, Pencil, Trash2, X, Search, CheckCircle2, AlertCircle } from "lucide-react";

interface BlogItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  authorName: string;
  categoryId: string | null;
  category: { name: string } | null;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
  isFeatured: boolean;
  publishedAt: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  ogImage: string | null;
}

export default function BlogsManager({
  posts,
  categories,
}: {
  posts: BlogItem[];
  categories: Array<{ id: string; name: string }>;
}) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [editing, setEditing] = useState<BlogItem | null>(null);
  const [creating, setCreating] = useState(false);
  const [state, action, isPending] = useActionState<ActionResponse | null, FormData>(
    upsertBlogPostAction,
    null
  );

  const filtered = posts.filter((p) => {
    const matchStatus = statusFilter === "ALL" || p.status === statusFilter;
    const matchSearch =
      !search.trim() ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.slug.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const active = creating
    ? {
        id: "",
        title: "",
        slug: "",
        excerpt: "",
        content: "",
        coverImage: "/img/Services/webdesiging1.webp",
        authorName: "Atriowings Editorial Team",
        categoryId: categories[0]?.id || "",
        status: "DRAFT" as const,
        isFeatured: false,
        publishedAt: null,
        seoTitle: "",
        seoDescription: "",
        ogImage: "",
      }
    : editing;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#091e3e]">Blogs Management</h1>
          <p className="mt-1 text-sm text-slate-500">
            Create, edit, draft, publish, and manage SEO metadata for blog articles.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setCreating(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0487b6] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          New Article
        </button>
      </div>

      {active && (
        <form action={action} className="rounded-2xl border border-[#06a3da]/30 bg-white p-6 shadow-md space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-[#091e3e]">
              {creating ? "Write New Article" : `Edit: ${active.title}`}
            </h2>
            <button
              type="button"
              onClick={() => {
                setCreating(false);
                setEditing(null);
              }}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {state && (
            <div className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm ${state.success ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
              {state.success ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
              <span>{state.message}</span>
            </div>
          )}

          <input type="hidden" name="id" value={active.id} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Article Title</label>
              <input name="title" defaultValue={active.title} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Slug</label>
              <input name="slug" defaultValue={active.slug} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Category</label>
              <select name="categoryId" defaultValue={active.categoryId || ""} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm">
                <option value="">Uncategorized</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Status</label>
              <select name="status" defaultValue={active.status} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm">
                <option value="DRAFT">Draft</option>
                <option value="PUBLISHED">Published</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Author</label>
              <input name="authorName" defaultValue={active.authorName} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Cover Image URL</label>
              <input name="coverImage" defaultValue={active.coverImage || ""} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Excerpt</label>
            <textarea name="excerpt" rows={2} defaultValue={active.excerpt} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Content (Markdown headings ## and bullet lists - supported)
            </label>
            <textarea name="content" rows={10} defaultValue={active.content} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-mono" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">SEO Title</label>
              <input name="seoTitle" defaultValue={active.seoTitle || ""} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">SEO Description</label>
              <input name="seoDescription" defaultValue={active.seoDescription || ""} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <input type="checkbox" name="isFeatured" defaultChecked={active.isFeatured} className="h-4 w-4" />
              Featured Blog
            </label>
            <button
              type="submit"
              disabled={isPending}
              className="rounded-xl bg-[#06a3da] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0487b6] disabled:opacity-60 cursor-pointer"
            >
              {isPending ? "Saving..." : "Save Article"}
            </button>
          </div>
        </form>
      )}

      {/* Search & Filter */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search blogs by title or slug..."
            className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-4 py-2 text-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
        >
          <option value="ALL">All Statuses</option>
          <option value="PUBLISHED">Published</option>
          <option value="DRAFT">Draft</option>
          <option value="ARCHIVED">Archived</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Article</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50/70">
                <td className="px-4 py-3">
                  <p className="font-bold text-[#091e3e]">{p.title}</p>
                  <p className="text-xs font-mono text-slate-400">/blogs/{p.slug}</p>
                </td>
                <td className="px-4 py-3 text-xs text-slate-600">{p.category?.name || "—"}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      p.status === "PUBLISHED"
                        ? "bg-emerald-50 text-emerald-700"
                        : p.status === "DRAFT"
                        ? "bg-amber-50 text-amber-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {p.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => {
                      setCreating(false);
                      setEditing(p);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-[#06a3da] mr-2 cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </button>
                  <form action={deleteBlogPostAction} className="inline">
                    <input type="hidden" name="id" value={p.id} />
                    <button type="submit" className="inline-flex items-center rounded-lg border border-red-200 px-2.5 py-1 text-xs text-red-600 hover:bg-red-50 cursor-pointer">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
