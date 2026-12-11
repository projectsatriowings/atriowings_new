"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  Film,
  Layers,
  Megaphone,
  PenTool,
  Sparkles,
} from "lucide-react";
import { RevealSection } from "@/components/motion/MotionPrimitives";
import { HOME_DIGITAL_SERVICES } from "@/data/homeShowcaseData";

const SERVICE_ICONS: Record<string, typeof Code2> = {
  "digital-marketing": Megaphone,
  "web-developing": Code2,
  "video-ads": Film,
  "product-design": PenTool,
};

const COMPACT_TAB_LABELS: Record<string, string> = {
  "digital-marketing": "Meta Ads",
  "web-developing": "Web Dev",
  "video-ads": "Video Ads",
  "product-design": "Product Design",
};

export default function ServicesBentoSection({
  publishedSlugs,
}: {
  publishedSlugs: string[];
}) {
  const shouldReduce = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const services = HOME_DIGITAL_SERVICES;
  const total = services.length;
  const safeActive = ((activeIdx % total) + total) % total;

  const slugSet = new Set(publishedSlugs);
  const getHref = (slug: string) => (slugSet.has(slug) ? `/services/${slug}` : "/services");

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Auto-rotate through all 4 digital service cards one by one (pauses while hovering)
  useEffect(() => {
    if (isHovered || total <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 2800);
    return () => clearInterval(timer);
  }, [isHovered, total]);

  const goPrev = () => setActiveIdx((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIdx((prev) => (prev + 1) % total);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setIsHovered(true);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;
    setIsHovered(false);
    if (startX === null || endX === null) return;
    const diff = startX - endX;
    if (Math.abs(diff) > 36) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  const getOffset = (idx: number) => {
    let diff = idx - safeActive;
    if (diff > total / 2) diff -= total;
    if (diff <= -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="services"
      className="relative isolate z-0 py-20 lg:py-28 bg-[radial-gradient(ellipse_at_top,#e2f2ff_0%,#f3f9ff_50%,#ffffff_100%)] overflow-x-clip scroll-mt-20"
    >
      {/* Subtle Ambient Blue & Cyan Studio Glow */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[440px] w-[620px] rounded-full bg-gradient-to-r from-[#06a3da]/15 via-[#38bdf8]/20 to-[#091e3e]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <RevealSection className="text-center max-w-3xl mx-auto space-y-4 mb-10 lg:mb-12">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#06a3da]" />
            <span className="inline-flex items-center gap-2 rounded-full border border-[#06a3da]/25 bg-white/95 px-4 py-1 text-[11px] font-extrabold uppercase tracking-widest text-[#06a3da] shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#06a3da] animate-pulse" />
              WHAT WE DO
            </span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#06a3da]" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-[#091e3e] leading-[1.14] tracking-tight">
            Digital Solutions That{" "}
            <span className="text-[#06a3da]">Drive Your Business Forward.</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            From digital marketing to innovative product experiences, we help businesses grow through creative strategies and modern technology.
          </p>
        </RevealSection>

        {/* 3D Fanned Rotating Card Deck Stage */}
        <div
          className="relative select-none"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="relative mx-auto h-[495px] sm:h-[565px] md:h-[600px] w-full max-w-6xl overflow-visible flex items-center justify-center">
            {services.map((svc, idx) => {
              const offset = getOffset(idx);
              const abs = Math.abs(offset);
              const isCenter = offset === 0;
              const Icon = SERVICE_ICONS[svc.slug] ?? Layers;
              const targetHref = getHref(svc.slug);

              // Symmetrical 3D Coverflow positions: large front center (0), smaller tilted wings (±1), deeper back (2)
              const stepX = isCompact ? 68 : 275;
              const translateX =
                offset === 0
                  ? 0
                  : abs === 1
                    ? Math.sign(offset) * stepX
                    : 0;
              const translateY = isCenter ? 0 : abs === 1 ? 18 : 30;
              const scale = isCenter ? 1 : abs === 1 ? (isCompact ? 0.78 : 0.80) : 0.66;
              const rotateZ = isCenter ? 0 : abs === 1 ? offset * (isCompact ? 4.5 : 5.4) : 0;
              const opacity = isCenter ? 1 : abs === 1 ? 0.90 : 0.40;
              const zIndex = isCenter ? 30 : abs === 1 ? 20 : 10;

              return (
                <motion.div
                  key={svc.slug}
                  initial={false}
                  animate={{
                    x: translateX,
                    y: translateY,
                    scale,
                    rotate: rotateZ,
                    opacity,
                  }}
                  transition={
                    shouldReduce
                      ? { duration: 0.25 }
                      : { type: "spring", stiffness: 220, damping: 24 }
                  }
                  style={{ zIndex }}
                  onClick={() => {
                    if (!isCenter) setActiveIdx(idx);
                  }}
                  className={`absolute w-[290px] sm:w-[400px] md:w-[465px] rounded-[30px] border-4 border-white bg-white p-3.5 sm:p-5 pb-6 shadow-2xl transition-shadow ${
                    isCenter
                      ? "shadow-[#091e3e]/25 ring-2 ring-[#06a3da]/35"
                      : "cursor-pointer shadow-slate-900/12 hover:brightness-[1.02]"
                  }`}
                >
                  {/* Large Visual Illustration Window */}
                  <div className="relative h-[215px] sm:h-[265px] md:h-[295px] overflow-hidden rounded-[22px] bg-gradient-to-b from-[#eef7ff] via-[#f6fbff] to-white border border-[#bae6fd]/60 flex items-center justify-center p-4">
                    <img
                      src={svc.imageUrl}
                      alt={svc.title}
                      className={`h-full w-full object-contain drop-shadow-[0_14px_24px_rgba(9,30,62,0.16)] transition-transform duration-500 ${
                        isCenter ? "scale-100" : "scale-95"
                      }`}
                    />

                    {/* Subtle Floating Service Badge */}
                    <span
                      className={`absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-extrabold shadow-xs ${
                        svc.featured
                          ? "bg-[#091e3e] text-[#38bdf8]"
                          : "bg-white/95 text-[#091e3e] border border-[#bae6fd]/70"
                      }`}
                    >
                      <Icon className="h-3 w-3 text-[#06a3da]" />
                      {svc.featured ? "Featured" : svc.badge}
                    </span>

                    {svc.featured && isCenter && (
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#06a3da] px-2.5 py-0.5 text-[10px] font-bold text-white shadow">
                        <Sparkles className="h-2.5 w-2.5" />
                        Top Priority
                      </span>
                    )}
                  </div>

                  {/* Centered Card Editorial Details (matching Polaroid deck style) */}
                  <div className="pt-4 sm:pt-5 px-2 text-center space-y-2">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#091e3e] leading-snug">
                      {svc.title}
                    </h3>

                    <p
                      className={`text-xs sm:text-sm font-bold text-[#06a3da] transition-opacity duration-300 ${
                        isCenter ? "opacity-100" : "opacity-60"
                      }`}
                    >
                      {svc.badge}
                    </p>

                    <p
                      className={`text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2 transition-opacity duration-300 ${
                        isCenter ? "opacity-100" : "opacity-0 select-none"
                      }`}
                    >
                      {svc.description}
                    </p>

                    <div
                      className={`pt-2 flex justify-center transition-opacity duration-300 ${
                        isCenter ? "opacity-100" : "opacity-0 pointer-events-none"
                      }`}
                    >
                      <Link
                        href={targetHref}
                        className={`group/btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md transition ${
                          svc.featured
                            ? "bg-[#06a3da] shadow-[#06a3da]/30 hover:bg-[#0487b6]"
                            : "bg-[#091e3e] shadow-[#091e3e]/20 hover:bg-[#06a3da]"
                        }`}
                      >
                        <span>Explore Service</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Interactive Deck Controls + Service Selector Pills */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous digital service"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#091e3e] shadow-xs hover:border-[#06a3da] hover:bg-[#06a3da] hover:text-white transition cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {services.map((svc, idx) => {
                const isSelected = idx === safeActive;
                return (
                  <button
                    key={svc.slug}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                      isSelected
                        ? "bg-[#091e3e] text-white shadow-sm shadow-[#091e3e]/20"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-[#06a3da]/50 hover:text-[#06a3da]"
                    }`}
                  >
                    {COMPACT_TAB_LABELS[svc.slug] ?? svc.title}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next digital service"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#091e3e] text-white shadow-sm hover:bg-[#06a3da] transition cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
