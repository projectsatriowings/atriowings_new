"use client";

import { useState } from "react";
import { updateEnquiryStatusAction } from "@/app/actions/admin-cms";
import { Search } from "lucide-react";

interface EnquiryItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  companyName: string | null;
  subject: string;
  message: string;
  status: string;
  internalNotes: string | null;
  createdAt: string;
}

const STATUSES = ["NEW", "CONTACTED", "IN_PROGRESS", "CONVERTED", "CLOSED", "ARCHIVED"];

export default function EnquiriesManager({ enquiries }: { enquiries: EnquiryItem[] }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filtered = enquiries.filter((e) => {
    const matchStatus = statusFilter === "ALL" || e.status === statusFilter;
    const matchSearch =
      !search.trim() ||
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.email.toLowerCase().includes(search.toLowerCase()) ||
      e.subject.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#091e3e]">Contact Enquiries</h1>
        <p className="mt-1 text-sm text-slate-500">
          Review incoming contact form submissions and track follow-ups.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, or subject..."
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
          No contact enquiries found.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((enq) => (
            <form
              key={enq.id}
              action={updateEnquiryStatusAction}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
            >
              <input type="hidden" name="id" value={enq.id} />
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-base font-bold text-[#091e3e]">{enq.subject}</h2>
                  <p className="text-xs text-slate-500">
                    From <strong>{enq.name}</strong> ({enq.email} • {enq.phone})
                    {enq.companyName ? ` • ${enq.companyName}` : ""}
                  </p>
                  <p className="text-[11px] text-slate-400" suppressHydrationWarning>
                    {new Date(enq.createdAt).toLocaleString("en-IN", { timeZone: "UTC" })}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    name="status"
                    defaultValue={enq.status}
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
                {enq.message}
              </p>
              <input
                name="internalNotes"
                defaultValue={enq.internalNotes || ""}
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
