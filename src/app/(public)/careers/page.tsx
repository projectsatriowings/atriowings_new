import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { StaggerCard, StaggerGrid } from "@/components/motion/MotionPrimitives";
import { ArrowRight, Briefcase, Clock, MapPin } from "lucide-react";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Careers | Join Atriowings Technologies",
  description:
    "Explore open roles in Web Development, Digital Marketing, Video Editing, Content Writing, and Business Development at Atriowings Technologies.",
};

export default async function CareersPage() {
  const now = new Date();
  const jobs = await prisma.jobOpening.findMany({
    where: {
      isPublished: true,
      OR: [{ closingDate: null }, { closingDate: { gte: now } }],
    },
    orderBy: { displayOrder: "asc" },
  });

  return (
    <>
      <section className="bg-[#091e3e] text-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex rounded-full border border-[#06a3da]/30 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
            Careers at Atriowings
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold">
            Build Your Career With Us
          </h1>
          <p className="mx-auto max-w-2xl text-slate-300">
            Join our Chennai-based engineering, design, marketing, and creative teams delivering impactful digital products.
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {jobs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
              No open positions at the moment. Please check back soon or send your enquiry via our Contact page.
            </div>
          ) : (
            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {jobs.map((job) => (
                <StaggerCard
                  key={job.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl transition flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <span className="inline-flex rounded-full bg-[#eef9ff] px-3 py-1 text-xs font-bold text-[#06a3da]">
                      {job.department}
                    </span>
                    <h2 className="text-xl font-bold text-[#091e3e]">{job.title}</h2>
                    <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#06a3da]" /> {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Briefcase className="h-3.5 w-3.5 text-[#06a3da]" /> {job.employmentType}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#06a3da]" /> {job.experience}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{job.summary}</p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href={`/careers/${job.slug}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#091e3e] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#06a3da] transition"
                    >
                      View Role &amp; Apply
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </StaggerCard>
              ))}
            </StaggerGrid>
          )}
        </div>
      </section>
    </>
  );
}
