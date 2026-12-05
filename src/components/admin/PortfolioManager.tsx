"use client";

import { useActionState, useState } from "react";
import {
  upsertPortfolioProjectAction,
  deletePortfolioProjectAction,
  type ActionResponse,
} from "@/app/actions/admin-cms";
import { Plus, Pencil, Trash2, X, CheckCircle2, AlertCircle } from "lucide-react";

interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  categoryId: string;
  category: { name: string };
  imageUrl: string;
  projectUrl: string | null;
  clientName: string | null;
  displayOrder: number;
  isPublished: boolean;
  isFeatured: boolean;
}

export default function PortfolioManager({
  projects,
  categories,
}: {
  projects: ProjectItem[];
  categories: Array<{ id: string; name: string }>;
}) {
  const [editing, setEditing] = useState<ProjectItem | null>(null);
  const [creating, setCreating] = useState(false);
  const [state, action, isPending] = useActionState<ActionResponse | null, FormData>(
    upsertPortfolioProjectAction,
    null
  );

  const active = creating
    ? {
        id: "",
        title: "",
        slug: "",
        summary: "",
        categoryId: categories[0]?.id || "",
        imageUrl: "/img/portfolio/universal-engineering.webp",
        projectUrl: "",
        clientName: "",
        displayOrder: projects.length + 1,
        isPublished: true,
        isFeatured: false,
      }
    : editing;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#091e3e]">Portfolio Management</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage verified client projects displayed on the website.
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
          Add Project
        </button>
      </div>

      {active && (
        <form action={action} className="rounded-2xl border border-[#06a3da]/30 bg-white p-6 shadow-md space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-[#091e3e]">
              {creating ? "New Portfolio Project" : `Edit: ${active.title}`}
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
            <div
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm ${
                state.success
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}
            >
              {state.success ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
              <span>{state.message}</span>
            </div>
          )}

          <input type="hidden" name="id" value={active.id} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Project Title</label>
              <input name="title" defaultValue={active.title} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Slug</label>
              <input name="slug" defaultValue={active.slug} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Category</label>
              <select name="categoryId" defaultValue={active.categoryId} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm">
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Summary</label>
            <textarea name="summary" rows={2} defaultValue={active.summary} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Image URL</label>
              <input name="imageUrl" defaultValue={active.imageUrl} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Project URL</label>
              <input name="projectUrl" defaultValue={active.projectUrl || ""} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Client Name</label>
              <input name="clientName" defaultValue={active.clientName || ""} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Order</label>
              <input name="displayOrder" type="number" defaultValue={active.displayOrder} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <input type="checkbox" name="isPublished" defaultChecked={active.isPublished} className="h-4 w-4" />
              Published
            </label>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <input type="checkbox" name="isFeatured" defaultChecked={active.isFeatured} className="h-4 w-4" />
              Featured on Homepage
            </label>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="rounded-xl bg-[#06a3da] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0487b6] disabled:opacity-60 cursor-pointer"
          >
            {isPending ? "Saving..." : "Save Project"}
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((p) => (
          <div key={p.id} className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm flex flex-col">
            <img src={p.imageUrl} alt={p.title} className="h-44 w-full object-cover bg-slate-100" />
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-semibold text-[#06a3da]">{p.category.name}</span>
                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${p.isPublished ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                    {p.isPublished ? "Published" : "Draft"}
                  </span>
                </div>
                <h3 className="font-bold text-[#091e3e]">{p.title}</h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{p.summary}</p>
              </div>
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => {
                    setCreating(false);
                    setEditing(p);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-[#06a3da] cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
                <form action={deletePortfolioProjectAction}>
                  <input type="hidden" name="id" value={p.id} />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
