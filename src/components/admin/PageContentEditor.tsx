"use client";

import { useActionState } from "react";
import { upsertPageContentAction, type ActionResponse } from "@/app/actions/admin-cms";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface SectionItem {
  id: string;
  pageKey: string;
  sectionKey: string;
  title: string;
  subtitle: string | null;
  body: string | null;
  ctaLabel: string | null;
  ctaHref: string | null;
  imageUrl: string | null;
  isPublished: boolean;
}

export default function PageContentEditor({ section }: { section: SectionItem }) {
  const [state, action, isPending] = useActionState<ActionResponse | null, FormData>(
    upsertPageContentAction,
    null
  );

  return (
    <form
      action={action}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4"
    >
      <input type="hidden" name="id" value={section.id} />
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <span className="inline-flex rounded-full bg-[#eef9ff] px-2.5 py-0.5 text-xs font-bold uppercase text-[#06a3da]">
            {section.pageKey} / {section.sectionKey}
          </span>
        </div>
        <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
          <input
            type="checkbox"
            name="isPublished"
            defaultChecked={section.isPublished}
            className="h-4 w-4 rounded border-slate-300 text-[#06a3da]"
          />
          Published
        </label>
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Heading / Title</label>
          <input
            name="title"
            defaultValue={section.title}
            required
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Subtitle / Eyebrow</label>
          <input
            name="subtitle"
            defaultValue={section.subtitle || ""}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-600 mb-1">Body Copy</label>
        <textarea
          name="body"
          rows={3}
          defaultValue={section.body || ""}
          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">CTA Label</label>
          <input
            name="ctaLabel"
            defaultValue={section.ctaLabel || ""}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">CTA Link</label>
          <input
            name="ctaHref"
            defaultValue={section.ctaHref || ""}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Image URL</label>
          <input
            name="imageUrl"
            defaultValue={section.imageUrl || ""}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex items-center gap-2 rounded-xl bg-[#091e3e] px-4 py-2 text-xs font-bold text-white hover:bg-[#06a3da] transition disabled:opacity-60 cursor-pointer"
      >
        {isPending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
        Update Section
      </button>
    </form>
  );
}
