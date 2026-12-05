"use client";

import { useState } from "react";
import {
  updateApplicationStatusAction,
  addApplicationNoteAction,
} from "@/app/actions/admin-cms";
import { Download, Search, ExternalLink } from "lucide-react";

interface AppItem {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  experience: string;
  linkedinUrl: string | null;
  portfolioUrl: string | null;
  coverLetter: string;
  resumeFilename: string;
  status: string;
  createdAt: string;
  job: { id: string; title: string };
  notes: Array<{ id: string; note: string; createdAt: string }>;
}

const STATUSES = [
  "NEW",
  "UNDER_REVIEW",
  "SHORTLISTED",
  "INTERVIEW",
  "SELECTED",
  "REJECTED",
  "ARCHIVED",
];

export default function ApplicationsManager({
  applications,
  jobs,
}: {
  applications: AppItem[];
  jobs: Array<{ id: string; title: string }>;
}) {
  const [search, setSearch] = useState("");
  const [jobFilter, setJobFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filtered = applications.filter((a) => {
    const matchJob = jobFilter === "ALL" || a.job.id === jobFilter;
    const matchStatus = statusFilter === "ALL" || a.status === statusFilter;
    const matchSearch =
      !search.trim() ||
      a.fullName.toLowerCase().includes(search.toLowerCase()) ||
      a.email.toLowerCase().includes(search.toLowerCase());
    return matchJob && matchStatus && matchSearch;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#091e3e]">Job Applications</h1>
        <p className="mt-1 text-sm text-slate-500">
          Review candidates, download resumes securely, update statuses, and record internal notes.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by applicant name or email..."
            className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-4 py-2 text-sm"
          />
        </div>
        <select
          value={jobFilter}
          onChange={(e) => setJobFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
        >
          <option value="ALL">All Jobs</option>
          {jobs.map((j) => (
            <option key={j.id} value={j.id}>{j.title}</option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
        >
          <option value="ALL">All Statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s.replace("_", " ")}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          No matching career applications found.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((app) => (
            <div key={app.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-[#091e3e]">{app.fullName}</h2>
                  <p className="text-xs text-slate-500">
                    Applied for <strong className="text-[#06a3da]">{app.job.title}</strong> • {app.email} • {app.phone} • Exp: {app.experience}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5" suppressHydrationWarning>
                    Submitted {new Date(app.createdAt).toLocaleString("en-IN", { timeZone: "UTC" })}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`/api/admin/resumes/${app.id}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#091e3e] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#06a3da] transition"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Resume ({app.resumeFilename})
                  </a>

                  <form action={updateApplicationStatusAction} className="flex items-center gap-1.5">
                    <input type="hidden" name="id" value={app.id} />
                    <select
                      name="status"
                      defaultValue={app.status}
                      className="rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-semibold"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{s.replace("_", " ")}</option>
                      ))}
                    </select>
                    <button type="submit" className="rounded-xl bg-[#eef9ff] px-3 py-1.5 text-xs font-bold text-[#06a3da] hover:bg-[#06a3da] hover:text-white transition cursor-pointer">
                      Update
                    </button>
                  </form>
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-3.5 text-sm text-slate-700 whitespace-pre-line">
                {app.coverLetter}
              </div>

              <div className="flex flex-wrap gap-4 text-xs">
                {app.linkedinUrl && (
                  <a href={app.linkedinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#06a3da] hover:underline">
                    LinkedIn <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                {app.portfolioUrl && (
                  <a href={app.portfolioUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#06a3da] hover:underline">
                    Portfolio <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>

              <div className="border-t border-slate-100 pt-3 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Internal Notes ({app.notes.length})
                </p>
                {app.notes.map((n) => (
                  <div key={n.id} className="rounded-lg bg-amber-50/70 px-3 py-2 text-xs text-slate-700 flex justify-between gap-2">
                    <span>{n.note}</span>
                    <span className="text-slate-400 shrink-0">{new Date(n.createdAt).toLocaleDateString()}</span>
                  </div>
                ))}
                <form action={addApplicationNoteAction} className="flex gap-2">
                  <input type="hidden" name="applicationId" value={app.id} />
                  <input name="note" placeholder="Add internal review note..." required className="flex-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs" />
                  <button type="submit" className="rounded-xl bg-slate-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#06a3da] cursor-pointer">
                    Add Note
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
