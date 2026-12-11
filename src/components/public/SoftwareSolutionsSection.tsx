"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Boxes,
  Building2,
  Cloud,
  CloudUpload,
  Code2,
  Cog,
  GraduationCap,
  HeartPulse,
  Layers,
  Network,
  Receipt,
  Rocket,
  ShoppingCart,
  Store,
  Users,
} from "lucide-react";
import { RevealSection } from "@/components/motion/MotionPrimitives";
import {
  HOME_SOFTWARE_CATEGORIES,
  type HomeSoftwareCategory,
} from "@/data/homeShowcaseData";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const SOLUTION_ICONS: Record<string, typeof Layers> = {
  "billing-pos": ShoppingCart,
  "erp-solutions": Network,
  "inventory-management": Boxes,
  "hrms-software": Users,
  "hms-hospital": HeartPulse,
  "temple-management": Building2,
  "business-growth-association": Rocket,
  "academy-management": GraduationCap,
  "franchise-management": Store,
  "custom-software": Code2,
};

const COMPACT_CARD_TITLES: Record<string, string> = {
  "billing-pos": "Billing & POS Software",
  "erp-solutions": "ERP Solutions",
  "inventory-management": "Inventory Management",
  "hrms-software": "HRMS Software",
  "hms-hospital": "HMS Software",
  "temple-management": "Temple Management",
  "business-growth-association": "Business Growth Association",
  "academy-management": "Academy Management",
  "franchise-management": "Franchise Management",
  "custom-software": "Custom Software Development",
};

function OrbitalMiniCard({
  item,
  isActive,
  isHovered,
  onActivate,
  onLeave,
  delay = 0,
  shouldReduce,
  compact = false,
}: {
  item: HomeSoftwareCategory;
  isActive: boolean;
  isHovered: boolean;
  onActivate: () => void;
  onLeave: () => void;
  delay?: number;
  shouldReduce: boolean | null;
  compact?: boolean;
}) {
  const Icon = SOLUTION_ICONS[item.id] ?? Receipt;
  const displayTitle = COMPACT_CARD_TITLES[item.id] ?? item.name;
  const targetHref = "/products#products";

  return (
    <motion.div
      initial={shouldReduce ? false : { opacity: 0, y: 18, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: EASE_OUT }}
      whileHover={shouldReduce ? undefined : { y: -4, scale: 1.015 }}
      onMouseEnter={onActivate}
      onMouseLeave={onLeave}
      onFocus={onActivate}
      className="relative"
    >
      <Link
        href={targetHref}
        aria-label={`Explore ${item.name}`}
        className={`group relative block overflow-hidden rounded-2xl border backdrop-blur-xl transition-all duration-300 ${
          compact ? "p-2.5" : "p-3"
        } ${
          isHovered || isActive
            ? "border-[#06a3da] bg-white/95 shadow-[0_20px_44px_-12px_rgba(6,163,218,0.42)] ring-2 ring-[#38bdf8]/40"
            : "border-white/95 bg-white/82 shadow-[0_14px_34px_-12px_rgba(6,163,218,0.22)] hover:border-[#38bdf8]/70 hover:bg-white/95"
        }`}
      >
        {/* Subtle Glowing Cyan Corner Sweep on Hover/Active */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 ${
            isHovered || isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          } shadow-[inset_0_0_24px_rgba(56,189,248,0.16)]`}
        />

        {/* Header Row: Icon Badge + Compact Title + Arrow Pill */}
        <div className="relative z-10 flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <motion.span
              animate={
                shouldReduce
                  ? undefined
                  : isHovered
                    ? { scale: 1.08, rotate: -6 }
                    : { scale: 1, rotate: 0 }
              }
              transition={{ duration: 0.25, ease: EASE_OUT }}
              className={`flex shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                compact ? "h-8 w-8" : "h-9 w-9"
              } ${
                isHovered || isActive
                  ? "bg-gradient-to-br from-[#06a3da] to-[#0284c7] text-white shadow-md shadow-[#06a3da]/30"
                  : "bg-[#eaf5ff] text-[#0284c7] group-hover:bg-gradient-to-br group-hover:from-[#06a3da] group-hover:to-[#0284c7] group-hover:text-white"
              }`}
            >
              <Icon className={compact ? "h-4 w-4" : "h-4.5 w-4.5"} />
            </motion.span>

            <h3
              className={`font-extrabold leading-snug text-[#091e3e] transition-colors group-hover:text-[#0284c7] ${
                compact ? "text-[12px]" : "text-[13px]"
              }`}
            >
              {displayTitle}
            </h3>
          </div>

          <span
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
              isHovered || isActive
                ? "border-[#06a3da] bg-[#06a3da] text-white"
                : "border-[#bae6fd] bg-white text-[#091e3e] group-hover:border-[#06a3da] group-hover:bg-[#06a3da] group-hover:text-white"
            }`}
          >
            <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>

        {/* Clean Software Preview Thumbnail */}
        <div className="relative aspect-[16/8.6] overflow-hidden rounded-xl border border-[#bae6fd]/70 bg-[#eef7ff]">
          <img
            src={item.imageUrl}
            alt={item.name}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          />
          {item.id === "custom-software" && (
            <span className="absolute bottom-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-[#06a3da] to-[#0284c7] text-white shadow-md">
              <Code2 className="h-3.5 w-3.5" />
            </span>
          )}
        </div>
      </Link>
    </motion.div>
  );
}

function CenterLaptopShowcase({
  activeItem,
  shouldReduce,
}: {
  activeItem: HomeSoftwareCategory;
  shouldReduce: boolean | null;
}) {
  return (
    <div className="relative mx-auto w-full max-w-[600px] px-10 sm:px-12 pt-11 pb-3">
      {/* Radial Glowing Mist Behind Laptop */}
      <motion.div
        aria-hidden="true"
        animate={
          shouldReduce ? undefined : { scale: [1, 1.08, 1], opacity: [0.55, 0.85, 0.55] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-96 rounded-full bg-[#38bdf8]/35 blur-3xl"
      />

      {/* Orbiting Floating Rotating 3D Tech Badges Outside Laptop Bezel (zero overlap) */}
      <motion.div
        aria-hidden="true"
        animate={shouldReduce ? undefined : { y: [0, -6, 0], rotate: [0, 360] }}
        transition={
          shouldReduce
            ? undefined
            : {
                y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 10, repeat: Infinity, ease: "linear" },
              }
        }
        className="hidden sm:flex absolute top-0 left-12 z-20 h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#38bdf8] to-[#0284c7] text-white shadow-lg shadow-[#06a3da]/40 border border-white/50"
      >
        <Code2 className="h-5 w-5" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={shouldReduce ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="hidden sm:flex absolute -top-1 left-[46%] z-20 h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#bae6fd] to-[#38bdf8] text-white shadow-lg shadow-[#38bdf8]/35 border border-white/60"
      >
        <CloudUpload className="h-5 w-5" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={shouldReduce ? undefined : { y: [0, 5, 0], rotate: [0, -360] }}
        transition={
          shouldReduce
            ? undefined
            : {
                y: { duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 0.7 },
                rotate: { duration: 16, repeat: Infinity, ease: "linear" },
              }
        }
        className="hidden sm:flex absolute top-0 right-12 z-20 h-11 w-11 items-center justify-center rounded-2xl bg-white/95 text-[#06a3da] shadow-lg shadow-[#06a3da]/25 border border-[#bae6fd]"
      >
        <Cloud className="h-5 w-5" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={shouldReduce ? undefined : { y: [0, -5, 0], rotate: [0, 360] }}
        transition={
          shouldReduce
            ? undefined
            : {
                y: { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 },
                rotate: { duration: 12, repeat: Infinity, ease: "linear" },
              }
        }
        className="hidden sm:flex absolute bottom-20 left-0 z-20 h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#06a3da] text-white shadow-lg shadow-[#06a3da]/35 border border-white/40"
      >
        <Cog className="h-5 w-5" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={shouldReduce ? undefined : { y: [0, 5, 0], rotate: [0, -360] }}
        transition={
          shouldReduce
            ? undefined
            : {
                y: { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
                rotate: { duration: 11, repeat: Infinity, ease: "linear" },
              }
        }
        className="hidden sm:flex absolute bottom-20 right-0 z-20 h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#38bdf8] to-[#0284c7] text-white shadow-lg shadow-[#06a3da]/40 border border-white/50"
      >
        <Cog className="h-5 w-5" />
      </motion.div>

      {/* Main Laptop Mockup Frame */}
      <motion.div
        animate={shouldReduce ? undefined : { y: [0, -4, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10"
      >
        <div className="mx-auto w-full overflow-hidden rounded-t-2xl border-[5px] border-[#0f2447] bg-[#091e3e] shadow-[0_24px_60px_-15px_rgba(9,30,62,0.45)]">
          {/* Laptop Bezel Camera & Atriowings Status Header */}
          <div className="flex items-center justify-between bg-[#06142b] px-3.5 py-2 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#38bdf8]" />
              <span className="text-[11px] font-extrabold tracking-wide text-white">
                Atriowings
              </span>
            </div>
            <span className="rounded-full bg-[#06a3da]/20 px-2 py-0.5 text-[10px] font-bold text-[#38bdf8] truncate max-w-[170px]">
              {activeItem.category}
            </span>
          </div>

          {/* Live Switching Software Interface Screen */}
          <div className="relative aspect-[16/10] bg-gradient-to-br from-[#eef7ff] to-white overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={shouldReduce ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduce ? undefined : { opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.28, ease: EASE_OUT }}
                className="relative h-full w-full"
              >
                <img
                  src={activeItem.imageUrl}
                  alt={activeItem.name}
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#091e3e]/95 via-[#091e3e]/55 to-transparent" />
                <div className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-3 text-white">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]">
                      Featured Suite #{activeItem.num}
                    </p>
                    <p className="text-sm sm:text-base font-extrabold truncate">
                      {activeItem.name}
                    </p>
                  </div>
                  <Link
                    href="/products#products"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#06a3da] px-3.5 py-2 text-xs font-bold text-white shadow-md hover:bg-[#0284c7] transition"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Sleek Brushed Metal Laptop Base Lip */}
        <div className="mx-auto h-4 w-[102%] -ml-[1%] rounded-b-2xl bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 shadow-lg flex items-center justify-center">
          <span className="h-1 w-16 rounded-full bg-slate-500/40" />
        </div>
      </motion.div>

      {/* Luminous 3D-Style Circular Cyan Studio Pedestal Floor Platform */}
      <div className="relative -mt-1 mx-auto w-[94%]">
        <div className="h-11 w-full rounded-[100%] border border-white/90 bg-gradient-to-b from-[#e0f2fe] via-[#bae6fd] to-[#7dd3fc]/85 shadow-[0_18px_46px_rgba(6,163,218,0.4)]" />
        <div className="mx-auto -mt-3 h-5 w-[84%] rounded-[100%] bg-[#38bdf8]/30 blur-md" />
      </div>
    </div>
  );
}

export default function SoftwareSolutionsSection() {
  const shouldReduce = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(HOME_SOFTWARE_CATEGORIES[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const items = HOME_SOFTWARE_CATEGORIES;
  const activeItem = items.find((i) => i.id === (hoveredId ?? activeId)) ?? items[0];

  // Auto-cycle highlighted software card & laptop screen cleanly (pauses on hover)
  useEffect(() => {
    if (shouldReduce || hoveredId !== null) return;
    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = items.findIndex((item) => item.id === prev);
        const nextIdx = idx === -1 ? 0 : (idx + 1) % items.length;
        return items[nextIdx].id;
      });
    }, 3200);
    return () => clearInterval(timer);
  }, [shouldReduce, hoveredId, items]);

  const activate = (id: string) => {
    setHoveredId(id);
    setActiveId(id);
  };

  // Uniform 10-card studio framing: 3 Left + Large Center Laptop + 3 Right + 4 Uniform Bottom Cards
  const leftStack = [items[0], items[1], items[2]]; // Billing & POS, ERP Solutions, Inventory Management
  const rightStack = [items[4], items[5], items[6]]; // HMS, Temple Management, Business Growth Association
  const bottomRow = [items[3], items[7], items[8], items[9]]; // HRMS, Academy Management, Franchise Management, Custom Software

  return (
    <section
      id="software-solutions"
      className="relative isolate z-0 py-16 lg:py-24 bg-[radial-gradient(ellipse_at_top,#dbeeff_0%,#eef7ff_52%,#dbeeff_100%)] overflow-x-clip scroll-mt-20"
    >
      {/* Orbital Halo Arcs & Floating Glassy Cyan Decorative Cubes */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <motion.div
          animate={
            shouldReduce ? undefined : { scale: [1, 1.07, 1], opacity: [0.5, 0.78, 0.5] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[560px] w-[560px] rounded-full bg-[#38bdf8]/22 blur-[100px]"
        />

        <svg
          className="hidden lg:block absolute inset-0 h-full w-full opacity-70"
          viewBox="0 0 1400 840"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <ellipse
            cx="700"
            cy="430"
            rx="560"
            ry="320"
            stroke="url(#softOrbitOuter)"
            strokeWidth="1.6"
          />
          <motion.ellipse
            cx="700"
            cy="430"
            rx="400"
            ry="230"
            stroke="url(#softOrbitInner)"
            strokeWidth="1.2"
            strokeDasharray="6 6"
            animate={shouldReduce ? undefined : { strokeDashoffset: [0, -48] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
          />
          <defs>
            <linearGradient
              id="softOrbitOuter"
              x1="140"
              y1="430"
              x2="1260"
              y2="430"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient
              id="softOrbitInner"
              x1="300"
              y1="430"
              x2="1100"
              y2="430"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#06a3da" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>

        {/* Floating Corner 3D Glassy Blue Cubes */}
        <motion.div
          animate={shouldReduce ? undefined : { y: [0, -10, 0], rotate: [10, 20, 10] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="hidden xl:block absolute top-14 left-12 h-11 w-11 rounded-xl bg-gradient-to-br from-[#60a5fa]/75 to-[#06a3da]/80 shadow-xl shadow-[#06a3da]/20 border border-white/50 backdrop-blur-sm"
        />
        <motion.div
          animate={shouldReduce ? undefined : { y: [0, 10, 0], rotate: [-12, -22, -12] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
          className="hidden xl:block absolute top-14 right-14 h-12 w-12 rounded-xl bg-gradient-to-br from-[#7dd3fc]/80 to-[#0284c7]/80 shadow-xl shadow-[#06a3da]/20 border border-white/50 backdrop-blur-sm"
        />
        <motion.div
          animate={shouldReduce ? undefined : { y: [0, -8, 0], rotate: [8, 16, 8] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
          className="hidden xl:block absolute bottom-10 left-8 h-9 w-9 rounded-xl bg-gradient-to-br from-[#93c5fd]/70 to-[#38bdf8]/75 shadow-lg border border-white/40"
        />
      </div>

      <div
        className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8"
        onMouseLeave={() => setHoveredId(null)}
      >
        {/* Centered Header (matching exact visual reference) */}
        <RevealSection className="text-center max-w-3xl mx-auto space-y-3 mb-10 lg:mb-12">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-10 bg-[#06a3da]/50" />
            <span className="text-xs sm:text-sm font-extrabold tracking-wide text-[#0284c7]">
              Our Software Solutions
            </span>
            <span className="h-px w-10 bg-[#06a3da]/50" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[2.7rem] font-extrabold text-[#091e3e] leading-[1.15] tracking-tight">
            Powering Businesses with <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-[#091e3e] via-[#0284c7] to-[#06a3da] bg-clip-text text-transparent">
              Intelligent Software Solutions.
            </span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
            Smart software built for businesses across industries.
          </p>

          <div className="pt-1 flex justify-center">
            <Link
              href="/products"
              className="group/cta inline-flex items-center gap-2 rounded-full bg-[#06a3da] px-5 py-2 text-xs sm:text-sm font-bold text-white shadow-md shadow-[#06a3da]/30 hover:bg-[#0487b6] transition"
            >
              <span>Explore Product Engineering</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-1" />
            </Link>
          </div>
        </RevealSection>

        {/* DESKTOP (>= 1280px) EXACT 10-CARD ORBITAL STUDIO STAGE */}
        <div className="hidden xl:block">
          <div className="grid grid-cols-12 gap-5 items-center">
            {/* LEFT OUTER STACK (Billing & POS, ERP Solutions, Inventory Management) */}
            <div className="col-span-3 space-y-4">
              {leftStack.map((item, i) => (
                <OrbitalMiniCard
                  key={item.id}
                  item={item}
                  compact
                  isActive={activeItem.id === item.id}
                  isHovered={hoveredId === item.id}
                  onActivate={() => activate(item.id)}
                  onLeave={() => setHoveredId(null)}
                  delay={i * 0.06}
                  shouldReduce={shouldReduce}
                />
              ))}
            </div>

            {/* CENTER STAGE (Large Prominent Glowing Laptop Pedestal) */}
            <div className="col-span-6 flex items-center justify-center">
              <CenterLaptopShowcase
                activeItem={activeItem}
                shouldReduce={shouldReduce}
              />
            </div>

            {/* RIGHT OUTER STACK (HMS Software, Temple Management, Business Growth Association) */}
            <div className="col-span-3 space-y-4">
              {rightStack.map((item, i) => (
                <OrbitalMiniCard
                  key={item.id}
                  item={item}
                  compact
                  isActive={activeItem.id === item.id}
                  isHovered={hoveredId === item.id}
                  onActivate={() => activate(item.id)}
                  onLeave={() => setHoveredId(null)}
                  delay={0.08 + i * 0.06}
                  shouldReduce={shouldReduce}
                />
              ))}
            </div>
          </div>

          {/* BOTTOM UNIFORM 4-CARD ROW (HRMS, Academy Management, Franchise Management, Custom Software) */}
          <div className="mt-5 grid grid-cols-4 gap-5">
            {bottomRow.map((item, i) => (
              <OrbitalMiniCard
                key={item.id}
                item={item}
                compact
                isActive={activeItem.id === item.id}
                isHovered={hoveredId === item.id}
                onActivate={() => activate(item.id)}
                onLeave={() => setHoveredId(null)}
                delay={0.18 + i * 0.06}
                shouldReduce={shouldReduce}
              />
            ))}
          </div>
        </div>

        {/* RESPONSIVE MOBILE / TABLET / SMALL-LAPTOP (< 1280px) LAYOUT */}
        <div className="xl:hidden space-y-8">
          <CenterLaptopShowcase
            activeItem={activeItem}
            shouldReduce={shouldReduce}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item, idx) => (
              <OrbitalMiniCard
                key={item.id}
                item={item}
                isActive={activeItem.id === item.id}
                isHovered={hoveredId === item.id}
                onActivate={() => activate(item.id)}
                onLeave={() => setHoveredId(null)}
                delay={Math.min(idx * 0.04, 0.2)}
                shouldReduce={shouldReduce}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
