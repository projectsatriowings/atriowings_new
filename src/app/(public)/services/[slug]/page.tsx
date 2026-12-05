import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { RevealSection, StaggerCard, StaggerGrid } from "@/components/motion/MotionPrimitives";
import {
  DIGITAL_MARKETING_ADVANTAGES,
  PRODUCT_DESIGN_SOFTWARE,
  VIDEO_ADS_SHOWCASE,
} from "@/data/serviceShowcaseData";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Film,
  Globe,
  Layers,
  Sparkles,
} from "lucide-react";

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

  const [webProjects, dmProjects] = await Promise.all([
    slug === "web-developing"
      ? prisma.portfolioProject.findMany({
          where: { isPublished: true },
          orderBy: { displayOrder: "asc" },
          include: { category: { select: { name: true, slug: true } } },
        })
      : Promise.resolve([]),
    slug === "digital-marketing"
      ? prisma.portfolioProject.findMany({
          where: {
            isPublished: true,
            category: { slug: "digital-marketing-seo" },
          },
          orderBy: { displayOrder: "asc" },
          include: { category: { select: { name: true, slug: true } } },
        })
      : Promise.resolve([]),
  ]);

  const workflow =
    (service.workflowSteps as Array<{ number: string; title: string; desc: string }>) || [];
  const outcomes =
    (service.outcomes as Array<{ title: string; metric: string; desc: string }>) || [];
  const faqs = (service.faqs as Array<{ q: string; a: string }>) || [];

  return (
    <>
      {/* Hero */}
      <section className="bg-[#091e3e] text-white py-20 relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#06a3da]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#34ad54]/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#38bdf8] hover:underline mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <RevealSection className="lg:col-span-7 space-y-5">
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
            </RevealSection>

            <RevealSection delay={0.12} className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 aspect-[4/3] bg-slate-800 shadow-2xl">
                <img
                  src={service.imageUrl || "/img/Services/webdesiging1.webp"}
                  alt={service.eyebrow}
                  className="h-full w-full object-cover"
                />
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-5">
          <RevealSection>
            <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#06a3da] mb-2">
              Overview
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#091e3e] mb-4">
              {slug === "digital-marketing"
                ? "Data-Driven Marketing & SEO Content to Grow Your Customer Base"
                : "Service Overview"}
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
            <RevealSection className="text-center max-w-2xl mx-auto mb-12 space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
                Features &amp; Benefits
              </span>
              <h2 className="text-3xl font-extrabold text-[#091e3e]">Key Capabilities</h2>
            </RevealSection>
            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.features.map((f) => (
                <StaggerCard
                  key={f.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-2"
                >
                  <div className="flex items-center gap-2 text-[#06a3da] font-bold">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    <h3 className="text-lg font-bold text-[#091e3e]">{f.title}</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{f.description}</p>
                </StaggerCard>
              ))}
            </StaggerGrid>
          </div>
        </section>
      )}

      {/* WEB DEVELOPMENT: Websites from Portfolio */}
      {slug === "web-developing" && webProjects.length > 0 && (
        <section className="py-20 bg-white border-t border-slate-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#eef9ff] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
                  <Globe className="h-3.5 w-3.5" />
                  Live Website Portfolio
                </span>
                <h2 className="text-3xl font-extrabold text-[#091e3e]">
                  Websites We&apos;ve Built for Clients
                </h2>
                <p className="text-sm text-slate-600 max-w-2xl">
                  Explore real websites and portals delivered across corporate, e-commerce,
                  healthcare, education, and media industries.
                </p>
              </div>
              <Link
                href="/contact?tab=quote&service=Web+Development"
                className="inline-flex items-center gap-2 rounded-xl bg-[#091e3e] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#06a3da] transition shrink-0"
              >
                Build Your Website
                <ArrowRight className="h-4 w-4" />
              </Link>
            </RevealSection>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {webProjects.map((project) => {
                const isExternal = project.projectUrl?.startsWith("http");
                return (
                  <StaggerCard
                    key={project.id}
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-xl transition flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <span className="absolute top-3 left-3 rounded-full bg-[#091e3e]/85 backdrop-blur-sm px-3 py-1 text-[11px] font-bold text-white">
                          {project.category.name}
                        </span>
                      </div>
                      <div className="p-6 space-y-2">
                        <h3 className="text-lg font-extrabold text-[#091e3e]">{project.title}</h3>
                        {project.clientName && (
                          <p className="text-xs font-semibold text-[#06a3da]">
                            Client: {project.clientName}
                          </p>
                        )}
                        <p className="text-sm text-slate-600 leading-relaxed">{project.summary}</p>
                      </div>
                    </div>

                    <div className="px-6 pb-5 pt-2 flex items-center justify-between border-t border-slate-100">
                      {isExternal && project.projectUrl ? (
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#06a3da] hover:underline"
                        >
                          Visit Live Website
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <Link
                          href="/contact?tab=quote&service=Web+Development"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#06a3da] hover:underline"
                        >
                          Request Similar Build
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                    </div>
                  </StaggerCard>
                );
              })}
            </StaggerGrid>
          </div>
        </section>
      )}

      {/* PRODUCT DESIGN: Billing & Management Software Products */}
      {slug === "product-design" && (
        <section className="py-20 bg-white border-t border-slate-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealSection className="text-center max-w-3xl mx-auto space-y-3 mb-14">
              <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#6366f1]">
                <Layers className="h-3.5 w-3.5" />
                Products We&apos;ve Designed
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#091e3e]">
                Business &amp; Billing Software Products
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Complete UI/UX architecture and product design systems engineered for high-volume
                billing counters, healthcare, devotional trusts, and enterprise teams.
              </p>
            </RevealSection>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {PRODUCT_DESIGN_SOFTWARE.map((product) => (
                <StaggerCard
                  key={product.id}
                  className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-xl transition flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-tr ${product.accent} opacity-25`}
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-[11px] font-extrabold text-[#091e3e] shadow-sm">
                        {product.category}
                      </span>
                    </div>

                    <div className="p-6 space-y-3">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#06a3da]">
                          {product.shortTag}
                        </p>
                        <h3 className="text-xl font-extrabold text-[#091e3e] mt-0.5">
                          {product.name}
                        </h3>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {product.description}
                      </p>

                      <ul className="space-y-1.5 pt-2">
                        {product.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs font-semibold text-slate-700"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#06a3da] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-slate-100">
                    <Link
                      href={`/contact?tab=quote&service=${encodeURIComponent(product.name)}`}
                      className="inline-flex items-center gap-2 text-xs font-extrabold text-[#06a3da] hover:underline"
                    >
                      Request Product Demo &amp; Quote
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </StaggerCard>
              ))}
            </StaggerGrid>
          </div>
        </section>
      )}

      {/* VIDEO ADS & EDITING: Real Video Showcase */}
      {slug === "video-ads" && (
        <section className="py-20 bg-white border-t border-slate-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealSection className="text-center max-w-3xl mx-auto space-y-3 mb-14">
              <span className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-rose-500">
                <Film className="h-3.5 w-3.5" />
                Video Production Gallery
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#091e3e]">
                Video Ads &amp; Motion Reels Showcase
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Watch our recent commercial video ads, promotional reels, and edited brand
                creatives produced for high social engagement.
              </p>
            </RevealSection>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {VIDEO_ADS_SHOWCASE.map((video) => (
                <StaggerCard
                  key={video.id}
                  className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm hover:shadow-xl transition flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] bg-[#091e3e] overflow-hidden relative">
                      <video
                        src={video.src}
                        controls
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-6 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-rose-50 px-3 py-0.5 text-[11px] font-bold text-rose-600">
                          {video.format}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-400">
                          {video.category}
                        </span>
                      </div>
                      <h3 className="text-lg font-extrabold text-[#091e3e]">{video.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {video.description}
                      </p>
                    </div>
                  </div>
                </StaggerCard>
              ))}
            </StaggerGrid>
          </div>
        </section>
      )}

      {/* DIGITAL MARKETING: Advantages & Case Studies from atriowings.in */}
      {slug === "digital-marketing" && (
        <>
          <section className="py-20 bg-white border-t border-slate-100">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <RevealSection className="text-center max-w-2xl mx-auto space-y-2 mb-12">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef9ff] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Our Advantage
                </span>
                <h2 className="text-3xl font-extrabold text-[#091e3e]">Why Atriowings?</h2>
                <p className="text-sm text-slate-600">
                  What sets our digital marketing, SEO, and content writing apart is our focus on
                  measurable execution metrics, low CPA, and transparent client reporting.
                </p>
              </RevealSection>

              <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {DIGITAL_MARKETING_ADVANTAGES.map((item) => (
                  <StaggerCard
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 space-y-3"
                  >
                    <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-extrabold text-[#34ad54]">
                      {item.metric}
                    </span>
                    <h3 className="text-lg font-extrabold text-[#091e3e]">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </StaggerCard>
                ))}
              </StaggerGrid>
            </div>
          </section>

          {dmProjects.length > 0 && (
            <section className="py-16 bg-slate-50 border-t border-slate-100">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <RevealSection className="text-center max-w-2xl mx-auto space-y-2 mb-12">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
                    Client Growth Proof
                  </span>
                  <h2 className="text-3xl font-extrabold text-[#091e3e]">
                    Digital Marketing &amp; SEO Campaigns
                  </h2>
                </RevealSection>

                <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {dmProjects.map((project) => {
                    const isExternal = project.projectUrl?.startsWith("http");
                    return (
                      <StaggerCard
                        key={project.id}
                        className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col justify-between"
                      >
                        <div>
                          <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                            <img
                              src={project.imageUrl}
                              alt={project.title}
                              className="h-full w-full object-cover"
                              loading="lazy"
                            />
                          </div>
                          <div className="p-5 space-y-1.5">
                            <h3 className="text-base font-extrabold text-[#091e3e]">
                              {project.title}
                            </h3>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {project.summary}
                            </p>
                          </div>
                        </div>
                        {isExternal && project.projectUrl && (
                          <div className="px-5 pb-4">
                            <a
                              href={project.projectUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-bold text-[#06a3da] hover:underline"
                            >
                              Visit Campaign Site
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          </div>
                        )}
                      </StaggerCard>
                    );
                  })}
                </StaggerGrid>
              </div>
            </section>
          )}
        </>
      )}

      {/* Workflow */}
      {workflow.length > 0 && (
        <section className="py-16 bg-white border-t border-slate-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealSection className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
                Our Process Journey
              </span>
              <h2 className="text-3xl font-extrabold text-[#091e3e] mt-1">Our Process</h2>
            </RevealSection>
            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {workflow.map((step) => (
                <StaggerCard
                  key={step.number}
                  className="rounded-2xl border border-slate-200 p-6 space-y-2"
                >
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
              <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {outcomes.map((o) => (
                  <StaggerCard
                    key={o.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2"
                  >
                    <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#34ad54]">
                      {o.metric}
                    </span>
                    <h3 className="text-lg font-bold text-[#091e3e]">{o.title}</h3>
                    <p className="text-sm text-slate-600">{o.desc}</p>
                  </StaggerCard>
                ))}
              </StaggerGrid>
            )}

            {service.tools.length > 0 && (
              <RevealSection className="text-center space-y-4">
                <h3 className="text-lg font-bold text-[#091e3e]">
                  Technologies &amp; Tools We Use
                </h3>
                <div className="flex flex-wrap justify-center gap-2">
                  {service.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </RevealSection>
            )}
          </div>
        </section>
      )}

      {/* FAQs */}
      {faqs.length > 0 && (
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
            <RevealSection>
              <h2 className="text-2xl font-extrabold text-[#091e3e] text-center">
                Frequently Asked Questions
              </h2>
            </RevealSection>
            <StaggerGrid className="space-y-4">
              {faqs.map((faq) => (
                <StaggerCard key={faq.q} className="rounded-2xl border border-slate-200 p-5 space-y-2">
                  <h3 className="font-bold text-[#091e3e]">{faq.q}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                </StaggerCard>
              ))}
            </StaggerGrid>
          </div>
        </section>
      )}
    </>
  );
}
