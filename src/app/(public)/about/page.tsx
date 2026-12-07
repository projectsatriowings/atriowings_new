import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { RevealSection, StaggerCard, StaggerGrid, ParallaxMedia } from "@/components/motion/MotionPrimitives";
import { ArrowRight, CheckCircle2, Compass, Eye, Target } from "lucide-react";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "About Us | Web & IT Solutions Chennai",
  description:
    "Learn about Atriowings Technologies, our mission, vision, values, and 6+ years of expertise delivering web development and digital marketing services.",
};

export default async function AboutPage() {
  const [sections, settings, clients] = await Promise.all([
    prisma.pageContent.findMany({ where: { pageKey: "about", isPublished: true } }),
    prisma.siteSettings.findUnique({ where: { id: "default" } }),
    prisma.client.findMany({ where: { isPublished: true }, orderBy: { displayOrder: "asc" } }),
  ]);

  const byKey = Object.fromEntries(sections.map((s) => [s.sectionKey, s]));
  const story = byKey["story"];
  const mission = byKey["mission"];
  const vision = byKey["vision"];
  const approach = byKey["approach"];

  return (
    <>
      <section className="bg-[#091e3e] text-white pt-32 pb-20 relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#06a3da]/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex rounded-full border border-[#06a3da]/30 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
            About Atriowings Technologies
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold">
            {story?.title || "The Best IT Solutions With Six Years of Experience"}
          </h1>
          <p className="mx-auto max-w-2xl text-slate-300 text-base sm:text-lg">
            Dedicated, passionate technology &amp; digital marketing specialists based in Chennai, serving brands worldwide.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <RevealSection className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#06a3da]">
              {story?.subtitle || "Our Story"}
            </span>
            <h2 className="text-3xl font-extrabold text-[#091e3e]">
              Building Mutual Wins Through Digital Transformation
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed whitespace-pre-line">
              {story?.body}
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              {["Professional Staff", "Fair Prices", "On-Time Delivery", "Dedicated Support"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm font-bold text-[#091e3e]">
                  <CheckCircle2 className="h-4 w-4 text-[#06a3da]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            {settings && (
              <div className="pt-4">
                <Link
                  href="/contact?tab=quote"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-6 py-3 text-sm font-bold text-white hover:bg-[#0487b6] transition"
                >
                  Request a Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </RevealSection>

          <div className="lg:col-span-6">
            <ParallaxMedia className="rounded-3xl border border-slate-200 shadow-xl aspect-[4/3]">
              <img
                src={story?.imageUrl || "/img/about1.webp"}
                alt="Atriowings Technologies Studio"
                className="h-full w-full object-cover"
              />
            </ParallaxMedia>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Approach */}
      <section className="py-20 bg-[#eef9ff]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StaggerCard className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm space-y-3">
              <div className="h-12 w-12 rounded-xl bg-[#eef9ff] text-[#06a3da] flex items-center justify-center">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-[#091e3e]">{mission?.title || "Our Mission"}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{mission?.body}</p>
            </StaggerCard>

            <StaggerCard className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm space-y-3">
              <div className="h-12 w-12 rounded-xl bg-emerald-50 text-[#34ad54] flex items-center justify-center">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-[#091e3e]">{vision?.title || "Our Vision"}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{vision?.body}</p>
            </StaggerCard>

            <StaggerCard className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm space-y-3">
              <div className="h-12 w-12 rounded-xl bg-[#eef9ff] text-[#06a3da] flex items-center justify-center">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-[#091e3e]">{approach?.title || "Our Working Approach"}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{approach?.body}</p>
            </StaggerCard>
          </StaggerGrid>
        </div>
      </section>

      {/* Clients */}
      {clients.length > 0 && (
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-extrabold text-[#091e3e] mb-8">
              Brands &amp; Organizations We&apos;ve Worked With
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
              {clients.map((c) => (
                <div key={c.id} className="flex items-center justify-center rounded-xl border border-slate-100 bg-slate-50/70 p-4 h-20">
                  <img src={c.logoUrl} alt={c.name} className="max-h-12 w-auto object-contain" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
