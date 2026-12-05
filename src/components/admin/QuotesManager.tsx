"use client";

import { useState } from "react";
import { updateQuoteStatusAction } from "@/app/actions/admin-cms";
import { Search } from "lucide-react";

interface QuoteItem {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  companyName: string | null;
  service: string;
  budget: string | null;
  timeline: string | null;
  message: string;
  status: string;
  internalNotes: string | null;
  createdAt: string;
}

const STATUSES = ["NEW", "CONTACTED", "IN_PROGRESS", "CONVERTED", "CLOSED", "ARCHIVED"];

export default function QuotesManager({ quotes }: { quotes: QuoteItem[] }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filtered = quotes.filter((q) => {
    const matchStatus = statusFilter === "ALL" || q.status === statusFilter;
    const matchSearch =
      !search.trim() ||
      q.name.toLowerCase().includes(search.toLowerCase()) ||
      q.email.toLowerCase().includes(search.toLowerCase()) ||
      q.service.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#091e3e]">Quote Requests</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage project quotation and consultation requests.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, or service..."
            className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-4 py-2 text-sm"
          />
        </div>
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
          No quote requests found.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((q) => (
            <form
              key={q.id}
              action={updateQuoteStatusAction}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
            >
              <input type="hidden" name="id" value={q.id} />
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <span className="inline-flex rounded-full bg-[#eef9ff] px-2.5 py-0.5 text-xs font-bold text-[#06a3da] mb-1">
                    {q.service}
                  </span>
                  <h2 className="text-base font-bold text-[#091e3e]">
                    {q.name} {q.companyName ? `— ${q.companyName}` : ""}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {q.email} {q.phone ? `• ${q.phone}` : ""}
                    {q.budget ? ` • Budget: ${q.budget}` : ""}
                    {q.timeline ? ` • Timeline: ${q.timeline}` : ""}
                  </p>
                  <p className="text-[11px] text-slate-400" suppressHydrationWarning>
                    {new Date(q.createdAt).toLocaleString("en-IN", { timeZone: "UTC" })}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    name="status"
                    defaultValue={q.status}
                    className="rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-semibold"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s.replace("_", " ")}</option>
                    ))}
                  </select>
                  <button type="submit" className="rounded-xl bg-[#06a3da] px-3 py-1.5 text-xs font-bold text-white cursor-pointer">
                    Save
                  </button>
                </div>
              </div>
              <p className="rounded-xl bg-slate-50 p-3 text-sm text-slate-700 whitespace-pre-line">
                {q.message}
              </p>
              <input
                name="internalNotes"
                defaultValue={q.internalNotes || ""}
                placeholder="Internal follow-up notes..."
                className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
              />
            </form>
          ))}
        </div>
      )}
    </div>
  );
}
