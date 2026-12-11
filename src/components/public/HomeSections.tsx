"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Cpu,
  Handshake,
  HeadphonesIcon,
  Scaling,
  ShieldCheck,
  Smile,
  Sparkles,
  Target,
} from "lucide-react";
import {
  AnimatedHeadline,
  RevealSection,
  StaggerCard,
  StaggerGrid,
} from "@/components/motion/MotionPrimitives";
import SoftwareSolutionsSection from "@/components/public/SoftwareSolutionsSection";
import ServicesBentoSection from "@/components/public/ServicesBentoSection";
import {
  HOW_WE_BUILD_STEPS,
  WHY_CHOOSE_ATRIOWINGS,
} from "@/data/homeShowcaseData";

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

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const WHY_ICONS: Record<string, typeof Target> = {
  "business-focused": Target,
  "modern-technology": Cpu,
  "scalable-applications": Scaling,
  "user-friendly": Smile,
  "dedicated-support": HeadphonesIcon,
  "reliable-partnership": Handshake,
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
  services,
  projects,
  clients,
  blogs,
}: {
  hero?: HeroData;
  intro?: HeroData;
  services: ServiceSummary[];
  projects: ProjectSummary[];
  clients: ClientSummary[];
  blogs: BlogSummary[];
  phone?: string;
}) {
  const shouldReduce = useReducedMotion();
  const [activeBuildStep, setActiveBuildStep] = useState(0);
  const [isBuildPaused, setIsBuildPaused] = useState(false);

  useEffect(() => {
    if (shouldReduce || isBuildPaused) return;
    const timer = window.setInterval(() => {
      setActiveBuildStep((prev) => (prev + 1) % HOW_WE_BUILD_STEPS.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [shouldReduce, isBuildPaused]);

  const leadBlog = blogs[0] ?? null;
  const secondaryBlogs = blogs.slice(1);

  return (
    <>
      {/* 2. SOFTWARE SOLUTIONS HERO SECTION */}
      <section className="relative overflow-hidden bg-[#091e3e] text-white">
        {/* Subtle Animated Network Grid + Cyan Glows */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <motion.div
            animate={shouldReduce ? undefined : { scale: [1, 1.12, 1], opacity: [0.22, 0.34, 0.22] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-32 -left-32 h-[30rem] w-[30rem] rounded-full bg-[#06a3da]/25 blur-3xl"
          />
          <motion.div
            animate={shouldReduce ? undefined : { scale: [1, 1.1, 1], opacity: [0.18, 0.3, 0.18] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            className="absolute -bottom-28 right-0 h-[26rem] w-[26rem] rounded-full bg-[#38bdf8]/20 blur-3xl"
          />
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(56,189,248,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.28) 1px, transparent 1px)",
              backgroundSize: "52px 52px",
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.1]"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, #38bdf8 1.2px, transparent 0)",
              backgroundSize: "26px 26px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-20 lg:pt-36 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Hero Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={shouldReduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="inline-flex items-center gap-2 rounded-full border border-[#06a3da]/40 bg-white/10 backdrop-blur-md px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#38bdf8]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Software Solutions &amp; Digital Engineering
              </motion.div>

              <AnimatedHeadline
                text="Smart Software Solutions for Growing Businesses."
                className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.1] tracking-tight text-white"
              />

              <motion.p
                initial={shouldReduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.3, ease: EASE_OUT }}
                className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl"
              >
                We build powerful, scalable and intelligent software solutions that simplify business operations, automate workflows and help businesses grow with confidence.
              </motion.p>

              <motion.div
                initial={shouldReduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.42, ease: EASE_OUT }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <a
                  href="#software-solutions"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#06a3da]/30 transition hover:bg-[#0487b6] hover:-translate-y-0.5"
                >
                  Explore Software Solutions
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 backdrop-blur-md px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/20 hover:-translate-y-0.5"
                >
                  Let&apos;s Talk
                </Link>
              </motion.div>

              {/* Core Pillars Strip */}
              <motion.div
                initial={shouldReduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.52 }}
                className="flex flex-wrap items-center gap-3 pt-2 text-xs text-slate-300"
              >
                {[
                  "Business Software",
                  "Meta Ads & Digital Marketing",
                  "Product Development",
                  "Web Engineering",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-semibold"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#38bdf8]" />
                    {tag}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Hero Right Visual (Original Isometric Illustration) */}
            <div className="lg:col-span-6 relative">
              <motion.div
                initial={shouldReduce ? false : { opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.25, ease: EASE_OUT }}
                className="relative"
              >
                {/* Soft radial glow so dark illustration labels remain crisp on navy */}
                <div className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(238,249,255,0.22)_0%,rgba(56,189,248,0.12)_50%,transparent_75%)] blur-2xl" />

                <motion.div
                  animate={shouldReduce ? undefined : { y: [0, -6, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative"
                >
                  <img
                    src="/img/hero-services-isometric.png"
                    alt="Web & Software Development, Product Design, Digital Marketing, and Video Ads"
                    className="w-full h-auto object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.4)]"
                  />
                </motion.div>

                {/* Integrated bottom strip */}
                <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4 text-sm">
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

      {/* 3. SOFTWARE SOLUTIONS CAROUSEL – ALL 10 CATEGORIES (HIGHEST PRIORITY) */}
      <SoftwareSolutionsSection />

      {/* 4. OUR SERVICES – ASYMMETRICAL BENTO GRID */}
      <ServicesBentoSection publishedSlugs={services.map((s) => s.slug)} />

      {/* 5. WHY CHOOSE ATRIOWINGS */}
      <section className="py-20 lg:py-24 bg-[#eef9ff]/60 border-y border-[#06a3da]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center max-w-3xl mx-auto space-y-3 mb-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#06a3da]/25 bg-white px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Why Choose Atriowings
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#091e3e] leading-tight">
              Technology That Moves Your{" "}
              <span className="text-[#06a3da]">Business Forward.</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We combine innovation, expertise and dedication to deliver software solutions that help businesses thrive.
            </p>
          </RevealSection>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ATRIOWINGS.map((pillar, idx) => {
              const Icon = WHY_ICONS[pillar.id] ?? ShieldCheck;
              return (
                <StaggerCard
                  key={pillar.id}
                  className="group relative overflow-hidden rounded-3xl border border-slate-200/85 bg-white p-6 sm:p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#06a3da]/50 hover:shadow-xl hover:shadow-[#06a3da]/10"
                >
                  <div className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full bg-[#06a3da]/10 opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
                  <div className="relative space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eef9ff] text-[#06a3da] border border-[#06a3da]/15 transition-all duration-300 group-hover:bg-[#06a3da] group-hover:text-white group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-display text-xs font-extrabold tracking-widest text-slate-300 group-hover:text-[#06a3da] transition-colors">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#091e3e] group-hover:text-[#06a3da] transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
                  </div>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. HOW WE BUILD – HORIZONTAL DESKTOP & VERTICAL MOBILE ANIMATED TIMELINE */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#06a3da]/25 bg-[#eef9ff] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
              How We Build
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#091e3e] leading-tight">
              From Idea to Intelligent{" "}
              <span className="text-[#06a3da]">Digital Solutions.</span>
            </h2>
          </RevealSection>

          <div
            className="relative"
            onMouseEnter={() => setIsBuildPaused(true)}
            onMouseLeave={() => setIsBuildPaused(false)}
          >
            {/* Desktop Horizontal Connecting Line */}
            <div className="hidden lg:block absolute top-7 left-10 right-10 h-1 rounded-full bg-slate-100 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#06a3da] via-[#38bdf8] to-[#091e3e]"
                animate={{
                  width: `${(activeBuildStep / (HOW_WE_BUILD_STEPS.length - 1)) * 100}%`,
                }}
                transition={{ duration: 0.55, ease: EASE_OUT }}
              />
            </div>

            {/* Desktop Horizontal Timeline + Mobile Vertical Timeline */}
            <div className="relative flex flex-col lg:grid lg:grid-cols-5 gap-6 lg:gap-5 border-l-2 border-[#06a3da]/20 pl-6 lg:border-l-0 lg:pl-0">
              {HOW_WE_BUILD_STEPS.map((step, idx) => {
                const isActive = idx === activeBuildStep;
                const isCompleted = idx <= activeBuildStep;

                return (
                  <motion.button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveBuildStep(idx)}
                    onMouseEnter={() => setActiveBuildStep(idx)}
                    initial={shouldReduce ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT }}
                    className="group relative flex flex-col items-start text-left cursor-pointer"
                  >
                    {/* Mobile Vertical Timeline Node Dot */}
                    <span
                      className={`lg:hidden absolute -left-[31px] top-4 h-3.5 w-3.5 rounded-full border-2 border-white transition-colors ${
                        isActive ? "bg-[#06a3da] ring-4 ring-[#06a3da]/25" : "bg-slate-300"
                      }`}
                    />

                    {/* Step Node Pill */}
                    <div className="relative z-10 mb-5 flex items-center gap-3">
                      <motion.span
                        animate={{ scale: isActive ? 1.1 : 1 }}
                        transition={{ type: "spring", stiffness: 360, damping: 24 }}
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl text-sm font-extrabold transition-all duration-300 ${
                          isActive
                            ? "bg-gradient-to-br from-[#06a3da] to-[#0284c7] text-white shadow-lg shadow-[#06a3da]/35"
                            : isCompleted
                              ? "bg-[#091e3e] text-white shadow-sm"
                              : "border border-slate-200 bg-white text-[#091e3e] group-hover:border-[#06a3da]/60"
                        }`}
                      >
                        {step.num}
                      </motion.span>
                    </div>

                    {/* Step Card */}
                    <div
                      className={`w-full flex-1 rounded-2xl border p-5 transition-all duration-300 ${
                        isActive
                          ? "border-[#06a3da]/45 bg-[#eef9ff]/55 shadow-md shadow-[#06a3da]/10"
                          : "border-slate-200/80 bg-white group-hover:border-[#06a3da]/35"
                      }`}
                    >
                      <h3 className="text-base font-extrabold text-[#091e3e] leading-snug mb-2">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. OUR CLIENT PROJECTS */}
      {projects.length > 0 && (
        <section className="py-20 lg:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealSection className="flex flex-wrap items-end justify-between gap-4 mb-14">
              <div className="max-w-2xl">
                <span className="inline-flex items-center rounded-full bg-[#eef9ff] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#06a3da]">
                  Our Client Projects
                </span>
                <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#091e3e]">
                  Projects That Create Real Business Impact.
                </h2>
                <p className="mt-2 text-slate-600 text-sm sm:text-base">
                  Explore our recent work and digital solutions developed for businesses across different industries.
                </p>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-bold text-[#091e3e] hover:border-[#06a3da] hover:text-[#06a3da] transition"
              >
                View Full Portfolio
                <ArrowRight className="h-4 w-4" />
              </Link>
            </RevealSection>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12 items-start">
              {projects.slice(0, 4).map((project, index) => {
                const num = String(index + 1).padStart(2, "0");
                const hasExternalUrl =
                  typeof project.projectUrl === "string" &&
                  project.projectUrl.startsWith("http");
                const previewInner = (
                  <>
                    <div className="flex h-8 items-center justify-between border-b border-slate-200/80 bg-slate-50 px-3.5">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#06a3da]">
                        {project.category.name}
                      </span>
                    </div>
                    <div className="aspect-[16/10] overflow-hidden bg-slate-200">
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                  </>
                );

                return (
                  <StaggerCard
                    key={project.id}
                    className={`group ${index % 2 === 1 ? "md:mt-10" : ""}`}
                  >
                    {/* Browser-framed preview (clickable to live project URL) */}
                    {hasExternalUrl && project.projectUrl ? (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-sm transition duration-300 group-hover:shadow-xl group-hover:border-[#06a3da]/40"
                      >
                        {previewInner}
                      </a>
                    ) : (
                      <Link
                        href="/portfolio"
                        className="block overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-sm transition duration-300 group-hover:shadow-xl group-hover:border-[#06a3da]/40"
                      >
                        {previewInner}
                      </Link>
                    )}

                    {/* Caption + Link */}
                    <div className="mt-4 flex items-start justify-between gap-4 px-0.5">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2.5">
                          <span className="font-display text-xs font-extrabold tracking-widest text-slate-400">
                            {num}
                          </span>
                          <h3 className="text-xl font-extrabold text-[#091e3e] group-hover:text-[#06a3da] transition">
                            {hasExternalUrl && project.projectUrl ? (
                              <a
                                href={project.projectUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {project.title}
                              </a>
                            ) : (
                              <Link href="/portfolio">{project.title}</Link>
                            )}
                          </h3>
                        </div>
                        <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                          {project.summary}
                        </p>
                      </div>

                      {hasExternalUrl && project.projectUrl ? (
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-[#091e3e] transition group-hover:border-[#06a3da] group-hover:bg-[#06a3da] group-hover:text-white"
                          aria-label={`View ${project.title}`}
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      ) : (
                        <Link
                          href="/portfolio"
                          className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-[#091e3e] transition group-hover:border-[#06a3da] group-hover:bg-[#06a3da] group-hover:text-white"
                          aria-label={`View ${project.title}`}
                        >
                          <ArrowRight className="h-4 w-4" />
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

      {/* 9. CLIENT TRUST */}
      {clients.length > 0 && (
        <section className="border-y border-slate-200/70 bg-slate-50/80 py-14 overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8 text-center space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#06a3da]">
              Client Trust
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#091e3e]">
              Trusted by Growing Businesses &amp; Institutions.
            </h2>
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

      {/* 10. LATEST BLOGS */}
      {blogs.length > 0 && (
        <section className="py-20 lg:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealSection className="flex flex-wrap items-end justify-between gap-4 mb-12">
              <div>
                <span className="inline-flex items-center rounded-full bg-[#eef9ff] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#06a3da]">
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
                      Read More <ArrowRight className="h-3.5 w-3.5" />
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
                              &bull; {formatShortDate(blog.publishedAt)}
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-bold text-[#091e3e] group-hover:text-[#06a3da] transition leading-snug">
                          <Link href={`/blogs/${blog.slug}`}>{blog.title}</Link>
                        </h3>
                        <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                          {blog.excerpt}
                        </p>
                        <Link
                          href={`/blogs/${blog.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#06a3da] pt-0.5"
                        >
                          Read More <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 11. FINAL CTA SECTION */}
      <section className="py-20 lg:py-24 bg-gradient-to-br from-[#06142b] via-[#091e3e] to-[#0d2d5c] text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(56,189,248,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.35) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <motion.div
          animate={shouldReduce ? undefined : { scale: [1, 1.12, 1], opacity: [0.2, 0.32, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#06a3da]/25 blur-3xl"
        />
        <motion.div
          animate={shouldReduce ? undefined : { scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-[#38bdf8]/20 blur-3xl"
        />

        <RevealSection className="relative mx-auto max-w-4xl px-4 text-center space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/35 bg-white/10 px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#38bdf8]">
            <Sparkles className="h-3.5 w-3.5" />
            Let&apos;s Build With Atriowings
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Have a Business Idea? Let&apos;s Build It Together.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            Let&apos;s turn your business challenges into smart digital solutions.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#06a3da]/30 hover:bg-[#0487b6] hover:-translate-y-0.5 transition"
            >
              Let&apos;s Talk
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact?tab=quote"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 backdrop-blur-md px-7 py-3.5 text-sm font-bold text-white hover:bg-white/20 hover:-translate-y-0.5 transition"
            >
              Request a Quote
            </Link>
          </div>
        </RevealSection>
      </section>
    </>
  );
}
