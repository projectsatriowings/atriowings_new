"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Gauge,
  Layers,
  PenTool,
  Phone,
  Sparkles,
  Star,
  TrendingUp,
  Video,
} from "lucide-react";
import { RevealSection, StaggerCard, StaggerGrid } from "@/components/motion/MotionPrimitives";

export interface ServiceShowcaseItem {
  id: string;
  slug: string;
  eyebrow: string;
  title: string;
  shortDesc: string;
  imageUrl: string | null;
  metricValue: string | null;
  metricLabel: string | null;
  features: Array<{
    id: string;
    title: string;
  }>;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const DISCIPLINE_META: Record<
  string,
  {
    subtitle: string;
    icon: typeof Code2;
    accentBg: string;
    accentText: string;
    fallbackImage: string;
  }
> = {
  "web-developing": {
    subtitle: "Websites, web apps & e-commerce",
    icon: Code2,
    accentBg: "bg-[#eef9ff]",
    accentText: "text-[#06a3da]",
    fallbackImage: "/img/Services/webdesiging1.webp",
  },
  "digital-marketing": {
    subtitle: "SEO, content writing & paid ads",
    icon: TrendingUp,
    accentBg: "bg-emerald-50",
    accentText: "text-[#10b981]",
    fallbackImage: "/img/Services/digitalmarketservice.webp",
  },
  "product-design": {
    subtitle: "UI/UX, SaaS & billing products",
    icon: PenTool,
    accentBg: "bg-indigo-50",
    accentText: "text-[#6366f1]",
    fallbackImage: "/img/Services/product2.webp",
  },
  "video-ads": {
    subtitle: "Reels, ads & motion graphics",
    icon: Video,
    accentBg: "bg-rose-50",
    accentText: "text-rose-500",
    fallbackImage: "/img/Services/video-ads3-opt.webp",
  },
};

const PROVEN_RESULTS = [
  {
    value: "99+",
    label: "Avg. PageSpeed score on launch",
    icon: Gauge,
    iconBg: "bg-[#eef9ff] text-[#06a3da]",
  },
  {
    value: "+85%",
    label: "Usability lift after redesign",
    icon: PenTool,
    iconBg: "bg-indigo-50 text-[#6366f1]",
  },
  {
    value: "3x",
    label: "Engagement on video campaigns",
    icon: Video,
    iconBg: "bg-rose-50 text-rose-500",
  },
  {
    value: "3–4 wks",
    label: "Typical website launch time",
    icon: Sparkles,
    iconBg: "bg-emerald-50 text-[#10b981]",
  },
];

const WORK_STEPS = [
  {
    num: "01",
    title: "Discover",
    desc: "We align on your goals, audience and competitors to define what success looks like.",
    duration: "Week 1",
    active: true,
  },
  {
    num: "02",
    title: "Strategy & Design",
    desc: "Roadmaps, wireframes and high-fidelity designs you can click through and approve.",
    duration: "Week 1–2",
    active: false,
  },
  {
    num: "03",
    title: "Build & Test",
    desc: "Clean, scalable builds with performance, SEO and usability checks at every step.",
    duration: "Week 2–4",
    active: false,
  },
  {
    num: "04",
    title: "Launch & Grow",
    desc: "Go live with monitoring, analytics and ongoing optimization to keep results climbing.",
    duration: "Week 4+",
    active: false,
  },
];

export default function ServicesShowcaseClient({
  services,
  phone,
}: {
  services: ServiceShowcaseItem[];
  phone: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeWorkStep, setActiveWorkStep] = useState(0);
  const [isTimelinePaused, setIsTimelinePaused] = useState(false);
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    if (shouldReduce || isTimelinePaused) return;
    const timer = setInterval(() => {
      setActiveWorkStep((prev) => (prev + 1) % WORK_STEPS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [shouldReduce, isTimelinePaused]);

  const activeService = services[activeIndex] ?? services[0];
  const activeMeta = activeService
    ? (DISCIPLINE_META[activeService.slug] ?? {
        subtitle: "Tailored digital solutions",
        icon: Layers,
        accentBg: "bg-[#eef9ff]",
        accentText: "text-[#06a3da]",
        fallbackImage: "/img/Services/webdesiging1.webp",
      })
    : null;

  const jumpToService = (slug: string) => {
    const idx = services.findIndex((s) => s.slug === slug);
    if (idx !== -1) {
      setActiveIndex(idx);
    }
    const el = document.getElementById("disciplines");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* 1. LIGHT ANIMATED HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#eef7ff] via-[#f9fbff] to-[#f2f0ff] pt-16 pb-24 lg:pt-24 lg:pb-28">
        <div
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, #cbd5e1 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
        <motion.div
          animate={shouldReduce ? undefined : { scale: [1, 1.08, 1], opacity: [0.45, 0.65, 0.45] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#38bdf8]/20 blur-3xl"
        />
        <motion.div
          animate={shouldReduce ? undefined : { scale: [1, 1.1, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="pointer-events-none absolute -bottom-24 right-0 h-[26rem] w-[26rem] rounded-full bg-[#818cf8]/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={shouldReduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="inline-flex items-center gap-2 rounded-full border border-[#06a3da]/25 bg-white/90 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#06a3da] shadow-sm"
              >
                <span className="h-2 w-2 rounded-full bg-[#06a3da] animate-pulse" />
                Our Capabilities
              </motion.div>

              <motion.h1
                initial={shouldReduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
                className="text-4xl sm:text-5xl lg:text-[3.45rem] font-extrabold tracking-tight text-[#091e3e] leading-[1.08]"
              >
                Services built for{" "}
                <span className="text-[#06a3da]">speed,</span>{" "}
                <span className="bg-gradient-to-r from-[#06a3da] to-[#6366f1] bg-clip-text text-transparent">
                  clarity &amp;
                </span>{" "}
                growth.
              </motion.h1>

              <motion.p
                initial={shouldReduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT }}
                className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl"
              >
                From high-performance websites to campaigns that convert — one team to design,
                build, market and film your brand&apos;s next chapter.
              </motion.p>

              <motion.div
                initial={shouldReduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT }}
                className="flex flex-wrap items-center gap-3.5 pt-1"
              >
                <a
                  href="#disciplines"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#06a3da]/25 transition hover:bg-[#0487b6] hover:-translate-y-0.5"
                >
                  Explore Services
                  <ArrowDown className="h-4 w-4" />
                </a>
                <Link
                  href="/contact?tab=quote"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-[#091e3e] shadow-sm transition hover:border-[#06a3da]/40 hover:text-[#06a3da]"
                >
                  Book a free consultation
                </Link>
              </motion.div>

              <motion.div
                initial={shouldReduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.34 }}
                className="flex flex-wrap items-center gap-5 pt-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {[
                      { label: "W", bg: "bg-[#06a3da]" },
                      { label: "D", bg: "bg-[#10b981]" },
                      { label: "P", bg: "bg-[#6366f1]" },
                      { label: "V", bg: "bg-rose-500" },
                    ].map((badge) => (
                      <span
                        key={badge.label}
                        className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-xs font-extrabold text-white shadow-sm ${badge.bg}`}
                      >
                        {badge.label}
                      </span>
                    ))}
                  </div>
                  <div>
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs text-slate-600">
                      <span className="font-extrabold text-[#091e3e]">4.9/5</span> from happy clients
                    </p>
                  </div>
                </div>
                <div className="h-8 w-px bg-slate-200 hidden sm:block" />
                <div>
                  <p className="text-sm font-extrabold text-[#091e3e]">120+</p>
                  <p className="text-xs text-slate-500">projects delivered</p>
                </div>
              </motion.div>
            </div>

            {/* Right Animated Dashboard Card */}
            <div className="lg:col-span-6 relative lg:pl-6">
              <motion.div
                initial={shouldReduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.15, ease: EASE_OUT }}
                className="relative mx-auto max-w-lg"
              >
                {/* Main Growth Card */}
                <div className="rounded-3xl border border-slate-200/80 bg-white/95 backdrop-blur-xl p-6 sm:p-8 shadow-2xl shadow-slate-900/10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-slate-500">
                      Client Growth Overview
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-500">
                      Last 90 days
                    </span>
                  </div>

                  <div className="flex items-baseline gap-2.5">
                    <span className="text-4xl font-extrabold tracking-tight text-[#091e3e]">
                      +248%
                    </span>
                    <span className="text-xs font-bold text-[#10b981]">
                      ↑ qualified traffic
                    </span>
                  </div>

                  {/* Animated SVG Growth Curve */}
                  <div className="my-5 h-24 w-full overflow-hidden">
                    <svg viewBox="0 0 360 90" className="h-full w-full" fill="none">
                      <defs>
                        <linearGradient id="growthArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#06a3da" stopOpacity="0.22" />
                          <stop offset="100%" stopColor="#06a3da" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 8 76 C 65 74, 110 62, 165 54 C 225 46, 275 30, 352 10 L 352 88 L 8 88 Z"
                        fill="url(#growthArea)"
                      />
                      <motion.path
                        d="M 8 76 C 65 74, 110 62, 165 54 C 225 46, 275 30, 352 10"
                        stroke="#06a3da"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={shouldReduce ? false : { pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.4, delay: 0.3, ease: EASE_OUT }}
                      />
                      <circle cx="352" cy="10" r="4.5" fill="#06a3da" />
                    </svg>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { value: "5.8x", label: "ROAS" },
                      { value: "99", label: "PageSpeed" },
                      { value: "-42%", label: "Bounce rate" },
                    ].map((kpi) => (
                      <div
                        key={kpi.label}
                        className="rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2.5 text-center"
                      >
                        <p className="text-base font-extrabold text-[#091e3e]">{kpi.value}</p>
                        <p className="text-[11px] font-medium text-slate-500">{kpi.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating Pill: Top Left */}
                <motion.button
                  type="button"
                  onClick={() => jumpToService("web-developing")}
                  animate={shouldReduce ? undefined : { y: [0, -6, 0] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                  className="hidden sm:flex items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-lg shadow-slate-900/5 absolute -top-6 -left-6 cursor-pointer hover:border-[#06a3da] transition"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-xs font-extrabold text-[#10b981]">
                    99
                  </span>
                  <div className="text-left">
                    <p className="text-xs font-bold text-[#091e3e]">PageSpeed</p>
                    <p className="text-[10px] text-slate-500">Web Development</p>
                  </div>
                </motion.button>

                {/* Floating Pill: Middle Right */}
                <motion.button
                  type="button"
                  onClick={() => jumpToService("video-ads")}
                  animate={shouldReduce ? undefined : { y: [0, 6, 0] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                  className="hidden sm:flex items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-lg shadow-slate-900/5 absolute top-1/3 -right-6 cursor-pointer hover:border-rose-300 transition"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-50 text-rose-500">
                    <Video className="h-4 w-4" />
                  </span>
                  <div className="text-left">
                    <p className="text-xs font-bold text-[#091e3e]">3x Engagement</p>
                    <p className="text-[10px] text-slate-500">Video Ads &amp; Editing</p>
                  </div>
                </motion.button>

                {/* Floating Pill: Bottom Left */}
                <motion.button
                  type="button"
                  onClick={() => jumpToService("product-design")}
                  animate={shouldReduce ? undefined : { y: [0, -5, 0] }}
                  transition={{ duration: 5.1, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                  className="hidden sm:flex items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-lg shadow-slate-900/5 absolute -bottom-5 left-2 cursor-pointer hover:border-indigo-300 transition"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 text-[#6366f1]">
                    <PenTool className="h-4 w-4" />
                  </span>
                  <div className="text-left">
                    <p className="text-xs font-bold text-[#091e3e]">+85% Usability</p>
                    <p className="text-[10px] text-slate-500">Product Design</p>
                  </div>
                </motion.button>

                {/* Floating Pill: Bottom Right Dark */}
                <motion.button
                  type="button"
                  onClick={() => jumpToService("digital-marketing")}
                  animate={shouldReduce ? undefined : { y: [0, 5, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
                  className="hidden sm:flex items-center gap-2.5 rounded-2xl bg-[#091e3e] px-4 py-2.5 text-white shadow-xl shadow-[#091e3e]/25 absolute -bottom-8 -right-4 cursor-pointer hover:bg-[#06a3da] transition"
                >
                  <span className="h-2 w-2 rounded-full bg-[#10b981] animate-pulse" />
                  <div className="text-left">
                    <p className="text-xs font-bold">Campaign is live</p>
                    <p className="text-[10px] text-slate-300">Digital Marketing &amp; SEO</p>
                  </div>
                </motion.button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE 4 DISCIPLINES SHOWCASE */}
      <section id="disciplines" className="py-20 lg:py-24 bg-white scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
            <div className="lg:col-span-7 space-y-2.5">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
                <span className="h-0.5 w-6 bg-[#06a3da]" />
                What We Do
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-[#091e3e] leading-tight">
                Four disciplines.{" "}
                <span className="text-[#06a3da]">One growth engine.</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Pick a service to explore it — or combine them. Every engagement is measured against
              real business outcomes, not just deliverables.
            </p>
          </RevealSection>

          {activeService && activeMeta && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Tab Selector + Helper Card */}
              <div className="lg:col-span-4 space-y-3">
                {services.map((service, idx) => {
                  const meta = DISCIPLINE_META[service.slug] ?? {
                    subtitle: "End-to-end digital execution",
                    icon: Layers,
                    accentBg: "bg-[#eef9ff]",
                    accentText: "text-[#06a3da]",
                    fallbackImage: "/img/Services/webdesiging1.webp",
                  };
                  const Icon = meta.icon;
                  const isActive = idx === activeIndex;
                  const num = String(idx + 1).padStart(2, "0");

                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`relative w-full text-left rounded-2xl border p-4 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isActive
                          ? "border-[#06a3da]/50 bg-[#f8fcff] shadow-md shadow-[#06a3da]/10"
                          : "border-slate-200/80 bg-white hover:border-slate-300 hover:bg-slate-50/70"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="active-discipline-bar"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-[#06a3da]"
                        />
                      )}
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${meta.accentBg} ${meta.accentText}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-extrabold text-[#091e3e] truncate">
                            {service.eyebrow}
                          </p>
                          <p className="text-xs text-slate-500 truncate">{meta.subtitle}</p>
                        </div>
                      </div>
                      <span
                        className={`text-xs font-bold shrink-0 ${
                          isActive ? "text-[#06a3da]" : "text-slate-400"
                        }`}
                      >
                        {num}
                      </span>
                    </button>
                  );
                })}

                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-5 space-y-2 mt-4">
                  <p className="text-xs font-extrabold text-[#091e3e]">Need more than one?</p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Bundle website, marketing, design and video into one growth plan with a single
                    point of contact.
                  </p>
                  <Link
                    href="/contact?tab=quote"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#06a3da] hover:underline pt-1"
                  >
                    Build my growth plan
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Right Active Showcase Card */}
              <div className="lg:col-span-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={shouldReduce ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduce ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: EASE_OUT }}
                    className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-7 shadow-xl shadow-slate-900/5 space-y-7"
                  >
                    {/* Visual Stage Using Website Image */}
                    <Link
                      href={`/services/${activeService.slug}`}
                      className="group relative block overflow-hidden rounded-2xl border border-slate-100 bg-slate-900 aspect-[16/9]"
                    >
                      <img
                        src={activeService.imageUrl || activeMeta.fallbackImage}
                        alt={activeService.eyebrow}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091e3e]/70 via-[#091e3e]/10 to-transparent" />

                      {/* Floating Top-Left Pill */}
                      <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-[#091e3e]/85 backdrop-blur-md px-3.5 py-1.5 text-xs font-bold text-white shadow-md">
                        <span className="h-2 w-2 rounded-full bg-[#38bdf8]" />
                        {activeService.eyebrow}
                      </div>

                      {/* Floating Top-Right Pill */}
                      <div className="absolute top-4 right-4 hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-md px-3.5 py-1.5 text-xs font-bold text-[#091e3e] shadow-md group-hover:bg-[#06a3da] group-hover:text-white transition">
                        Open Service Page
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </div>

                      {/* Floating Bottom-Left Metric Overlay */}
                      {activeService.metricValue && (
                        <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur-md px-4 py-2.5 shadow-lg">
                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-[#10b981] font-extrabold text-xs">
                            <Sparkles className="h-4 w-4" />
                          </span>
                          <div>
                            <p className="text-xs font-extrabold text-[#091e3e]">
                              {activeService.metricValue}
                            </p>
                            <p className="text-[11px] text-slate-500 line-clamp-1 max-w-[230px]">
                              {activeService.metricLabel || "Verified client outcome"}
                            </p>
                          </div>
                        </div>
                      )}
                    </Link>

                    {/* Service Info & Feature Checklist */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                      <div className="md:col-span-7 space-y-4">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
                            {String(activeIndex + 1).padStart(2, "0")} &middot;{" "}
                            {activeService.eyebrow}
                          </span>
                          {activeService.metricValue && (
                            <span className="rounded-full bg-emerald-50 px-3 py-0.5 text-xs font-bold text-[#10b981]">
                              {activeService.metricValue}
                            </span>
                          )}
                        </div>

                        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#091e3e] leading-snug">
                          {activeService.title}
                        </h3>

                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                          {activeService.shortDesc}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 pt-2">
                          <Link
                            href={`/services/${activeService.slug}`}
                            className="inline-flex items-center gap-2 rounded-xl bg-[#091e3e] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#091e3e]/15 transition hover:bg-[#06a3da]"
                          >
                            View Service Details
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                          <Link
                            href={`/contact?tab=quote&service=${encodeURIComponent(activeService.eyebrow)}`}
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#06a3da] hover:underline"
                          >
                            Request a Quote
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>

                      <div className="md:col-span-5 rounded-2xl border border-slate-100 bg-slate-50/80 p-5 space-y-3">
                        <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                          What You Get
                        </p>
                        <ul className="space-y-2.5">
                          {activeService.features.slice(0, 5).map((f) => (
                            <li
                              key={f.id}
                              className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-[#091e3e]"
                            >
                              <CheckCircle2 className="h-4 w-4 text-[#06a3da] shrink-0 mt-0.5" />
                              <span>{f.title}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* 4 Clickable Service Cards Grid (Using Website Images -> Opens Dedicated Service Page) */}
          <div className="mt-16 pt-12 border-t border-slate-100">
            <RevealSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
                  Explore Each Service
                </span>
                <h3 className="mt-1 text-2xl font-extrabold text-[#091e3e]">
                  Click any service to open its dedicated page
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-500">
                Includes live web portfolios, software products, video reels &amp; SEO deliverables
              </p>
            </RevealSection>

            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, idx) => {
                const meta = DISCIPLINE_META[service.slug] ?? {
                  subtitle: "End-to-end digital execution",
                  icon: Layers,
                  accentBg: "bg-[#eef9ff]",
                  accentText: "text-[#06a3da]",
                  fallbackImage: "/img/Services/webdesiging1.webp",
                };
                return (
                  <StaggerCard key={service.id}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all hover:border-[#06a3da]/50 hover:shadow-xl"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                        <img
                          src={service.imageUrl || meta.fallbackImage}
                          alt={service.eyebrow}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091e3e]/55 via-transparent to-transparent" />
                        <span className="absolute top-3 left-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-extrabold text-[#091e3e] shadow-sm">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        {service.metricValue && (
                          <span className="absolute bottom-3 left-3 rounded-full bg-emerald-500/90 px-2.5 py-0.5 text-[11px] font-bold text-white">
                            {service.metricValue}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
                        <div className="space-y-1.5">
                          <h4 className="text-lg font-extrabold text-[#091e3e] group-hover:text-[#06a3da] transition-colors">
                            {service.eyebrow}
                          </h4>
                          <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                            {service.shortDesc}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs font-bold text-[#06a3da]">
                          <span>Explore {service.eyebrow}</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </Link>
                  </StaggerCard>
                );
              })}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 3. PROVEN RESULTS */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <RevealSection className="lg:col-span-4 space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
                <span className="h-0.5 w-6 bg-[#06a3da]" />
                Proven Results
              </span>
              <h2 className="text-3xl font-extrabold text-[#091e3e] leading-tight">
                Outcomes our clients{" "}
                <span className="text-[#06a3da]">actually feel.</span>
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Numbers we design, build and market for on every project.
              </p>
            </RevealSection>

            <StaggerGrid className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {PROVEN_RESULTS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <StaggerCard
                    key={stat.label}
                    className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm space-y-3"
                  >
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${stat.iconBg}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-2xl sm:text-3xl font-extrabold text-[#091e3e]">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-xs text-slate-500 leading-snug">{stat.label}</p>
                    </div>
                  </StaggerCard>
                );
              })}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 4. HOW WE WORK */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
              <span className="h-0.5 w-5 bg-[#06a3da]" />
              How We Work
              <span className="h-0.5 w-5 bg-[#06a3da]" />
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#091e3e]">
              A simple, transparent process — from idea to impact
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              No black boxes. You&apos;ll see exactly what&apos;s happening, what&apos;s next and
              when it ships.
            </p>
          </RevealSection>

          <div
            className="relative"
            onMouseEnter={() => setIsTimelinePaused(true)}
            onMouseLeave={() => setIsTimelinePaused(false)}
          >
            {/* Track & Animated Progress Line */}
            <div className="hidden lg:block absolute top-9 left-8 right-8 h-0.5 rounded-full bg-slate-200 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#06a3da] via-[#38bdf8] to-[#6366f1]"
                animate={{
                  width: `${(activeWorkStep / (WORK_STEPS.length - 1)) * 100}%`,
                }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {WORK_STEPS.map((step, idx) => {
                const isActive = idx === activeWorkStep;
                const isCompleted = idx < activeWorkStep;

                return (
                  <motion.button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveWorkStep(idx)}
                    onMouseEnter={() => setActiveWorkStep(idx)}
                    initial={shouldReduce ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.1, ease: EASE_OUT }}
                    className="group relative flex flex-col items-start text-left rounded-2xl p-4 transition-colors cursor-pointer"
                  >
                    {isActive && (
                      <motion.div
                        layoutId="active-work-step-bg"
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-2xl border border-[#06a3da]/30 bg-[#f8fcff] shadow-lg shadow-[#06a3da]/10"
                      />
                    )}

                    {/* Step Number Badge */}
                    <div className="relative z-10 mb-5 flex items-center justify-center">
                      {isActive && !shouldReduce && (
                        <motion.span
                          initial={{ scale: 0.85, opacity: 0.6 }}
                          animate={{ scale: 1.45, opacity: 0 }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                          className="absolute inset-0 rounded-xl bg-[#06a3da]/40"
                        />
                      )}
                      <motion.div
                        animate={{ scale: isActive ? 1.08 : 1 }}
                        transition={{ type: "spring", stiffness: 380, damping: 24 }}
                        className={`relative flex h-10 w-10 items-center justify-center rounded-xl text-xs font-extrabold transition-colors ${
                          isActive
                            ? "bg-gradient-to-br from-[#06a3da] to-[#2563eb] text-white shadow-md shadow-[#06a3da]/35"
                            : isCompleted
                              ? "bg-[#06a3da] text-white shadow-sm"
                              : "border border-slate-200 bg-white text-[#091e3e] group-hover:border-[#06a3da]/50"
                        }`}
                      >
                        {step.num}
                      </motion.div>
                    </div>

                    {/* Step Copy */}
                    <div className="relative z-10 flex flex-1 flex-col justify-between space-y-3 w-full">
                      <div className="space-y-2">
                        <h3
                          className={`text-lg font-extrabold transition-colors ${
                            isActive ? "text-[#06a3da]" : "text-[#091e3e]"
                          }`}
                        >
                          {step.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                      <div className="pt-1">
                        <span
                          className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
                            isActive
                              ? "bg-[#06a3da] text-white"
                              : "bg-slate-100 text-[#06a3da]"
                          }`}
                        >
                          {step.duration}
                        </span>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA GRADIENT BANNER */}
      <section className="pb-20 pt-4 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#06a3da] via-[#2563eb] to-[#4f46e5] p-8 sm:p-12 text-white shadow-2xl shadow-[#06a3da]/20">
            <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  Free 30-Min Strategy Call
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                  Not sure which service fits your goals?
                </h2>
                <p className="text-sm sm:text-base text-white/85 max-w-xl">
                  Tell us where you want to be in 6 months. We&apos;ll map the fastest route there
                  — no obligation.
                </p>
              </div>
              <div className="lg:col-span-6 flex lg:justify-end">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                  <Link
                    href="/contact?tab=quote"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-[#091e3e] shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-50 whitespace-nowrap"
                  >
                    Book a Free Consultation
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/35 bg-white/15 backdrop-blur-sm px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/25 whitespace-nowrap"
                  >
                    <Phone className="h-4 w-4 shrink-0" />
                    <span>{phone.replace(/^(\+91)\s*(\d{5})(\d{5})$/, "$1 $2 $3")}</span>
                  </a>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
}
