import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import CareerApplyForm from "@/components/public/CareerApplyForm";
import { ArrowLeft, Briefcase, CheckCircle2, Clock, MapPin } from "lucide-react";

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
    <>
      <section className="bg-[#091e3e] text-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Link
            href="/careers"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#38bdf8] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Openings
          </Link>
          <div>
            <span className="inline-flex rounded-full bg-[#06a3da]/20 border border-[#06a3da]/40 px-3 py-1 text-xs font-bold text-[#38bdf8]">
              {job.department}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold">{job.title}</h1>
          <div className="flex flex-wrap gap-5 text-sm text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#06a3da]" /> {job.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="h-4 w-4 text-[#06a3da]" /> {job.employmentType}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[#06a3da]" /> {job.experience}
            </span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-8">
            <div>
              <h2 className="text-xl font-bold text-[#091e3e] mb-3">About the Role</h2>
              <p className="text-slate-600 leading-relaxed whitespace-pre-line">{job.description}</p>
            </div>

            {job.responsibilities.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-[#091e3e] mb-3">Key Responsibilities</h2>
                <ul className="space-y-2">
                  {job.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 className="h-4 w-4 text-[#06a3da] shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {job.requirements.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-[#091e3e] mb-3">Requirements</h2>
                <ul className="space-y-2">
                  {job.requirements.map((r, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 className="h-4 w-4 text-[#34ad54] shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {job.skills.length > 0 && (
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Core Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((s) => (
                    <span key={s} className="rounded-full bg-[#eef9ff] px-3.5 py-1 text-xs font-bold text-[#06a3da]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <CareerApplyForm jobId={job.id} jobTitle={job.title} />
        </div>
      </section>
    </>
  );
}
