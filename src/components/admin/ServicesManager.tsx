"use client";

import { useActionState, useState } from "react";
import {
  upsertServiceAction,
  deleteServiceAction,
  type ActionResponse,
} from "@/app/actions/admin-cms";
import { Plus, Pencil, Trash2, CheckCircle2, AlertCircle, X } from "lucide-react";

interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  eyebrow: string;
  shortDesc: string;
  detailedDesc: string;
  imageUrl: string | null;
  metricValue: string | null;
  metricLabel: string | null;
  ctaLabel: string;
  ctaHref: string;
  displayOrder: number;
  isPublished: boolean;
  isFeatured: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
  tools: string[];
}

export default function ServicesManager({ services }: { services: ServiceItem[] }) {
  const [editing, setEditing] = useState<ServiceItem | null>(null);
  const [creating, setCreating] = useState(false);
  const [state, action, isPending] = useActionState<ActionResponse | null, FormData>(
    upsertServiceAction,
    null
  );

  const activeItem = creating
    ? {
        id: "",
        title: "",
        slug: "",
        eyebrow: "",
        shortDesc: "",
        detailedDesc: "",
        imageUrl: "/img/Services/webdesiging1.webp",
        metricValue: "",
        metricLabel: "",
        ctaLabel: "Request a Quote",
        ctaHref: "/contact?tab=quote",
        displayOrder: services.length + 1,
        isPublished: true,
        isFeatured: false,
        seoTitle: "",
        seoDescription: "",
        tools: [],
      }
    : editing;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#091e3e]">Services Management</h1>
          <p className="mt-1 text-sm text-slate-500">
            Create, edit, reorder, and publish Atriowings service offerings.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setCreating(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#0487b6] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Add Service
        </button>
      </div>

      {activeItem && (
        <form
          action={action}
          className="rounded-2xl border border-[#06a3da]/30 bg-white p-6 shadow-md space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-[#091e3e]">
              {creating ? "Create New Service" : `Edit: ${activeItem.eyebrow}`}
            </h2>
            <button
              type="button"
              onClick={() => {
                setCreating(false);
                setEditing(null);
              }}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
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

          <input type="hidden" name="id" value={activeItem.id} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Eyebrow / Name</label>
              <input name="eyebrow" defaultValue={activeItem.eyebrow} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Slug</label>
              <input name="slug" defaultValue={activeItem.slug} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Display Order</label>
              <input name="displayOrder" type="number" defaultValue={activeItem.displayOrder} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Headline Title</label>
            <input name="title" defaultValue={activeItem.title} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Short Description</label>
            <textarea name="shortDesc" rows={2} defaultValue={activeItem.shortDesc} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Detailed Description</label>
            <textarea name="detailedDesc" rows={4} defaultValue={activeItem.detailedDesc} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Image URL</label>
              <input name="imageUrl" defaultValue={activeItem.imageUrl || ""} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Highlight Metric</label>
              <input name="metricValue" defaultValue={activeItem.metricValue || ""} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Tools (comma separated)</label>
              <input name="tools" defaultValue={activeItem.tools.join(", ")} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">SEO Title</label>
              <input name="seoTitle" defaultValue={activeItem.seoTitle || ""} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">SEO Description</label>
              <input name="seoDescription" defaultValue={activeItem.seoDescription || ""} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <input type="checkbox" name="isPublished" defaultChecked={activeItem.isPublished} className="h-4 w-4" />
              Published
            </label>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <input type="checkbox" name="isFeatured" defaultChecked={activeItem.isFeatured} className="h-4 w-4" />
              Featured on Homepage
            </label>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={isPending}
              className="rounded-xl bg-[#06a3da] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0487b6] disabled:opacity-60 cursor-pointer"
            >
              {isPending ? "Saving..." : "Save Service"}
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {services.map((s) => (
              <tr key={s.id} className="hover:bg-slate-50/70">
                <td className="px-4 py-3 font-semibold text-slate-500">{s.displayOrder}</td>
                <td className="px-4 py-3">
                  <p className="font-bold text-[#091e3e]">{s.eyebrow}</p>
                  <p className="text-xs text-slate-500 line-clamp-1">{s.shortDesc}</p>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-slate-500">/services/{s.slug}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      s.isPublished
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {s.isPublished ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => {
                      setCreating(false);
                      setEditing(s);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#06a3da] hover:text-[#06a3da] mr-2 cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <form action={deleteServiceAction} className="inline">
                    <input type="hidden" name="id" value={s.id} />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                    >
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
