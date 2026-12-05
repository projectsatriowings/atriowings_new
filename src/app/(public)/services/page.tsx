import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { RevealSection, StaggerCard, StaggerGrid } from "@/components/motion/MotionPrimitives";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Services | Web Development, Digital Marketing & Design",
  description:
    "Explore Atriowings Technologies services: Web Development, Digital Marketing, Product Design, Video Ads & Editing, Content Writing, and Consultation.",
};

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    where: { isPublished: true },
    orderBy: { displayOrder: "asc" },
    include: { features: { orderBy: { displayOrder: "asc" }, take: 3 } },
  });

  return (
    <>
      <section className="bg-[#091e3e] text-white py-20 relative overflow-hidden">
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#06a3da]/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex rounded-full border border-[#06a3da]/30 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
            Our Capabilities
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold">
            Services Built for Speed, Clarity &amp; Growth
          </h1>
          <p className="mx-auto max-w-2xl text-slate-300 text-base sm:text-lg">
            Select any service below to explore our detailed methodology, deliverables, and outcomes.
          </p>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Quick Jump Anchor Bar */}
          <RevealSection className="flex flex-wrap justify-center gap-2 mb-12">
            {services.map((s) => (
              <a
                key={s.id}
                href={`#${s.slug}`}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#091e3e] hover:border-[#06a3da] hover:text-[#06a3da] transition"
              >
                {s.eyebrow}
              </a>
            ))}
          </RevealSection>

          <StaggerGrid className="space-y-8">
            {services.map((service) => (
              <StaggerCard
                key={service.id}
                id={service.slug}
                className="scroll-mt-24 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm hover:shadow-xl transition grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-5 overflow-hidden rounded-2xl aspect-[16/10] bg-slate-100">
                  <img
                    src={service.imageUrl || "/img/Services/webdesiging1.webp"}
                    alt={service.eyebrow}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-[#eef9ff] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#06a3da]">
                      {service.eyebrow}
                    </span>
                    {service.metricValue && (
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#34ad54]">
                        {service.metricValue}
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#091e3e]">
                    {service.title}
                  </h2>
                  <p className="text-slate-600 leading-relaxed">{service.shortDesc}</p>

                  {service.features.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                      {service.features.map((f) => (
                        <div key={f.id} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                          <CheckCircle2 className="h-4 w-4 text-[#06a3da] shrink-0 mt-0.5" />
                          <span>{f.title}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-4 pt-3">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#091e3e] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#06a3da] transition"
                    >
                      View Service Details
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={`/contact?tab=quote&service=${encodeURIComponent(service.eyebrow)}`}
                      className="text-sm font-bold text-[#06a3da] hover:underline"
                    >
                      Request a Quote
                    </Link>
                  </div>
                </div>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </>
  );
}
