"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Code2,
  Layers,
  Megaphone,
  PenTool,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Video,
} from "lucide-react";
import {
  AnimatedHeadline,
  ParallaxMedia,
  RevealSection,
  StaggerCard,
  StaggerGrid,
} from "@/components/motion/MotionPrimitives";

interface HeroData {
  title: string;
  subtitle: string | null;
  body: string | null;
  ctaLabel: string | null;
  ctaHref: string | null;
  imageUrl: string | null;
}

interface ServiceSummary {
  id: string;
  slug: string;
  eyebrow: string;
  title: string;
  shortDesc: string;
  metricValue: string | null;
  imageUrl: string | null;
}

interface ProjectSummary {
  id: string;
  title: string;
  slug: string;
  summary: string;
  imageUrl: string;
  projectUrl: string | null;
  category: { name: string };
}

interface ClientSummary {
  id: string;
  name: string;
  logoUrl: string;
}

interface BlogSummary {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string | null;
  publishedAt: string | null;
  category: { name: string } | null;
}

const SERVICE_ICONS: Record<string, typeof Code2> = {
  "web-developing": Code2,
  "digital-marketing": TrendingUp,
  "product-design": PenTool,
  "video-ads": Video,
  "content-writing": Megaphone,
  consultation: ShieldCheck,
};

function formatShortDate(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function HomeSections({
  hero,
  intro,
  services,
  projects,
  clients,
  blogs,
  phone,
}: {
  hero: HeroData;
  intro: HeroData;
  services: ServiceSummary[];
  projects: ProjectSummary[];
  clients: ClientSummary[];
  blogs: BlogSummary[];
  phone: string;
}) {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [isServicesPaused, setIsServicesPaused] = useState(false);
  const activeService = services[activeServiceIdx] ?? services[0];

  useEffect(() => {
    if (services.length <= 1 || isServicesPaused) return;
    const timer = window.setInterval(() => {
      setActiveServiceIdx((prev) => (prev + 1) % services.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [services.length, isServicesPaused]);

  const featuredProject = projects[0] ?? null;
  const galleryProjects = projects.slice(1);
  const leadBlog = blogs[0] ?? null;
  const secondaryBlogs = blogs.slice(1);

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#091e3e] text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-[#06a3da]/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-[24rem] w-[24rem] rounded-full bg-[#34ad54]/15 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#06a3da]/35 bg-white/10 backdrop-blur-md px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#38bdf8]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Global IT &amp; Digital Growth Partner
              </motion.div>

              <AnimatedHeadline
                text={hero.title}
                className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.12] tracking-tight text-white"
              />

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl"
              >
                {hero.subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.48 }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <Link
                  href={hero.ctaHref || "/contact"}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#06a3da]/30 transition hover:bg-[#0487b6] hover:-translate-y-0.5"
                >
                  {hero.ctaLabel || "Let's Talk"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 backdrop-blur-md px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  Explore Services
                </Link>
              </motion.div>
            </div>

            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="relative"
              >
                <div className="overflow-hidden rounded-3xl border border-white/15 aspect-[4/3] bg-[#0d274d] shadow-2xl">
                  <img
                    src={hero.imageUrl || "/img/hero-slide-1.webp"}
                    alt="Atriowings Technologies Digital Solutions"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-t from-[#091e3e]/80 via-transparent to-transparent" />
                </div>

                {/* Integrated bottom strip instead of separate mini cards */}
                <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-4 text-sm">
                  <div>
                    <span className="text-slate-400">Experience</span>
                    <p className="font-extrabold text-white">6+ Years</p>
                  </div>
                  <div className="h-8 w-px bg-white/15" />
                  <div>
                    <span className="text-slate-400">Headquarters</span>
                    <p className="font-extrabold text-[#38bdf8]">Chennai, India</p>
                  </div>
                  <div className="h-8 w-px bg-white/15 hidden sm:block" />
                  <div className="hidden sm:block text-right">
                    <span className="text-slate-400">Delivery</span>
                    <p className="font-extrabold text-[#34ad54]">Global</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CLIENT LOGO MARQUEE (clean borderless strip, full color) */}
      {clients.length > 0 && (
        <section className="border-y border-slate-200/70 bg-slate-50/80 py-10 overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-6 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#06a3da]">
              Trusted by Growing Businesses &amp; Institutions
            </p>
          </div>
          <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-slate-50 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-slate-50 to-transparent" />
            <div className="animate-marquee flex items-center gap-12">
              {[...clients, ...clients].map((c, idx) => (
                <div
                  key={`${c.id}-${idx}`}
                  className="flex h-20 w-44 shrink-0 items-center justify-center px-2 transition-transform duration-300 hover:scale-105"
                >
                  <img
                    src={c.logoUrl}
                    alt={`${c.name} logo`}
                    className="max-h-16 w-auto object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. COMPANY INTRODUCTION */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <RevealSection className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center rounded-full bg-[#eef9ff] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#06a3da]">
                {intro.subtitle || "About Us"}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#091e3e] leading-tight">
                {intro.title}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {intro.body}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-2 border-t border-slate-100">
                {[
                  "Professional Staff",
                  "Fair & Transparent Pricing",
                  "On-Time Delivery",
                  "Dedicated Support",
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2.5 py-1.5 text-sm font-bold text-[#091e3e]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#06a3da] shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <Link
                  href={intro.ctaHref || "/about"}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#091e3e] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#06a3da]"
                >
                  {intro.ctaLabel || "About Atriowings"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="text-sm font-bold text-[#06a3da] hover:underline"
                >
                  Call {phone}
                </a>
              </div>
            </RevealSection>

            <div className="lg:col-span-6 relative">
              <ParallaxMedia className="rounded-3xl shadow-xl aspect-[4/3]">
                <img
                  src={intro.imageUrl || "/img/about2.webp"}
                  alt="Atriowings Technologies Team"
                  className="h-full w-full object-cover"
                />
              </ParallaxMedia>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 rounded-2xl bg-[#091e3e] text-white px-6 py-4 shadow-xl">
                <p className="text-2xl font-extrabold text-[#38bdf8]">6+ Years</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  IT &amp; Digital Excellence
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES OVERVIEW — Sticky Interactive Spotlight + Numbered Architectural List */}
      {services.length > 0 && (
        <section className="py-20 lg:py-28 bg-[#eef9ff]/55 border-y border-[#06a3da]/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
              {/* Left Sticky Editorial & Visual Spotlight */}
              <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
                <RevealSection className="space-y-4">
                  <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#06a3da] border border-[#06a3da]/20">
                    Our Services
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-[#091e3e] leading-tight">
                    Custom IT &amp; Digital Solutions for Your Business
                  </h2>
                  <p className="text-slate-600 leading-relaxed">
                    End-to-end engineering, design, marketing, and consulting tailored to scale your brand.
                  </p>
                </RevealSection>

                {activeService && (
                  <div className="hidden lg:block overflow-hidden rounded-3xl bg-[#091e3e] text-white shadow-xl">
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#0d274d]">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={activeService.id}
                          src={activeService.imageUrl || "/img/Services/webdesiging1.webp"}
                          alt={activeService.eyebrow}
                          initial={{ opacity: 0, scale: 1.04 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.35 }}
                          className="h-full w-full object-cover"
                        />
                      </AnimatePresence>
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091e3e] via-[#091e3e]/25 to-transparent" />
                      {activeService.metricValue && (
                        <span className="absolute top-4 right-4 rounded-full bg-emerald-500/90 backdrop-blur-sm px-3 py-1 text-xs font-bold text-white shadow">
                          {activeService.metricValue}
                        </span>
                      )}
                    </div>
                    <div className="p-6 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
                          Selected Capability
                        </p>
                        <p className="text-lg font-extrabold text-white mt-0.5">
                          {activeService.eyebrow}
                        </p>
                      </div>
                      <Link
                        href={`/services/${activeService.slug}`}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#06a3da] text-white transition hover:bg-[#38bdf8] hover:text-[#091e3e]"
                        aria-label={`Explore ${activeService.eyebrow}`}
                      >
                        <ArrowUpRight className="h-5 w-5" />
                      </Link>
                    </div>
                  </div>
                )}

                <div className="pt-1">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#091e3e] hover:text-[#06a3da] transition"
                  >
                    View All Service Capabilities
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Right Numbered Architectural List (works cleanly for any count) */}
              <div
                onMouseEnter={() => setIsServicesPaused(true)}
                onMouseLeave={() => setIsServicesPaused(false)}
                className="lg:col-span-7 divide-y divide-slate-200/90 border-y border-slate-200/90"
              >
                {services.map((service, index) => {
                  const Icon = SERVICE_ICONS[service.slug] || Layers;
                  const isActive = index === activeServiceIdx;
                  const num = String(index + 1).padStart(2, "0");

                  return (
                    <div
                      key={service.id}
                      onMouseEnter={() => setActiveServiceIdx(index)}
                      onFocus={() => setActiveServiceIdx(index)}
                      className={`group relative py-7 px-4 sm:px-6 transition-colors duration-200 ${
                        isActive ? "bg-white/90" : "hover:bg-white/60"
                      }`}
                    >
                      {/* Left accent bar with auto-advance progress */}
                      <span
                        className={`absolute left-0 top-0 bottom-0 w-1 transition-opacity duration-200 ${
                          isActive ? "bg-[#06a3da]/20 opacity-100" : "bg-transparent opacity-0"
                        }`}
                      />
                      {isActive && (
                        <motion.span
                          key={`progress-${service.id}-${isServicesPaused ? "paused" : "auto"}`}
                          initial={{ scaleY: isServicesPaused ? 1 : 0 }}
                          animate={{ scaleY: 1 }}
                          transition={{
                            duration: isServicesPaused ? 0.15 : 3.5,
                            ease: "linear",
                          }}
                          className="absolute left-0 top-0 bottom-0 w-1 origin-top bg-[#06a3da]"
                        />
                      )}

                      <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                        <div className="flex items-center gap-4 shrink-0">
                          <span
                            className={`font-display text-sm font-extrabold tracking-widest transition-colors ${
                              isActive ? "text-[#06a3da]" : "text-slate-400"
                            }`}
                          >
                            {num}
                          </span>
                          <div
                            className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors ${
                              isActive
                                ? "bg-[#06a3da] text-white shadow-md shadow-[#06a3da]/25"
                                : "bg-white text-[#06a3da] border border-slate-200/80"
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                        </div>

                        <div className="flex-1 space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="text-xl font-extrabold text-[#091e3e] group-hover:text-[#06a3da] transition-colors">
                              <Link href={`/services/${service.slug}`} className="focus:outline-none">
                                {service.eyebrow}
                              </Link>
                            </h3>
                            {service.metricValue && (
                              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#34ad54]">
                                {service.metricValue}
                              </span>
                            )}
                          </div>

                          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                            {service.shortDesc}
                          </p>

                          <div className="pt-1">
                            <Link
                              href={`/services/${service.slug}`}
                              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#06a3da] group-hover:gap-2.5 transition-all"
                            >
                              Explore {service.eyebrow}
                              <ArrowRight className="h-4 w-4" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. FEATURED PORTFOLIO — Asymmetric Editorial Showcase */}
      {projects.length > 0 && (
        <section className="py-20 lg:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealSection className="flex flex-wrap items-end justify-between gap-4 mb-12">
              <div>
                <span className="inline-flex items-center rounded-full bg-[#eef9ff] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#06a3da]">
                  Featured Work
                </span>
                <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#091e3e]">
                  Selected Client Projects
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-bold text-[#091e3e] hover:border-[#06a3da] hover:text-[#06a3da] transition"
              >
                View Full Portfolio
                <ArrowRight className="h-4 w-4" />
              </Link>
            </RevealSection>

            {/* Lead Featured Project Banner */}
            {featuredProject && (
              <RevealSection className="mb-12 overflow-hidden rounded-3xl bg-[#091e3e] text-white grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xl">
                <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto overflow-hidden bg-slate-900">
                  <img
                    src={featuredProject.imageUrl}
                    alt={featuredProject.title}
                    className="h-full w-full object-cover transition duration-700 hover:scale-105"
                  />
                </div>
                <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
                      Featured • {featuredProject.category.name}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold leading-snug">
                      {featuredProject.title}
                    </h3>
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                      {featuredProject.summary}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    {featuredProject.projectUrl ? (
                      <a
                        href={featuredProject.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#38bdf8] hover:text-white transition"
                      >
                        Visit Live Project
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <Link
                        href="/portfolio"
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#38bdf8] hover:text-white transition"
                      >
                        Explore Case Study
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                  </div>
                </div>
              </RevealSection>
            )}

            {/* Borderless Image-First Gallery for Remaining Projects */}
            {galleryProjects.length > 0 && (
              <StaggerGrid
                className={`grid grid-cols-1 gap-x-8 gap-y-10 ${
                  galleryProjects.length === 2
                    ? "md:grid-cols-2"
                    : "md:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {galleryProjects.map((project) => (
                  <StaggerCard key={project.id} className="group space-y-3.5">
                    <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100">
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="space-y-1.5 px-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#06a3da]">
                          {project.category.name}
                        </span>
                        {project.projectUrl && (
                          <a
                            href={project.projectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-[#06a3da] transition"
                            aria-label={`Open ${project.title}`}
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-[#091e3e] group-hover:text-[#06a3da] transition">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>
                  </StaggerCard>
                ))}
              </StaggerGrid>
            )}
          </div>
        </section>
      )}

      {/* 6. LATEST BLOGS — Split Magazine Editorial Layout */}
      {blogs.length > 0 && (
        <section className="py-20 lg:py-24 bg-slate-50 border-t border-slate-200/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealSection className="flex flex-wrap items-end justify-between gap-4 mb-12">
              <div>
                <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#06a3da] border border-slate-200">
                  Latest Insights
                </span>
                <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#091e3e]">
                  From the Atriowings Blog
                </h2>
              </div>
              <Link
                href="/blogs"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#06a3da] hover:underline"
              >
                Read All Articles
                <ArrowRight className="h-4 w-4" />
              </Link>
            </RevealSection>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Lead Article */}
              {leadBlog && (
                <RevealSection
                  className={`${
                    secondaryBlogs.length > 0 ? "lg:col-span-6" : "lg:col-span-12"
                  } group space-y-4`}
                >
                  <Link
                    href={`/blogs/${leadBlog.slug}`}
                    className="block aspect-[16/10] overflow-hidden rounded-2xl bg-slate-200"
                  >
                    <img
                      src={leadBlog.coverImage || "/img/Services/webdesiging1.webp"}
                      alt={leadBlog.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </Link>
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                      {leadBlog.category && (
                        <span className="rounded-full bg-[#eef9ff] px-3 py-1 text-[#06a3da]">
                          {leadBlog.category.name}
                        </span>
                      )}
                      {formatShortDate(leadBlog.publishedAt) && (
                        <span className="inline-flex items-center gap-1 text-slate-500 font-semibold">
                          <Calendar className="h-3.5 w-3.5" />
                          {formatShortDate(leadBlog.publishedAt)}
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl font-extrabold text-[#091e3e] group-hover:text-[#06a3da] transition leading-snug">
                      <Link href={`/blogs/${leadBlog.slug}`}>{leadBlog.title}</Link>
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 line-clamp-2 leading-relaxed">
                      {leadBlog.excerpt}
                    </p>
                    <Link
                      href={`/blogs/${leadBlog.slug}`}
                      className="inline-flex items-center gap-1.5 pt-1 text-xs font-bold uppercase tracking-wider text-[#06a3da]"
                    >
                      Read Article <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </RevealSection>
              )}

              {/* Secondary Editorial Rows */}
              {secondaryBlogs.length > 0 && (
                <div className="lg:col-span-6 divide-y divide-slate-200 border-y border-slate-200">
                  {secondaryBlogs.map((blog) => (
                    <article
                      key={blog.id}
                      className="group py-6 first:pt-2 last:pb-2 flex flex-col sm:flex-row gap-5 items-start"
                    >
                      <Link
                        href={`/blogs/${blog.slug}`}
                        className="w-full sm:w-44 shrink-0 aspect-[16/10] overflow-hidden rounded-xl bg-slate-200"
                      >
                        <img
                          src={blog.coverImage || "/img/Services/webdesiging1.webp"}
                          alt={blog.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      </Link>
                      <div className="flex-1 space-y-2">
                        <div className="flex flex-wrap items-center gap-2.5 text-xs">
                          {blog.category && (
                            <span className="font-bold text-[#06a3da]">
                              {blog.category.name}
                            </span>
                          )}
                          {formatShortDate(blog.publishedAt) && (
                            <span className="text-slate-400">
                              • {formatShortDate(blog.publishedAt)}
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-bold text-[#091e3e] group-hover:text-[#06a3da] transition leading-snug">
                          <Link href={`/blogs/${blog.slug}`}>{blog.title}</Link>
                        </h3>
                        <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                          {blog.excerpt}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 7. CTA BANNER */}
      <section className="py-20 bg-[#091e3e] text-white relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#06a3da]/20 blur-3xl" />
        <RevealSection className="relative mx-auto max-w-4xl px-4 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold">
            Ready to Scale Your Digital Presence?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            Partner with Atriowings Technologies for high-speed web engineering, conversion-focused digital marketing, and creative product design.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/contact?tab=quote"
              className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#06a3da]/30 hover:bg-[#0487b6] transition"
            >
              Request a Free Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </RevealSection>
      </section>
    </>
  );
}
