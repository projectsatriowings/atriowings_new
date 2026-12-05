"use client";

import { useState } from "react";
import Link from "next/link";
import { StaggerCard, StaggerGrid } from "@/components/motion/MotionPrimitives";
import { ArrowRight, Briefcase, Clock, MapPin, Search } from "lucide-react";

export interface PublicJobItem {
  id: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  employmentType: string;
  experience: string;
  summary: string;
  skills: string[];
}

export default function CareersListingClient({
  jobs,
}: {
  jobs: PublicJobItem[];
}) {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("ALL");

  const departments = Array.from(new Set(jobs.map((j) => j.department)));

  const filtered = jobs.filter((job) => {
    const matchDept = department === "ALL" || job.department === department;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      job.title.toLowerCase().includes(q) ||
      job.summary.toLowerCase().includes(q) ||
      job.department.toLowerCase().includes(q) ||
      job.skills.some((s) => s.toLowerCase().includes(q));
    return matchDept && matchSearch;
  });

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setDepartment("ALL")}
            className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
              department === "ALL"
                ? "bg-[#06a3da] text-white shadow-xs"
                : "bg-slate-50 border border-slate-200 text-slate-700 hover:border-[#06a3da] hover:text-[#06a3da]"
            }`}
          >
            All Roles ({jobs.length})
          </button>
          {departments.map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setDepartment(dept)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
                department === dept
                  ? "bg-[#06a3da] text-white shadow-xs"
                  : "bg-slate-50 border border-slate-200 text-slate-700 hover:border-[#06a3da] hover:text-[#06a3da]"
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search roles or skills..."
            aria-label="Search roles or skills"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 py-2 text-sm focus:border-[#06a3da] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center space-y-2">
          <p className="text-base font-bold text-[#091e3e]">
            No matching openings found
          </p>
          <p className="text-sm text-slate-500">
            Try clearing your search or selecting another department.
          </p>
        </div>
      ) : (
        <StaggerGrid
          key={`${department}:${search.trim().toLowerCase()}`}
          animateOnMount
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.map((job) => (
            <StaggerCard
              key={job.id}
              className="group rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm hover:border-[#06a3da]/50 hover:shadow-xl transition flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full bg-[#eef9ff] px-3 py-1 text-xs font-bold text-[#06a3da]">
                    {job.department}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-[#34ad54]">
                    <Briefcase className="h-3 w-3" />
                    {job.employmentType}
                  </span>
                </div>

                <div>
                  <h2 className="text-xl font-extrabold text-[#091e3e] group-hover:text-[#06a3da] transition">
                    <Link href={`/careers/${job.slug}`}>{job.title}</Link>
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {job.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 text-xs text-slate-500 pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#06a3da]" />
                    {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#06a3da]" />
                    {job.experience}
                  </span>
                </div>

                {job.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {job.skills.slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-100 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href={`/careers/${job.slug}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#091e3e] px-5 py-2.5 text-xs font-bold text-white group-hover:bg-[#06a3da] transition"
                >
                  View Role &amp; Apply
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </StaggerCard>
          ))}
        </StaggerGrid>
      )}
    </div>
  );
}
