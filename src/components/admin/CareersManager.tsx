"use client";

import { useActionState, useState } from "react";
import {
  upsertJobOpeningAction,
  deleteJobOpeningAction,
  type ActionResponse,
} from "@/app/actions/admin-cms";
import { Plus, Pencil, Trash2, X, CheckCircle2, AlertCircle } from "lucide-react";

interface JobItem {
  id: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  employmentType: string;
  experience: string;
  summary: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  skills: string[];
  closingDate: string | null;
  isPublished: boolean;
  displayOrder: number;
  _count: { applications: number };
}

export default function CareersManager({ jobs }: { jobs: JobItem[] }) {
  const [editing, setEditing] = useState<JobItem | null>(null);
  const [creating, setCreating] = useState(false);
  const [state, action, isPending] = useActionState<ActionResponse | null, FormData>(
    upsertJobOpeningAction,
    null
  );

  const active = creating
    ? {
        id: "",
        title: "",
        slug: "",
        department: "Web Development",
        location: "Chennai, India",
        employmentType: "Full Time",
        experience: "1-3 Years",
        summary: "",
        description: "",
        responsibilities: [],
        requirements: [],
        benefits: [],
        skills: [],
        closingDate: null,
        isPublished: true,
        displayOrder: jobs.length + 1,
      }
    : editing;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#091e3e]">Careers & Job Openings</h1>
          <p className="mt-1 text-sm text-slate-500">
            Create, edit, and publish open positions at Atriowings Technologies.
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
          Add Job Opening
        </button>
      </div>

      {active && (
        <form action={action} className="rounded-2xl border border-[#06a3da]/30 bg-white p-6 shadow-md space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-[#091e3e]">
              {creating ? "Create Job Opening" : `Edit: ${active.title}`}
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
            <div className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm ${state.success ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
              {state.success ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
              <span>{state.message}</span>
            </div>
          )}

          <input type="hidden" name="id" value={active.id} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Job Title</label>
              <input name="title" defaultValue={active.title} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Slug</label>
              <input name="slug" defaultValue={active.slug} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Department</label>
              <input name="department" defaultValue={active.department} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Location</label>
              <input name="location" defaultValue={active.location} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Employment Type</label>
              <input name="employmentType" defaultValue={active.employmentType} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Experience</label>
              <input name="experience" defaultValue={active.experience} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Closing Date</label>
              <input name="closingDate" type="date" defaultValue={active.closingDate ? active.closingDate.slice(0, 10) : ""} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Summary</label>
            <textarea name="summary" rows={2} defaultValue={active.summary} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Full Description</label>
            <textarea name="description" rows={3} defaultValue={active.description} required className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Responsibilities (one per line)</label>
              <textarea name="responsibilities" rows={4} defaultValue={active.responsibilities.join("\n")} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Requirements (one per line)</label>
              <textarea name="requirements" rows={4} defaultValue={active.requirements.join("\n")} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Benefits (one per line)</label>
              <textarea name="benefits" rows={3} defaultValue={active.benefits.join("\n")} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Skills (comma separated)</label>
              <input name="skills" defaultValue={active.skills.join(", ")} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm mb-3" />
              <label className="block text-xs font-semibold text-slate-600 mb-1">Display Order</label>
              <input name="displayOrder" type="number" defaultValue={active.displayOrder} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <input type="checkbox" name="isPublished" defaultChecked={active.isPublished} className="h-4 w-4" />
              Published
            </label>
            <button type="submit" disabled={isPending} className="rounded-xl bg-[#06a3da] px-5 py-2.5 text-sm font-bold text-white cursor-pointer">
              {isPending ? "Saving..." : "Save Job Opening"}
            </button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Position</th>
              <th className="px-4 py-3">Department</th>
              <th className="px-4 py-3">Applicants</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {jobs.map((j) => (
              <tr key={j.id} className="hover:bg-slate-50/70">
                <td className="px-4 py-3">
                  <p className="font-bold text-[#091e3e]">{j.title}</p>
                  <p className="text-xs text-slate-500">{j.location} • {j.employmentType} • {j.experience}</p>
                </td>
                <td className="px-4 py-3 text-slate-600">{j.department}</td>
                <td className="px-4 py-3 font-semibold text-[#06a3da]">{j._count.applications}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${j.isPublished ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
                    {j.isPublished ? "Published" : "Closed"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => {
                      setCreating(false);
                      setEditing(j);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-[#06a3da] mr-2 cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </button>
                  <form action={deleteJobOpeningAction} className="inline">
                    <input type="hidden" name="id" value={j.id} />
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
