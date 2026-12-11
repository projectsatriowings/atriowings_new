"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Boxes,
  Building2,
  CheckCircle2,
  Code2,
  Eye,
  GraduationCap,
  HeartPulse,
  Layers,
  Network,
  Receipt,
  Rocket,
  Search,
  Sparkles,
  Store,
  Users,
  X,
} from "lucide-react";
import { RevealSection } from "@/components/motion/MotionPrimitives";
import {
  ATRIOWINGS_PRODUCTS,
  PRODUCT_ENGINEERING_PILLARS,
  PRODUCT_FILTER_TABS,
  type AtriowingsProductItem,
  type ProductFilterGroup,
} from "@/data/productsData";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const PRODUCT_ICONS: Record<string, typeof Layers> = {
  "textile-billing": Receipt,
  "retail-billing": Store,
  "pharmacy-billing": HeartPulse,
  "erp-solutions": Network,
  "inventory-management": Boxes,
  hrms: Users,
  hms: HeartPulse,
  "temple-management": Building2,
  "business-growth": Rocket,
  "academy-management": GraduationCap,
  "franchise-management": Store,
  "custom-software": Code2,
};

function resolveInitialGroup(solutionParam?: string, categoryParam?: string): ProductFilterGroup {
  if (categoryParam && PRODUCT_FILTER_TABS.includes(categoryParam as ProductFilterGroup)) {
    return categoryParam as ProductFilterGroup;
  }
  if (solutionParam) {
    const matched = ATRIOWINGS_PRODUCTS.find(
      (p) => p.id === solutionParam || p.solutionKey === solutionParam
    );
    if (matched) return matched.filterGroup;
  }
  return "All Products";
}

function resolveInitialModalProduct(
  solutionParam?: string
): AtriowingsProductItem | null {
  if (!solutionParam) return null;
  const exact = ATRIOWINGS_PRODUCTS.find((p) => p.id === solutionParam);
  if (exact) return exact;
  const bySolution = ATRIOWINGS_PRODUCTS.filter((p) => p.solutionKey === solutionParam);
  return bySolution.length === 1 ? bySolution[0] : null;
}

export default function ProductsShowcaseClient({
  initialSolution,
  initialCategory,
}: {
  initialSolution?: string;
  initialCategory?: string;
}) {
  const shouldReduce = useReducedMotion();
  const [activeGroup, setActiveGroup] = useState<ProductFilterGroup>(() =>
    resolveInitialGroup(initialSolution, initialCategory)
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<AtriowingsProductItem | null>(() =>
    resolveInitialModalProduct(initialSolution)
  );
  const [highlightedId, setHighlightedId] = useState<string | null>(
    () => resolveInitialModalProduct(initialSolution)?.id ?? null
  );

  // Sync if user navigates via query params while staying on /products
  useEffect(() => {
    setActiveGroup(resolveInitialGroup(initialSolution, initialCategory));
    const modalTarget = resolveInitialModalProduct(initialSolution);
    setHighlightedId(modalTarget?.id ?? null);
  }, [initialSolution, initialCategory]);

  // Allow closing Quick-View modal with Escape key
  useEffect(() => {
    if (!selectedProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProduct(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProduct]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ATRIOWINGS_PRODUCTS.filter((item) => {
      const matchesGroup =
        activeGroup === "All Products" || item.filterGroup === activeGroup;
      if (!matchesGroup) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.shortTag.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.highlights.some((h) => h.toLowerCase().includes(q)) ||
        item.idealFor.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeGroup, searchQuery]);

  const countByGroup = useMemo(() => {
    const counts: Record<string, number> = { "All Products": ATRIOWINGS_PRODUCTS.length };
    for (const tab of PRODUCT_FILTER_TABS) {
      if (tab !== "All Products") {
        counts[tab] = ATRIOWINGS_PRODUCTS.filter((p) => p.filterGroup === tab).length;
      }
    }
    return counts;
  }, []);

  return (
    <div className="bg-white text-slate-900 overflow-x-clip">
      {/* 1. DARK NAVY HERO BANNER */}
      <section className="relative overflow-hidden bg-[#091e3e] text-white pt-32 pb-20 lg:pt-36 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 h-96 w-96 rounded-full bg-[#06a3da]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-24 h-96 w-96 rounded-full bg-[#38bdf8]/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/35 bg-white/10 backdrop-blur-md px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#38bdf8]">
              <Sparkles className="h-3.5 w-3.5" />
              Atriowings Product Development
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.2rem] font-extrabold leading-[1.12] tracking-tight">
              Intelligent Business{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] to-[#06a3da] bg-clip-text text-transparent">
                Software Products
              </span>{" "}
              Built for Scale.
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              Explore specialized billing systems, ERP suites, HRMS, healthcare platforms, temple administration, academy tools, and custom enterprise software built by Atriowings Technologies.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#products-catalog"
                className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#06a3da]/30 hover:bg-[#0487b6] transition"
              >
                Explore All Products
                <ArrowRight className="h-4 w-4" />
              </a>

              <Link
                href="/contact?tab=quote&service=Product+Development"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 backdrop-blur-md px-6 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition"
              >
                Request a Product Demo
              </Link>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {[
                "12 Industry-Ready Products",
                "GST & Role-Based Controls",
                "Custom Feature Adaptations",
              ].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold text-slate-200"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#38bdf8]" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={shouldReduce ? false : { opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="relative rounded-3xl border border-white/15 bg-white/5 p-3 backdrop-blur-xl shadow-2xl shadow-black/40"
            >
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-[#06142b]">
                <img
                  src="/img/software/hero-software-dashboard.jpg"
                  alt="Atriowings Enterprise Software Products Dashboard"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#091e3e]/70 via-transparent to-transparent" />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between rounded-xl border border-white/15 bg-[#091e3e]/85 backdrop-blur-md px-4 py-2.5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]">
                      Product Suite Overview
                    </p>
                    <p className="text-xs font-semibold text-white">
                      Billing, ERP, HRMS, HMS &amp; Custom SaaS
                    </p>
                  </div>
                  <span className="rounded-full bg-[#06a3da]/20 px-2.5 py-1 text-[11px] font-extrabold text-[#38bdf8]">
                    {ATRIOWINGS_PRODUCTS.length} Products
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE PRODUCTS CATALOG */}
      <section
        id="products-catalog"
        className="py-16 lg:py-24 bg-gradient-to-b from-white via-[#f7fbff] to-white scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#eef9ff] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
                <Layers className="h-3.5 w-3.5" />
                Software Product Portfolio
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#091e3e]">
                Choose the Right Software Product for Your Business
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Filter by industry category or inspect any product card to view core capabilities and request a tailored walkthrough.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search billing, ERP, HRMS, HMS..."
                aria-label="Search Atriowings software products"
                className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-9 py-2.5 text-sm text-[#091e3e] placeholder:text-slate-400 shadow-xs focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </RevealSection>

          {/* Filter Tabs */}
          <div
            className="flex flex-wrap items-center gap-2.5 mb-10"
            role="tablist"
            aria-label="Filter products by category"
          >
            {PRODUCT_FILTER_TABS.map((tab) => {
              const isSelected = activeGroup === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveGroup(tab);
                    setHighlightedId(null);
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer ${
                    isSelected
                      ? "bg-[#091e3e] text-white shadow-md shadow-[#091e3e]/15"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-[#06a3da]/50 hover:text-[#06a3da]"
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                      isSelected
                        ? "bg-[#06a3da] text-white"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {countByGroup[tab] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProducts.map((product, idx) => {
                const Icon = PRODUCT_ICONS[product.id] ?? Layers;
                const isHighlighted = highlightedId === product.id;

                return (
                  <motion.article
                    key={product.id}
                    id={product.id}
                    initial={shouldReduce ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(idx * 0.05, 0.25),
                      ease: EASE_OUT,
                    }}
                    whileHover={shouldReduce ? undefined : { y: -5 }}
                    className={`group flex flex-col justify-between overflow-hidden rounded-3xl border bg-white transition-all duration-300 ${
                      isHighlighted
                        ? "border-[#06a3da] ring-2 ring-[#06a3da]/25 shadow-xl shadow-[#06a3da]/10"
                        : "border-slate-200/90 shadow-sm hover:border-[#06a3da]/50 hover:shadow-xl hover:shadow-[#06a3da]/10"
                    }`}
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
                          className={`pointer-events-none absolute inset-0 bg-gradient-to-tr ${product.accent} opacity-20`}
                        />
                        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-[11px] font-extrabold text-[#091e3e] shadow-sm">
                          <Icon className="h-3.5 w-3.5 text-[#06a3da]" />
                          {product.category}
                        </span>
                      </div>

                      <div className="p-6 space-y-3">
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#06a3da]">
                            {product.shortTag}
                          </p>
                          <h3 className="text-xl font-extrabold text-[#091e3e] mt-0.5 group-hover:text-[#06a3da] transition-colors">
                            {product.name}
                          </h3>
                        </div>

                        <p className="text-sm text-slate-600 leading-relaxed">
                          {product.description}
                        </p>

                        <ul className="space-y-1.5 pt-1">
                          {product.highlights.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2 text-xs font-semibold text-slate-700"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#06a3da] shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#091e3e] hover:border-[#06a3da] hover:bg-[#eef9ff] hover:text-[#06a3da] transition cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Quick View
                      </button>

                      <Link
                        href={`/contact?tab=quote&service=${encodeURIComponent(product.name)}`}
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#06a3da] hover:underline"
                      >
                        <span>Request Demo</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 py-14 px-6 text-center space-y-3">
              <p className="text-lg font-extrabold text-[#091e3e]">
                No matching software products found
              </p>
              <p className="text-sm text-slate-600">
                Try clearing your search filter or browsing all software product categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveGroup("All Products");
                  setSearchQuery("");
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#091e3e] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#06a3da] transition cursor-pointer"
              >
                Show All {ATRIOWINGS_PRODUCTS.length} Products
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 3. HOW WE ENGINEER SOFTWARE PRODUCTS */}
      <section className="py-16 lg:py-20 bg-slate-50 border-y border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="inline-flex items-center rounded-full bg-[#eef9ff] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
              Product Engineering Standards
            </span>
            <h2 className="text-3xl font-extrabold text-[#091e3e]">
              Built for Everyday Speed, Security &amp; Reliability
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Every Atriowings software product can be deployed as-is or customized to match your exact billing rules, approvals, and branch structure.
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCT_ENGINEERING_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-3"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#091e3e] text-xs font-extrabold text-[#38bdf8]">
                  {pillar.num}
                </span>
                <h3 className="text-base font-extrabold text-[#091e3e]">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CUSTOM PRODUCT CTA */}
      <section className="py-16 lg:py-20 bg-[#091e3e] text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/30 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
            Tailored Software Engineering
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold">
            Need a Custom Software Product or Live Demo?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Tell us about your billing flow, multi-branch operations, or industry requirements—and our engineering team will schedule a tailored product walkthrough.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact?tab=quote&service=Product+Development"
              className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#06a3da]/30 hover:bg-[#0487b6] transition"
            >
              Request Product Quotation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services/product-design"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition"
            >
              Explore UI/UX &amp; Product Design Service
            </Link>
          </div>
        </div>
      </section>

      {/* 5. QUICK-VIEW PRODUCT MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
          >
            <motion.div
              initial={shouldReduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduce ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-slate-200"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product preview"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#091e3e] shadow-md hover:bg-[#091e3e] hover:text-white transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                <img
                  src={selectedProduct.imageUrl}
                  alt={selectedProduct.name}
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-3 left-4 rounded-full bg-[#091e3e]/90 px-3.5 py-1 text-[11px] font-bold text-[#38bdf8]">
                  {selectedProduct.category}
                </span>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#06a3da]">
                    {selectedProduct.shortTag}
                  </p>
                  <h3
                    id="product-modal-title"
                    className="text-2xl font-extrabold text-[#091e3e] mt-1"
                  >
                    {selectedProduct.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">
                    {selectedProduct.overview}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#091e3e]">
                    Key Modules &amp; Capabilities
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedProduct.highlights.map((feat) => (
                      <div
                        key={feat}
                        className="flex items-start gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#06a3da] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#091e3e]">
                    Ideal For
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProduct.idealFor.map((audience) => (
                      <span
                        key={audience}
                        className="rounded-full bg-[#eef9ff] border border-[#06a3da]/20 px-3 py-1 text-xs font-bold text-[#091e3e]"
                      >
                        {audience}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`/contact?tab=quote&service=${encodeURIComponent(selectedProduct.name)}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#06a3da]/25 hover:bg-[#0487b6] transition"
                  >
                    Request Live Demo &amp; Pricing
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    className="rounded-xl border border-slate-200 px-4 py-3 text-xs font-bold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
