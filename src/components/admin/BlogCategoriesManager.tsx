"use client";

import { useActionState } from "react";
import {
  upsertBlogCategoryAction,
  deleteBlogCategoryAction,
  type ActionResponse,
} from "@/app/actions/admin-cms";
import { Trash2, CheckCircle2, AlertCircle } from "lucide-react";

export default function BlogCategoriesManager({
  categories,
}: {
  categories: Array<{
    id: string;
    name: string;
    slug: string;
    description: string | null;
    _count: { posts: number };
  }>;
}) {
  const [state, action, isPending] = useActionState<ActionResponse | null, FormData>(
    upsertBlogCategoryAction,
    null
  );

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-[#091e3e]">Blog Categories</h1>
        <p className="mt-1 text-sm text-slate-500">Organize published articles by topic.</p>
      </div>

      <form action={action} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
        <h2 className="text-sm font-bold text-[#091e3e]">Add or Update Category</h2>
        {state && (
          <div className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm ${state.success ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
            {state.success ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
            <span>{state.message}</span>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input name="name" placeholder="Category Name" required className="rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          <input name="slug" placeholder="category-slug" required className="rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          <input name="description" placeholder="Short description" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" />
        </div>
        <button type="submit" disabled={isPending} className="rounded-xl bg-[#06a3da] px-4 py-2 text-sm font-bold text-white cursor-pointer">
          {isPending ? "Saving..." : "Save Category"}
        </button>
      </form>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3">Articles</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {categories.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 font-semibold text-[#091e3e]">{c.name}</td>
                <td className="px-4 py-3 font-mono text-xs text-slate-500">{c.slug}</td>
                <td className="px-4 py-3 text-slate-600">{c._count.posts}</td>
                <td className="px-4 py-3 text-right">
                  <form action={deleteBlogCategoryAction}>
                    <input type="hidden" name="id" value={c.id} />
                    <button type="submit" className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1 text-xs text-red-600 hover:bg-red-50 cursor-pointer">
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
