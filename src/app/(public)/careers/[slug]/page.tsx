import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import CareerApplyForm from "@/components/public/CareerApplyForm";
import {
  ArrowDown,
  ArrowLeft,
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
} from "lucide-react";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const job = await prisma.jobOpening.findUnique({ where: { slug } });
  if (!job || !job.isPublished) return {};

  return {
    title: `${job.title} — Careers`,
    description: job.summary,
  };
}

export default async function CareerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = await prisma.jobOpening.findUnique({ where: { slug } });

  if (!job || !job.isPublished || (job.closingDate && job.closingDate < new Date())) {
    notFound();
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Clean Light Editorial Header */}
      <header className="relative overflow-hidden bg-gradient-to-b from-[#eef9ff]/85 via-white to-slate-50 border-b border-slate-200/70 pt-10 pb-10">
        <div className="pointer-events-none absolute -top-24 right-1/4 h-64 w-64 rounded-full bg-[#06a3da]/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/careers"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-[#091e3e] hover:border-[#06a3da] hover:text-[#06a3da] transition"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                All Openings
              </Link>
              <span className="inline-flex rounded-full bg-[#eef9ff] border border-[#06a3da]/25 px-3.5 py-1.5 text-xs font-bold text-[#06a3da]">
                {job.department}
              </span>
              <span className="inline-flex rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-[#34ad54]">
                {job.employmentType}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#091e3e]">
              {job.title}
            </h1>

            <div className="flex flex-wrap gap-5 text-xs sm:text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <MapPin className="h-4 w-4 text-[#06a3da]" /> {job.location}
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Briefcase className="h-4 w-4 text-[#06a3da]" /> {job.employmentType}
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Clock className="h-4 w-4 text-[#06a3da]" /> {job.experience}
              </span>
              {job.closingDate && (
                <span className="inline-flex items-center gap-1.5 font-medium" suppressHydrationWarning>
                  <Calendar className="h-4 w-4 text-[#06a3da]" />
                  Apply by{" "}
                  {new Date(job.closingDate).toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                    timeZone: "UTC",
                  })}
                </span>
              )}
            </div>
          </div>

          <a
            href="#apply-form"
            className="lg:hidden inline-flex items-center justify-center gap-2 rounded-xl bg-[#06a3da] px-5 py-3 text-sm font-bold text-white shadow-sm"
          >
            Apply Now
            <ArrowDown className="h-4 w-4" />
          </a>
        </div>
      </header>

      {/* Main 2-Column Container */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Job Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm space-y-8">
              <div>
                <h2 className="text-xl font-extrabold text-[#091e3e] mb-3">
                  About the Role
                </h2>
                <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                  {job.description}
                </p>
              </div>

              {job.responsibilities.length > 0 && (
                <div className="border-t border-slate-100 pt-6">
                  <h2 className="text-xl font-extrabold text-[#091e3e] mb-4">
                    Key Responsibilities
                  </h2>
                  <ul className="space-y-3">
                    {job.responsibilities.map((r, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-slate-600">
                        <CheckCircle2 className="h-5 w-5 text-[#06a3da] shrink-0 mt-0.5" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {job.requirements.length > 0 && (
                <div className="border-t border-slate-100 pt-6">
                  <h2 className="text-xl font-extrabold text-[#091e3e] mb-4">
                    Requirements
                  </h2>
                  <ul className="space-y-3">
                    {job.requirements.map((r, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-slate-600">
                        <CheckCircle2 className="h-5 w-5 text-[#34ad54] shrink-0 mt-0.5" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {job.benefits.length > 0 && (
                <div className="border-t border-slate-100 pt-6">
                  <h2 className="text-xl font-extrabold text-[#091e3e] mb-4">
                    Benefits &amp; Growth
                  </h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {job.benefits.map((b, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-xs sm:text-sm text-slate-700"
                      >
                        <Award className="h-4 w-4 text-[#06a3da] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {job.skills.length > 0 && (
                <div className="border-t border-slate-100 pt-6">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3">
                    Core Skills
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((s) => (
                      <span
                        key={s}
                        className="rounded-xl border border-[#06a3da]/20 bg-[#eef9ff] px-3.5 py-1.5 text-xs font-bold text-[#06a3da]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Sticky Application Form */}
          <div id="apply-form" className="lg:col-span-5 lg:sticky lg:top-24 scroll-mt-24">
            <CareerApplyForm jobId={job.id} jobTitle={job.title} />
          </div>
        </div>
      </section>
    </div>
  );
}
