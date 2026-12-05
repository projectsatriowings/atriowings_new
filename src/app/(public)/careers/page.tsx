import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import CareersListingClient from "@/components/public/CareersListingClient";
import { AnimatedHeadline, RevealSection } from "@/components/motion/MotionPrimitives";
import { ArrowRight, Compass, Rocket, Users } from "lucide-react";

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
    select: {
      id: true,
      title: true,
      slug: true,
      department: true,
      location: true,
      employmentType: true,
      experience: true,
      summary: true,
      skills: true,
    },
  });

  return (
    <>
      {/* Clean Light Editorial Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#eef9ff]/85 via-white to-slate-50 border-b border-slate-200/70 pt-14 pb-12">
        <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#06a3da]/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-full border border-[#06a3da]/25 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#06a3da] shadow-xs">
                Careers at Atriowings
              </span>
              <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#34ad54]">
                {jobs.length} Open {jobs.length === 1 ? "Position" : "Positions"}
              </span>
            </div>

            <AnimatedHeadline
              text="Grow With a Team That Ships Real Impact"
              className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#091e3e]"
            />
          </div>

          <p className="max-w-md text-sm sm:text-base text-slate-600 leading-relaxed">
            Join our Chennai-based engineering, design, marketing, and creative teams building scalable web platforms and measurable brand growth.
          </p>
        </div>
      </section>

      {/* Why Join Strip */}
      <section className="bg-white border-b border-slate-100 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Rocket,
              title: "Diverse Client Projects",
              desc: "Work across web engineering, UI/UX, SEO, and multimedia campaigns for real businesses.",
            },
            {
              icon: Users,
              title: "Collaborative Culture",
              desc: "Direct mentorship from senior developers, designers, and marketing leads.",
            },
            {
              icon: Compass,
              title: "Clear Growth Path",
              desc: "Structured hiring, continuous learning support, and performance-driven progression.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef9ff] text-[#06a3da]">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-sm font-extrabold text-[#091e3e]">{item.title}</h2>
                  <p className="text-xs text-slate-600 leading-relaxed mt-0.5">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Job Openings */}
      <section className="py-14 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CareersListingClient jobs={jobs} />
        </div>
      </section>

      {/* General Enquiry CTA */}
      <section className="py-14 bg-white border-t border-slate-100">
        <RevealSection className="mx-auto max-w-4xl px-4 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#091e3e]">
            Don&apos;t see a role that fits right now?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto">
            We are always happy to hear from talented developers, designers, writers, and marketers. Reach out to our team directly.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#06a3da]/20 hover:bg-[#0487b6] transition"
            >
              Let&apos;s Talk
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </RevealSection>
      </section>
    </>
  );
}
