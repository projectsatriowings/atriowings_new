import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { RevealSection, StaggerCard, StaggerGrid } from "@/components/motion/MotionPrimitives";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await prisma.service.findUnique({ where: { slug } });
  if (!service || !service.isPublished) return {};

  return {
    title: service.seoTitle || service.eyebrow,
    description: service.seoDescription || service.shortDesc,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await prisma.service.findUnique({
    where: { slug },
    include: { features: { orderBy: { displayOrder: "asc" } } },
  });

  if (!service || !service.isPublished) {
    notFound();
  }

  const workflow = (service.workflowSteps as Array<{ number: string; title: string; desc: string }>) || [];
  const outcomes = (service.outcomes as Array<{ title: string; metric: string; desc: string }>) || [];
  const faqs = (service.faqs as Array<{ q: string; a: string }>) || [];

  return (
    <>
      <section className="bg-[#091e3e] text-white py-20 relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#06a3da]/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#38bdf8] hover:underline mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex rounded-full border border-[#06a3da]/30 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
                {service.eyebrow}
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
                {service.title}
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                {service.shortDesc}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={`/contact?tab=quote&service=${encodeURIComponent(service.eyebrow)}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#06a3da]/25 hover:bg-[#0487b6] transition"
                >
                  {service.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {service.metricValue && (
                  <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs">
                    <span className="font-extrabold text-[#38bdf8]">{service.metricValue}</span>
                    {service.metricLabel && (
                      <span className="text-slate-300 ml-2">{service.metricLabel}</span>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 aspect-[4/3] bg-slate-800 shadow-2xl">
                <img
                  src={service.imageUrl || "/img/Services/webdesiging1.webp"}
                  alt={service.eyebrow}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-5">
          <RevealSection>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#091e3e] mb-4">
              Service Overview
            </h2>
            <div className="text-slate-600 leading-relaxed whitespace-pre-line text-base">
              {service.detailedDesc}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Capabilities / Features */}
      {service.features.length > 0 && (
        <section className="py-16 bg-[#eef9ff]/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealSection className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl font-extrabold text-[#091e3e]">
                Key Capabilities
              </h2>
            </RevealSection>
            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.features.map((f) => (
                <StaggerCard key={f.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-2">
                  <div className="flex items-center gap-2 text-[#06a3da] font-bold">
                    <CheckCircle2 className="h-5 w-5" />
                    <h3 className="text-lg font-bold text-[#091e3e]">{f.title}</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{f.description}</p>
                </StaggerCard>
              ))}
            </StaggerGrid>
          </div>
        </section>
      )}

      {/* Workflow */}
      {workflow.length > 0 && (
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealSection className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl font-extrabold text-[#091e3e]">Our Process</h2>
            </RevealSection>
            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {workflow.map((step) => (
                <StaggerCard key={step.number} className="rounded-2xl border border-slate-200 p-6 space-y-2">
                  <span className="text-xs font-extrabold text-[#06a3da]">{step.number}</span>
                  <h3 className="text-lg font-bold text-[#091e3e]">{step.title}</h3>
                  <p className="text-sm text-slate-600">{step.desc}</p>
                </StaggerCard>
              ))}
            </StaggerGrid>
          </div>
        </section>
      )}

      {/* Tools & Outcomes */}
      {(service.tools.length > 0 || outcomes.length > 0) && (
        <section className="py-16 bg-slate-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            {outcomes.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {outcomes.map((o) => (
                  <div key={o.title} className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2">
                    <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#34ad54]">
                      {o.metric}
                    </span>
                    <h3 className="text-lg font-bold text-[#091e3e]">{o.title}</h3>
                    <p className="text-sm text-slate-600">{o.desc}</p>
                  </div>
                ))}
              </div>
            )}

            {service.tools.length > 0 && (
              <div className="text-center space-y-4">
                <h3 className="text-lg font-bold text-[#091e3e]">Technologies &amp; Tools We Use</h3>
                <div className="flex flex-wrap justify-center gap-2">
                  {service.tools.map((t) => (
                    <span key={t} className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* FAQs */}
      {faqs.length > 0 && (
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="text-2xl font-extrabold text-[#091e3e] text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.q} className="rounded-2xl border border-slate-200 p-5 space-y-2">
                  <h3 className="font-bold text-[#091e3e]">{faq.q}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
