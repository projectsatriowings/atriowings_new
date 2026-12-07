"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronRight,
  Clock,
  EyeOff,
  FileCheck2,
  FileSignature,
  Link2,
  Lock,
  Mail,
  MapPin,
  Phone,
  Scale,
  Shield,
  ShieldCheck,
} from "lucide-react";
import type { LegalSection } from "@/lib/legal-content";

interface LegalDocumentClientProps {
  type: "privacy" | "terms";
  title: string;
  subtitle: string;
  updatedLabel: string;
  companyName: string;
  address: string;
  email: string;
  phone: string;
  introHtml: string;
  sections: LegalSection[];
  readTimeMinutes: number;
}

const HIGHLIGHTS = {
  privacy: [
    {
      icon: Lock,
      title: "Strict Data Minimization",
      desc: "Only details required to respond to enquiries, quotes, or applications.",
    },
    {
      icon: FileCheck2,
      title: "Confidential Resume Handling",
      desc: "Candidate files are stored securely with restricted admin-only access.",
    },
    {
      icon: EyeOff,
      title: "Zero Data Selling",
      desc: "We never sell, rent, or trade your business or personal contact details.",
    },
  ],
  terms: [
    {
      icon: FileSignature,
      title: "Scope-Driven Delivery",
      desc: "Every project runs on transparent written scopes and milestone sign-offs.",
    },
    {
      icon: Shield,
      title: "Protected IP Rights",
      desc: "Clear ownership boundaries for website assets, code, and client media.",
    },
    {
      icon: Scale,
      title: "Clear Governance",
      desc: "Fair terms covering revisions, third-party tools, and Indian law jurisdiction.",
    },
  ],
};

const RICH_CONTENT_CLASSES =
  "[&_p]:text-slate-600 [&_p]:text-[15px] [&_p]:leading-[1.78] [&_p]:mb-4 last:[&_p]:mb-0 " +
  "[&_h3]:text-base [&_h3]:font-bold [&_h3]:text-[#091e3e] [&_h3]:mt-5 [&_h3]:mb-2 " +
  "[&_ul]:my-4 [&_ul]:space-y-2.5 [&_ul]:pl-5 [&_ul]:list-disc [&_ul]:marker:text-[#06a3da] " +
  "[&_ol]:my-4 [&_ol]:space-y-2.5 [&_ol]:pl-5 [&_ol]:list-decimal [&_ol]:marker:font-bold [&_ol]:marker:text-[#06a3da] " +
  "[&_li]:text-slate-600 [&_li]:text-[15px] [&_li]:leading-relaxed [&_li]:pl-1 " +
  "[&_strong]:text-[#091e3e] [&_strong]:font-semibold " +
  "[&_a]:text-[#06a3da] [&_a]:font-semibold hover:[&_a]:underline " +
  "[&_blockquote]:border-l-4 [&_blockquote]:border-[#06a3da] [&_blockquote]:bg-[#eef9ff]/60 [&_blockquote]:px-4 [&_blockquote]:py-3 [&_blockquote]:rounded-r-xl [&_blockquote]:text-slate-700 [&_blockquote]:my-4";

export default function LegalDocumentClient({
  type,
  title,
  subtitle,
  updatedLabel,
  companyName,
  address,
  email,
  phone,
  introHtml,
  sections,
  readTimeMinutes,
}: LegalDocumentClientProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const sectionIds = useMemo(() => sections.map((s) => s.id), [sections]);
  const activeIndex = Math.max(0, sectionIds.indexOf(activeId));
  const progressPercent =
    sections.length > 0 ? Math.round(((activeIndex + 1) / sections.length) * 100) : 100;

  useEffect(() => {
    if (sections.length === 0) return;
    setActiveId(sections[0].id);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-18% 0px -65% 0px",
        threshold: [0.05, 0.25],
      }
    );

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const scrollToSection = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  const handleCopyAnchor = async (id: string) => {
    try {
      const url = `${window.location.origin}${window.location.pathname}#${id}`;
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const highlights = HIGHLIGHTS[type];
  const HeaderIcon = type === "privacy" ? ShieldCheck : Scale;
  const companionHref = type === "privacy" ? "/terms" : "/privacy";
  const companionLabel = type === "privacy" ? "Terms & Conditions" : "Privacy Policy";

  return (
    <div className="bg-[#f8fbff] min-h-screen">
      {/* 1. Animated Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#06142b] via-[#091e3e] to-[#0d2d5c] text-white pt-28 pb-24">
        {/* Ambient Animated Glows & Subtle Grid */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #38bdf8 1px, transparent 1px), linear-gradient(to bottom, #38bdf8 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <motion.div
          aria-hidden
          animate={{ scale: [1, 1.12, 1], opacity: [0.22, 0.34, 0.22] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 right-[-6%] h-96 w-96 rounded-full bg-[#06a3da] blur-[110px]"
        />
        <motion.div
          aria-hidden
          animate={{ scale: [1, 1.15, 1], opacity: [0.16, 0.28, 0.16] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="pointer-events-none absolute -bottom-28 left-[-8%] h-80 w-80 rounded-full bg-[#38bdf8] blur-[100px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Breadcrumb + Quick Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10">
            <nav className="flex items-center gap-2 text-xs font-medium text-slate-300">
              <Link href="/" className="hover:text-[#38bdf8] transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
              <span className="text-slate-400">Legal</span>
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
              <span className="text-[#38bdf8] font-semibold">{title}</span>
            </nav>

            <div className="inline-flex rounded-xl bg-white/10 p-1 border border-white/10 backdrop-blur-md">
              <Link
                href="/privacy"
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                  type === "privacy"
                    ? "bg-[#06a3da] text-white shadow-sm"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                  type === "terms"
                    ? "bg-[#06a3da] text-white shadow-sm"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                Terms &amp; Conditions
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="pt-10 max-w-4xl space-y-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/30 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#38bdf8] backdrop-blur-sm">
              <HeaderIcon className="h-3.5 w-3.5" />
              {type === "privacy" ? "Data Privacy & Protection" : "Service & Website Terms"}
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              {title}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-3xl">
              {subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs sm:text-sm text-slate-200">
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 backdrop-blur-sm">
                <CalendarDays className="h-4 w-4 text-[#38bdf8]" />
                <span>Updated: {updatedLabel}</span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 backdrop-blur-sm">
                <Clock className="h-4 w-4 text-[#38bdf8]" />
                <span>
                  {sections.length} Sections • {readTimeMinutes} min read
                </span>
              </span>
              <span className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 backdrop-blur-sm">
                <MapPin className="h-4 w-4 text-[#38bdf8]" />
                <span>{companyName} • Chennai, India</span>
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Key Highlights Overlapping Cards */}
      <section className="relative z-10 -mt-12 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 * idx }}
                whileHover={{ y: -3 }}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-lg shadow-slate-900/5 flex items-start gap-4"
              >
                <div className="h-11 w-11 rounded-xl bg-[#eef9ff] text-[#06a3da] flex items-center justify-center shrink-0 border border-[#06a3da]/15">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h2 className="text-sm font-extrabold text-[#091e3e]">{item.title}</h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. Interactive Sticky Table of Contents + Document Body */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Sticky Left Navigation Rail */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
                  <span>On This Page</span>
                  <span className="text-[#06a3da]">{progressPercent}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#06a3da] to-[#38bdf8]"
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>

              <nav className="space-y-1.5" aria-label="Document sections">
                {sections.map((section) => {
                  const isActive = activeId === section.id;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => scrollToSection(section.id)}
                      className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition cursor-pointer ${
                        isActive
                          ? "bg-[#eef9ff] text-[#091e3e] font-bold border border-[#06a3da]/25 shadow-xs"
                          : "text-slate-600 hover:bg-slate-50 hover:text-[#091e3e] border border-transparent"
                      }`}
                    >
                      <span
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[11px] font-extrabold transition ${
                          isActive
                            ? "bg-[#06a3da] text-white"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {section.number}
                      </span>
                      <span className="line-clamp-1 flex-1">{section.title}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="pt-3 border-t border-slate-100">
                <Link
                  href={companionHref}
                  className="flex items-center justify-between rounded-xl bg-slate-50 hover:bg-[#eef9ff] px-4 py-3 text-xs font-bold text-[#091e3e] transition group"
                >
                  <span>Also Read: {companionLabel}</span>
                  <ArrowRight className="h-4 w-4 text-[#06a3da] transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            {/* Direct Legal Contact Card */}
            <div className="rounded-3xl bg-gradient-to-br from-[#091e3e] to-[#0f3460] p-6 text-white shadow-lg space-y-4">
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#38bdf8]">
                  Legal &amp; Compliance Desk
                </span>
                <h3 className="text-lg font-extrabold">Need Clarification?</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Have questions regarding data protection, project agreements, or terms of service? Reach our team directly.
                </p>
              </div>

              <div className="space-y-2.5 text-xs text-slate-200 pt-1">
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-2.5 hover:text-[#38bdf8] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#38bdf8] shrink-0" />
                  <span>{email}</span>
                </a>
                <a
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2.5 hover:text-[#38bdf8] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#38bdf8] shrink-0" />
                  <span>{phone}</span>
                </a>
                <div className="flex items-start gap-2.5 text-slate-300">
                  <MapPin className="h-4 w-4 text-[#38bdf8] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{address}</span>
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#06a3da] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0487b6] transition shadow-md shadow-[#06a3da]/20"
              >
                Contact Atriowings
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>

          {/* Document Section Cards */}
          <div className="lg:col-span-8 space-y-6">
            {introHtml && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4 }}
                className="rounded-3xl border border-[#06a3da]/25 bg-gradient-to-br from-[#eef9ff] to-white p-6 sm:p-8 shadow-sm"
              >
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#06a3da] mb-3">
                  <HeaderIcon className="h-4 w-4" />
                  <span>Summary &amp; Commitment</span>
                </div>
                <div
                  className={RICH_CONTENT_CLASSES}
                  dangerouslySetInnerHTML={{ __html: introHtml }}
                />
              </motion.div>
            )}

            {sections.map((section, idx) => (
              <motion.article
                key={section.id}
                id={section.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.2) }}
                className="scroll-mt-24 group relative rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md hover:border-[#06a3da]/35 transition-all"
              >
                <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-slate-100">
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eef9ff] text-xs font-extrabold text-[#06a3da] border border-[#06a3da]/15 group-hover:bg-[#06a3da] group-hover:text-white transition-colors">
                      {section.number}
                    </span>
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#091e3e] leading-snug">
                      {section.title}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyAnchor(section.id)}
                    title="Copy direct section link"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-semibold text-slate-500 hover:border-[#06a3da]/40 hover:text-[#06a3da] transition shrink-0 cursor-pointer"
                  >
                    {copiedId === section.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-600">Copied</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Link</span>
                      </>
                    )}
                  </button>
                </div>

                <div
                  className={RICH_CONTENT_CLASSES}
                  dangerouslySetInnerHTML={{ __html: section.bodyHtml }}
                />
              </motion.article>
            ))}

            {/* Bottom Callout Banner */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#06a3da]">
                  Ready to Collaborate?
                </p>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#091e3e]">
                  Transparent from Policy to Production
                </h3>
                <p className="text-sm text-slate-600">
                  Have questions about privacy, NDA coverage, or service agreements before starting?
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/contact?tab=quote"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0487b6] transition shadow-sm"
                >
                  Request a Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
