"use client";

import { useState } from "react";
import Link from "next/link";
import { deleteBlogPostAction } from "@/app/actions/admin-cms";
import RichBlogEditor, { type BlogEditorItem } from "@/components/admin/RichBlogEditor";
import DeleteConfirmButton from "@/components/admin/DeleteConfirmButton";
import { Eye, ExternalLink, Pencil, Plus, Search } from "lucide-react";

export interface BlogTableItem extends BlogEditorItem {
  viewCount: number;
  category: { name: string } | null;
}

export default function BlogsManager({
  posts,
  categories,
}: {
  posts: BlogTableItem[];
  categories: Array<{ id: string; name: string }>;
}) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [editing, setEditing] = useState<BlogTableItem | null>(null);
  const [creating, setCreating] = useState(false);

  if (creating || editing) {
    return (
      <RichBlogEditor
        key={editing?.id || "new"}
        initialPost={editing}
        categories={categories}
        onCancel={() => {
          setCreating(false);
          setEditing(null);
        }}
      />
    );
  }

  const totalViews = posts.reduce((sum, p) => sum + (p.viewCount || 0), 0);

  const filtered = posts.filter((p) => {
    const matchStatus = statusFilter === "ALL" || p.status === statusFilter;
    const matchSearch =
      !search.trim() ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.slug.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#091e3e]">Blogs Management</h1>
          <p className="mt-1 text-sm text-slate-500">
            Write, preview, publish, and track reader views across {posts.length} articles (
            <strong className="text-[#06a3da]">{totalViews.toLocaleString()}</strong> total views).
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setCreating(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0487b6] cursor-pointer shadow-sm"
        >
          <Plus className="h-4 w-4" />
          Write New Blog Post
        </button>
      </div>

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
              <th className="px-4 py-3">Views</th>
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
                <td className="px-4 py-3 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-[#091e3e]">
                    <Eye className="h-3.5 w-3.5 text-[#06a3da]" />
                    {(p.viewCount || 0).toLocaleString()}
                  </span>
                </td>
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
                  {p.status === "PUBLISHED" && (
                    <Link
                      href={`/blogs/${p.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:border-[#06a3da] hover:text-[#06a3da] mr-2"
                      title="View Live"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  )}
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
                  <DeleteConfirmButton
                    id={p.id}
                    itemName={p.title}
                    entityLabel="blog post"
                    onDelete={deleteBlogPostAction}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
