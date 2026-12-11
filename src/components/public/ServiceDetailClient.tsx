"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Code2,
  Cpu,
  ExternalLink,
  Film,
  Layers,
  PenTool,
  Search,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import {
  VIDEO_ADS_SHOWCASE,
  type ServicePageContent,
} from "@/data/serviceShowcaseData";
import VideoCarouselDeck from "@/components/public/VideoCarouselDeck";

export interface PortfolioProjectItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  imageUrl: string;
  projectUrl: string | null;
  clientName: string | null;
  category: {
    name: string;
    slug: string;
  };
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const HERO_ICONS: Record<string, typeof Code2> = {
  "digital-marketing": TrendingUp,
  "web-developing": Code2,
  "video-ads": Film,
  "product-design": PenTool,
};

const HERO_BG_IMAGES: Record<string, string> = {
  "digital-marketing": "/img/Services/hero-bg-digital-marketing.jpg",
  "video-ads": "/img/Services/hero-bg-video-ads.jpg",
  "product-design": "/img/Services/hero-bg-product-design.jpg",
  "web-developing": "/img/Services/hero-bg-web-developing.jpg",
};

export default function ServiceDetailClient({
  content,
  serviceEyebrow,
  projects,
}: {
  content: ServicePageContent;
  serviceEyebrow: string;
  projects: PortfolioProjectItem[];
}) {
  const shouldReduce = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState("All Services");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCapId, setActiveCapId] = useState<string>(
    content.capabilities[0]?.id ?? ""
  );
  const [selectedToolkitCat, setSelectedToolkitCat] = useState("All");
  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [isProcessPaused, setIsProcessPaused] = useState(false);

  useEffect(() => {
    if (shouldReduce || isProcessPaused || content.processSteps.length <= 1) return;
    const timer = setInterval(() => {
      setActiveProcessStep((prev) => (prev + 1) % content.processSteps.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [shouldReduce, isProcessPaused, content.processSteps.length]);

  const processRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: processProgress } = useScroll({
    target: processRef,
    offset: ["start 75%", "end 45%"],
  });
  const lineWidth = useTransform(processProgress, [0, 1], ["0%", "100%"]);

  const HeroIcon = HERO_ICONS[content.slug] ?? Layers;
  const heroBgImage = HERO_BG_IMAGES[content.slug] || content.heroVisualImage;

  const filteredCapabilities = useMemo(() => {
    return content.capabilities.filter((cap) => {
      const catMatch =
        !content.capabilityCategories ||
        selectedCategory === "All Services" ||
        cap.category === selectedCategory;
      if (!catMatch) return false;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return (
        cap.title.toLowerCase().includes(q) ||
        cap.desc.toLowerCase().includes(q) ||
        cap.subServices.some(
          (s) => s.name.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q)
        )
      );
    });
  }, [content.capabilities, content.capabilityCategories, selectedCategory, searchQuery]);

  const visibleToolkitCategories = useMemo(() => {
    if (selectedToolkitCat === "All") return content.toolkitCategories;
    return content.toolkitCategories.filter((c) => c.id === selectedToolkitCat);
  }, [content.toolkitCategories, selectedToolkitCat]);

  const activeCapIndex = useMemo(() => {
    const idx = filteredCapabilities.findIndex((c) => c.id === activeCapId);
    return idx >= 0 ? idx : 0;
  }, [filteredCapabilities, activeCapId]);

  const activeCap = filteredCapabilities[activeCapIndex] ?? null;

  return (
    <motion.div
      initial={shouldReduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
    >
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#06142b] text-white pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28">
        {/* Lightly Blurred Photo Background + Directional Navy Overlay */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={heroBgImage}
            alt=""
            className="h-full w-full object-cover object-center scale-[1.02] blur-[1.5px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06142b]/88 via-[#091e3e]/62 to-[#06142b]/20" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#06142b]/35 via-transparent to-[#06142b]/45" />
        </div>
        <motion.div
          animate={shouldReduce ? undefined : { scale: [1, 1.08, 1], opacity: [0.16, 0.26, 0.16] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-28 -right-24 h-96 w-96 rounded-full bg-[#06a3da]/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#38bdf8] hover:underline mb-7"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Services
          </Link>

          <div className="max-w-3xl space-y-6">
            <motion.span
              initial={shouldReduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="inline-flex items-center gap-2 rounded-full border border-[#06a3da]/40 bg-[#091e3e]/60 backdrop-blur-md px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#38bdf8]"
            >
              <HeroIcon className="h-3.5 w-3.5" />
              {content.eyebrow}
            </motion.span>

            <motion.h1
              initial={shouldReduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT }}
              className="text-3xl sm:text-5xl font-extrabold leading-[1.12] tracking-tight drop-shadow-sm"
            >
              {content.heroTitle}{" "}
              <span className="text-[#38bdf8]">{content.heroAccent}</span>
            </motion.h1>

            <motion.p
              initial={shouldReduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT }}
              className="text-slate-100 text-base sm:text-lg leading-relaxed max-w-2xl drop-shadow-sm"
            >
              {content.heroDescription}
            </motion.p>

            <motion.div
              initial={shouldReduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <Link
                href={`/contact?tab=quote&service=${encodeURIComponent(serviceEyebrow)}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#06a3da]/30 transition hover:bg-[#0487b6] hover:-translate-y-0.5"
              >
                {content.heroCtaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#capabilities"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-[#091e3e]/50 backdrop-blur-md px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
              >
                Explore Capabilities
              </a>
            </motion.div>

            <motion.div
              initial={shouldReduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="flex flex-wrap gap-2.5 pt-2"
            >
              {content.heroTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#091e3e]/55 backdrop-blur-sm px-3.5 py-1 text-xs font-semibold text-slate-100"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#38bdf8]" />
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW (Alternate Image & Text Reveal) */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={shouldReduce ? false : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="lg:col-span-5"
            >
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-xl aspect-[4/3] relative">
                <img
                  src={content.overviewImage}
                  alt={content.overviewImageAlt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </motion.div>

            <motion.div
              initial={shouldReduce ? false : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
              className="lg:col-span-7 space-y-5"
            >
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
                <span className="h-0.5 w-6 bg-[#06a3da]" />
                {content.overviewEyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#091e3e] leading-tight">
                {content.overviewHeading}
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed text-base">
                {content.overviewParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href={`/contact?tab=quote&service=${encodeURIComponent(serviceEyebrow)}`}
                  className="inline-flex items-center gap-2 text-sm font-extrabold text-[#06a3da] hover:underline"
                >
                  {content.heroCtaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE CAPABILITIES & SUB-SERVICES */}
      <section id="capabilities" className="py-20 bg-[#eef9ff]/60 border-y border-slate-100 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="text-center max-w-3xl mx-auto space-y-3 mb-12"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#06a3da]/20 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
              {content.capabilitiesEyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#091e3e]">
              {content.capabilitiesHeading}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">{content.capabilitiesSubtitle}</p>
          </motion.div>

          {/* Category Filter + Search (for multi-category services like Digital Marketing) */}
          {content.capabilityCategories && (
            <div className="mb-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {content.capabilityCategories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
                        active
                          ? "bg-[#091e3e] text-white shadow-sm"
                          : "bg-white border border-slate-200 text-slate-600 hover:border-[#06a3da] hover:text-[#06a3da]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter capabilities (e.g. SEO, Ads)..."
                  aria-label="Filter service capabilities"
                  className="w-full rounded-full border border-slate-200 bg-white pl-10 pr-9 py-2 text-xs font-medium text-[#091e3e] placeholder:text-slate-400 focus:border-[#06a3da] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}

          {filteredCapabilities.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center space-y-3">
              <p className="text-base font-bold text-[#091e3e]">No matching capabilities found</p>
              <p className="text-sm text-slate-500">
                Try another keyword or reset filters to view all capabilities.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All Services");
                  setSearchQuery("");
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Interactive Capability Index Rail (No Repetitive Card Grid) */}
              <div className="lg:col-span-5">
                <div className="rounded-3xl border border-slate-200/80 bg-white/80 backdrop-blur-sm p-2 shadow-sm divide-y divide-slate-100 max-h-[640px] overflow-y-auto">
                  {filteredCapabilities.map((cap, idx) => {
                    const isActive = activeCap?.id === cap.id;
                    return (
                      <motion.button
                        key={cap.id}
                        type="button"
                        onClick={() => setActiveCapId(cap.id)}
                        onMouseEnter={() => setActiveCapId(cap.id)}
                        initial={shouldReduce ? false : { opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.25), ease: EASE_OUT }}
                        className="group relative w-full text-left px-4 py-3.5 rounded-2xl transition-colors flex items-center justify-between gap-3 cursor-pointer"
                      >
                        {isActive && (
                          <motion.span
                            layoutId={`cap-rail-active-${content.slug}`}
                            transition={{ type: "spring", stiffness: 360, damping: 30 }}
                            className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#eef9ff] to-[#f8fcff] border border-[#06a3da]/35 shadow-sm"
                          />
                        )}
                        <div className="relative z-10 flex items-center gap-3.5 min-w-0">
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition-all duration-300 ${
                              isActive
                                ? "bg-gradient-to-br from-[#06a3da] to-[#0284c7] text-white shadow-md shadow-[#06a3da]/30 scale-105"
                                : "bg-slate-100 text-[#091e3e] group-hover:bg-[#eef9ff] group-hover:text-[#06a3da]"
                            }`}
                          >
                            {cap.num}
                          </span>
                          <div className="min-w-0">
                            <p
                              className={`text-sm font-extrabold truncate transition-colors ${
                                isActive
                                  ? "text-[#06a3da]"
                                  : "text-[#091e3e] group-hover:text-[#06a3da]"
                              }`}
                            >
                              {cap.title}
                            </p>
                            <p className="text-[11px] font-medium text-slate-500 truncate">
                              {cap.category} &middot; {cap.short}
                            </p>
                          </div>
                        </div>

                        <ChevronRight
                          className={`relative z-10 h-4 w-4 shrink-0 transition-transform duration-300 ${
                            isActive
                              ? "text-[#06a3da] translate-x-0.5"
                              : "text-slate-300 group-hover:text-[#06a3da] group-hover:translate-x-1"
                          }`}
                        />
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Right Sticky Animated Spotlight Stage */}
              {activeCap && (
                <div className="lg:col-span-7 lg:sticky lg:top-24">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCap.id}
                      initial={shouldReduce ? false : { opacity: 0, y: 14, scale: 0.99 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={shouldReduce ? undefined : { opacity: 0, y: -10, scale: 0.99 }}
                      transition={{ duration: 0.32, ease: EASE_OUT }}
                      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#091e3e] via-[#0c2954] to-[#071936] p-6 sm:p-9 text-white shadow-2xl"
                    >
                      {/* Ambient Decorative Orbs */}
                      <motion.div
                        animate={
                          shouldReduce ? undefined : { scale: [1, 1.12, 1], opacity: [0.2, 0.35, 0.2] }
                        }
                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                        className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#06a3da]/30 blur-3xl"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 opacity-[0.06]"
                        style={{
                          backgroundImage:
                            "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
                          backgroundSize: "24px 24px",
                        }}
                      />

                      <div className="relative space-y-6">
                        {/* Stage Top Header + Prev/Next */}
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/30 bg-white/10 backdrop-blur-md px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#38bdf8]">
                            <span>
                              {activeCap.num} / {String(filteredCapabilities.length).padStart(2, "0")}
                            </span>
                            <span>&middot;</span>
                            <span>{activeCap.category}</span>
                          </div>

                          {filteredCapabilities.length > 1 && (
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                aria-label="Previous capability"
                                onClick={() => {
                                  const prevIdx =
                                    (activeCapIndex - 1 + filteredCapabilities.length) %
                                    filteredCapabilities.length;
                                  setActiveCapId(filteredCapabilities[prevIdx].id);
                                }}
                                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-[#06a3da] hover:border-[#06a3da] transition cursor-pointer"
                              >
                                <ArrowLeft className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                aria-label="Next capability"
                                onClick={() => {
                                  const nextIdx = (activeCapIndex + 1) % filteredCapabilities.length;
                                  setActiveCapId(filteredCapabilities[nextIdx].id);
                                }}
                                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-[#06a3da] hover:border-[#06a3da] transition cursor-pointer"
                              >
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          )}
                        </div>

                        {/* Title & Narrative */}
                        <div className="space-y-3">
                          <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                            {activeCap.title}
                          </h3>
                          <p className="text-sm sm:text-base font-medium text-[#bae6fd] leading-relaxed">
                            {activeCap.desc}
                          </p>
                          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                            {activeCap.detail}
                          </p>
                        </div>

                        {/* 2x2 Animated Deliverable Matrix */}
                        <div className="space-y-2.5">
                          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#38bdf8]">
                            What&apos;s Included &amp; Deliverables
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {activeCap.subServices.map((sub, sIdx) => (
                              <motion.div
                                key={sub.name}
                                initial={shouldReduce ? false : { opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: sIdx * 0.06, ease: EASE_OUT }}
                                className="rounded-2xl border border-white/10 bg-white/[0.06] backdrop-blur-sm p-4 hover:border-[#38bdf8]/45 hover:bg-white/[0.1] transition-all space-y-1.5"
                              >
                                <p className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                                  <CheckCircle2 className="h-4 w-4 text-[#38bdf8] shrink-0" />
                                  <span>{sub.name}</span>
                                </p>
                                <p className="text-xs text-slate-300 leading-relaxed pl-6">
                                  {sub.desc}
                                </p>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        {/* Action Bar */}
                        <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                          <Link
                            href={`/contact?tab=quote&service=${encodeURIComponent(activeCap.title)}`}
                            className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-[#06a3da]/30 transition hover:bg-[#0487b6] hover:-translate-y-0.5"
                          >
                            Discuss {activeCap.short}
                            <ArrowRight className="h-4 w-4" />
                          </Link>

                          <span className="text-xs font-semibold text-slate-300">
                            Hover or select any capability on the left
                          </span>
                        </div>
                      </div>

                      {/* Bottom Progress Bar */}
                      <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
                        <motion.div
                          className="h-full bg-gradient-to-r from-[#06a3da] to-[#38bdf8]"
                          animate={{
                            width: `${((activeCapIndex + 1) / filteredCapabilities.length) * 100}%`,
                          }}
                          transition={{ duration: 0.4, ease: EASE_OUT }}
                        />
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 4. SERVICE-SPECIFIC PROJECTS GALLERY */}
      <section
        className={`${
          content.slug === "video-ads" ? "py-12" : "py-20"
        } bg-white overflow-x-clip`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`flex flex-col md:flex-row md:items-end justify-between gap-4 ${
              content.slug === "video-ads" ? "mb-6" : "mb-12"
            }`}
          >
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#eef9ff] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
                <Layers className="h-3.5 w-3.5" />
                {content.slug === "product-design"
                  ? "UI/UX Design Deliverables"
                  : content.slug === "video-ads"
                    ? "Video Production Showcase"
                    : `${serviceEyebrow} Projects`}
              </span>
              <h2 className="text-3xl font-extrabold text-[#091e3e]">
                {content.slug === "web-developing" && "Web Development Projects"}
                {content.slug === "digital-marketing" && "Digital Marketing & SEO Projects"}
                {content.slug === "video-ads" && "Video Ads & Motion Reels"}
                {content.slug === "product-design" && "Product Design Craft & Systems"}
              </h2>
              <p className="text-sm text-slate-600 max-w-2xl">
                {content.slug === "web-developing" &&
                  "Websites and custom portals built by Atriowings across corporate, e-commerce, healthcare, and education."}
                {content.slug === "digital-marketing" &&
                  "Selected Digital Marketing & SEO campaigns delivered for client growth."}
                {content.slug === "video-ads" &&
                  "Commercial reels, brand stories, and social video ads produced for high engagement."}
                {content.slug === "product-design" &&
                  "Clean interface architectures, interactive prototypes, and developer-ready design systems."}
              </p>
            </div>

            <Link
              href={content.slug === "product-design" ? "/products" : "/portfolio"}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-[#091e3e] hover:border-[#06a3da] hover:text-[#06a3da] transition shrink-0"
            >
              {content.slug === "product-design"
                ? "Explore Our Software Products"
                : "Explore All Projects"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Web Development OR Digital Marketing Portfolio Projects */}
          {(content.slug === "web-developing" || content.slug === "digital-marketing") && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {projects.map((project, idx) => {
                const isExternal = project.projectUrl?.startsWith("http");
                const displayHost =
                  isExternal && project.projectUrl
                    ? project.projectUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")
                    : `atriowings.in/portfolio`;
                return (
                  <motion.div
                    key={project.id}
                    initial={shouldReduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: Math.min(idx * 0.08, 0.4), ease: EASE_OUT }}
                    whileHover={shouldReduce ? undefined : { y: -6 }}
                    className="group relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm hover:border-[#06a3da]/60 hover:shadow-[0_22px_50px_rgba(6,163,218,0.14)] transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {/* Browser Frame Top Bar */}
                      <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/90 px-4 py-2.5">
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                        </div>
                        <span className="truncate rounded-full border border-slate-200/80 bg-white px-3 py-0.5 text-[10px] font-semibold text-slate-500 max-w-[170px]">
                          {displayHost}
                        </span>
                        {isExternal ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-[#10b981] shrink-0">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#10b981] animate-pulse" />
                            Live
                          </span>
                        ) : (
                          <span className="rounded-full bg-[#eef9ff] px-2 py-0.5 text-[10px] font-bold text-[#06a3da] shrink-0">
                            Showcase
                          </span>
                        )}
                      </div>

                      {/* Screenshot Preview */}
                      <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091e3e]/65 via-[#091e3e]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-end translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-extrabold text-[#091e3e] shadow-lg">
                            {isExternal ? "Open Live Website" : "Explore Project"}
                            <ArrowRight className="h-3.5 w-3.5 text-[#06a3da]" />
                          </span>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-6 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center rounded-full bg-[#eef9ff] px-3 py-0.5 text-[11px] font-extrabold text-[#06a3da]">
                            {project.category.name}
                          </span>
                          {project.clientName && (
                            <span className="text-[11px] font-semibold text-slate-400">
                              {project.clientName}
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-extrabold text-[#091e3e] group-hover:text-[#06a3da] transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{project.summary}</p>
                      </div>
                    </div>

                    {/* Footer Action */}
                    <div className="px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                      {isExternal && project.projectUrl ? (
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-[#f8fcff] border border-[#06a3da]/20 px-4 py-2 text-xs font-extrabold text-[#06a3da] group-hover:bg-[#06a3da] group-hover:text-white group-hover:border-[#06a3da] transition-all duration-300"
                        >
                          View Project
                          <ExternalLink className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      ) : (
                        <Link
                          href={project.projectUrl || "/portfolio"}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#f8fcff] border border-[#06a3da]/20 px-4 py-2 text-xs font-extrabold text-[#06a3da] group-hover:bg-[#06a3da] group-hover:text-white group-hover:border-[#06a3da] transition-all duration-300"
                        >
                          View Project
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                      )}
                      <span className="text-[11px] font-bold text-slate-400 group-hover:text-[#091e3e] transition-colors">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Animated Bottom Accent Bar */}
                    <span className="pointer-events-none absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-[#06a3da] via-[#38bdf8] to-[#091e3e] transition-all duration-500 group-hover:w-full" />
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Product Design UI/UX Deliverables Showcase */}
          {content.slug === "product-design" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {[
                  {
                    tag: "Design Architecture",
                    title: "Scalable Design Systems",
                    desc: "Tokenized color, typography, table, form, and dashboard components structured for consistent multi-screen product growth.",
                    imageUrl: "/img/Services/Productimgdesignimg2.webp",
                    bullets: [
                      "Typography & accessible contrast tokens",
                      "Component variants & interactive states",
                      "Tailwind-ready spacing & grid rules",
                    ],
                  },
                  {
                    tag: "Interactive Prototypes",
                    title: "Clickable Figma Flows",
                    desc: "High-fidelity user journeys and counter workflows validated early before committing engineering effort.",
                    imageUrl: "/img/Services/product2.webp",
                    bullets: [
                      "Desktop, POS & mobile responsive views",
                      "Edge cases, empty & validation states",
                      "Shareable stakeholder review prototypes",
                    ],
                  },
                  {
                    tag: "Developer Hand-Off",
                    title: "Production-Ready Specs",
                    desc: "Clean auto-layout frames, exported vector icons, and clear visual specs ready for rapid frontend builds.",
                    imageUrl: "/img/Services/product-development-3d.png",
                    bullets: [
                      "Organized Figma frames & naming rules",
                      "Optimized SVG icon & asset bundles",
                      "Design QA walkthroughs with developers",
                    ],
                  },
                ].map((deliverable, idx) => (
                  <motion.div
                    key={deliverable.title}
                    initial={shouldReduce ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_OUT }}
                    className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm hover:border-[#06a3da]/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                        <img
                          src={deliverable.imageUrl}
                          alt={deliverable.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                        <span className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-[11px] font-extrabold text-[#091e3e] shadow-sm">
                          {deliverable.tag}
                        </span>
                      </div>

                      <div className="p-6 space-y-3">
                        <h3 className="text-xl font-extrabold text-[#091e3e] group-hover:text-[#06a3da] transition-colors">
                          {deliverable.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {deliverable.desc}
                        </p>
                        <ul className="space-y-1.5 pt-1">
                          {deliverable.bullets.map((b) => (
                            <li
                              key={b}
                              className="flex items-start gap-2 text-xs font-semibold text-slate-700"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#06a3da] shrink-0 mt-0.5" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-3 border-t border-slate-100">
                      <Link
                        href="/contact?tab=quote&service=Product+Design"
                        className="inline-flex items-center gap-2 text-xs font-extrabold text-[#06a3da] hover:underline"
                      >
                        Discuss UI/UX Design
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="rounded-3xl border border-[#06a3da]/25 bg-gradient-to-r from-[#091e3e] to-[#0c2d5c] p-6 sm:p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1.5 max-w-2xl">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#38bdf8]">
                    Dedicated Software Products
                  </p>
                  <h3 className="text-xl sm:text-2xl font-extrabold">
                    Looking for Our Ready Business Software Products?
                  </h3>
                  <p className="text-sm text-slate-300">
                    Explore Textile Billing, Retail POS, Pharmacy, ERP, Inventory, HRMS, HMS, Temple, Franchise &amp; Academy software products on our dedicated Products page.
                  </p>
                </div>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#06a3da]/30 hover:bg-[#0487b6] transition shrink-0"
                >
                  Visit Products Page
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          )}

          {/* Video Ads & Editing Projects (Auto-Rotating 3D Card Deck) */}
          {content.slug === "video-ads" && (
            <VideoCarouselDeck videos={VIDEO_ADS_SHOWCASE} />
          )}
        </div>
      </section>

      {/* 5. INTERACTIVE TOOLKIT / TECHNOLOGIES */}
      <section className="py-20 bg-slate-50 border-y border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="text-center max-w-3xl mx-auto space-y-3 mb-10"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-slate-200 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
              <Cpu className="h-3.5 w-3.5" />
              {content.toolkitEyebrow}
            </span>
            <h2 className="text-3xl font-extrabold text-[#091e3e]">{content.toolkitHeading}</h2>
            <p className="text-sm sm:text-base text-slate-600">{content.toolkitSubtitle}</p>
          </motion.div>

          {content.toolkitCategories.length > 1 && (
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              <button
                type="button"
                onClick={() => setSelectedToolkitCat("All")}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                  selectedToolkitCat === "All"
                    ? "bg-[#06a3da] text-white"
                    : "bg-white border border-slate-200 text-slate-600 hover:border-[#06a3da]"
                }`}
              >
                All Tools
              </button>
              {content.toolkitCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedToolkitCat(cat.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
                    selectedToolkitCat === cat.id
                      ? "bg-[#06a3da] text-white"
                      : "bg-white border border-slate-200 text-slate-600 hover:border-[#06a3da]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          )}

          {visibleToolkitCategories.length === 1 && visibleToolkitCategories[0] ? (
            <div className="flex flex-wrap justify-center gap-5">
              {visibleToolkitCategories[0].tools.map((tool, tIdx) => (
                <motion.div
                  key={tool.name}
                  initial={shouldReduce ? false : { opacity: 0, y: 18, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: Math.min(tIdx * 0.06, 0.3), ease: EASE_OUT }}
                  whileHover={shouldReduce ? undefined : { y: -4 }}
                  className="group w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.85rem)] rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-[#06a3da]/60 hover:shadow-lg hover:shadow-[#06a3da]/10 transition-all duration-300 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#eef9ff] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#06a3da]">
                      {visibleToolkitCategories[0].label}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-[#091e3e] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#eef9ff] group-hover:text-[#06a3da]">
                      <Cpu className="h-4 w-4" />
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#091e3e] group-hover:text-[#06a3da] transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{tool.usage}</p>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
              {visibleToolkitCategories.map((group, gIdx) => (
                <motion.div
                  key={group.id}
                  layout
                  initial={shouldReduce ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: Math.min(gIdx * 0.06, 0.3), ease: EASE_OUT }}
                  whileHover={shouldReduce ? undefined : { y: -3 }}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-[#06a3da]/50 hover:shadow-md transition-all duration-300 space-y-4"
                >
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#06a3da]">
                    {group.label}
                  </h3>
                  <ul className="space-y-3">
                    {group.tools.map((tool) => (
                      <li
                        key={tool.name}
                        className="rounded-xl border border-slate-100 bg-slate-50/70 p-3 hover:border-[#06a3da]/40 hover:bg-[#f0f9ff]/60 transition"
                      >
                        <p className="text-sm font-extrabold text-[#091e3e]">{tool.name}</p>
                        <p className="text-xs text-slate-600 mt-0.5">{tool.usage}</p>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. SCROLL-ACTIVATED PROCESS TIMELINE (Clean Number Highlight, No Card Box) */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="text-center max-w-3xl mx-auto space-y-3 mb-14"
          >
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
              <span className="h-0.5 w-5 bg-[#06a3da]" />
              {content.processEyebrow}
              <span className="h-0.5 w-5 bg-[#06a3da]" />
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#091e3e]">
              {content.processHeading}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">{content.processSubtitle}</p>
          </motion.div>

          <div
            ref={processRef}
            className="relative"
            onMouseEnter={() => setIsProcessPaused(true)}
            onMouseLeave={() => setIsProcessPaused(false)}
          >
            {/* Scroll-filling progress track on desktop for single-row timelines */}
            {content.processSteps.length <= 4 && (
              <div className="hidden lg:block absolute top-5 left-8 right-8 h-0.5 rounded-full bg-slate-200 overflow-hidden">
                <motion.div
                  style={shouldReduce ? { width: "100%" } : { width: lineWidth }}
                  className="h-full rounded-full bg-gradient-to-r from-[#06a3da] via-[#38bdf8] to-[#091e3e]"
                />
              </div>
            )}

            <div
              className={`grid grid-cols-1 sm:grid-cols-2 gap-8 ${
                content.processSteps.length <= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
              }`}
            >
              {content.processSteps.map((step, idx) => {
                const isActive = idx === activeProcessStep;
                const isDone = idx < activeProcessStep;
                return (
                  <motion.button
                    key={step.num}
                    type="button"
                    onClick={() => setActiveProcessStep(idx)}
                    onMouseEnter={() => setActiveProcessStep(idx)}
                    initial={shouldReduce ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: Math.min(idx * 0.08, 0.35), ease: EASE_OUT }}
                    className="group relative flex flex-col items-start text-left cursor-pointer"
                  >
                    <div className="relative z-10 mb-4 flex items-center justify-center">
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
                        transition={{ type: "spring", stiffness: 360, damping: 24 }}
                        className={`relative flex h-10 w-10 items-center justify-center rounded-xl text-xs font-extrabold transition-colors duration-300 ${
                          isActive
                            ? "bg-gradient-to-br from-[#06a3da] to-[#0284c7] text-white shadow-md shadow-[#06a3da]/35"
                            : isDone
                              ? "bg-[#06a3da] text-white shadow-sm"
                              : "border border-slate-200 bg-white text-[#091e3e] group-hover:border-[#06a3da]"
                        }`}
                      >
                        {step.num}
                      </motion.div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="inline-block rounded-full bg-[#eef9ff] px-2.5 py-0.5 text-[11px] font-bold text-[#06a3da]">
                        {step.badge}
                      </span>
                      <h3 className="text-lg font-extrabold text-[#091e3e]">{step.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE ATRIOWINGS */}
      <section className="py-20 bg-[#eef9ff]/60 border-y border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={shouldReduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="text-center max-w-3xl mx-auto space-y-3 mb-12"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#06a3da]/20 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
              <Sparkles className="h-3.5 w-3.5" />
              {content.advantagesEyebrow}
            </span>
            <h2 className="text-3xl font-extrabold text-[#091e3e]">{content.advantagesHeading}</h2>
            <p className="text-sm sm:text-base text-slate-600">{content.advantagesSubtitle}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.advantages.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={shouldReduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.3), ease: EASE_OUT }}
                whileHover={shouldReduce ? undefined : { y: -4 }}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-[#06a3da]/50 hover:shadow-md transition-all duration-300 space-y-2.5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eef9ff] text-[#06a3da] transition-transform duration-300 group-hover:scale-110">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-extrabold text-[#091e3e]">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. LET'S TALK CTA BANNER */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#091e3e] via-[#0e366b] to-[#06a3da] p-8 sm:p-12 text-white shadow-2xl">
            <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#38bdf8]/20 blur-3xl" />
            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]">
                  {content.ctaEyebrow}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold">{content.ctaHeading}</h2>
                <p className="text-sm sm:text-base text-slate-200">{content.ctaDescription}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href={`/contact?tab=quote&service=${encodeURIComponent(serviceEyebrow)}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-[#091e3e] shadow-lg transition hover:bg-[#eef9ff] hover:-translate-y-0.5"
                >
                  {content.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
