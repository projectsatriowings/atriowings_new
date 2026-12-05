"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Compass } from "lucide-react";

interface HeadingItem {
  id: string;
  text: string;
}

export default function ArticleTocCard({ headings }: { headings: HeadingItem[] }) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id || "");
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    if (headings.length === 0) return;

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-110px 0px -60% 0px",
        threshold: 0.1,
      }
    );

    elements.forEach((el) => observer.observe(el));

    const onScroll = () => {
      let current = headings[0].id;
      for (const el of elements) {
        const top = el.getBoundingClientRect().top;
        if (top <= 145) {
          current = el.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [headings]);

  if (headings.length === 0) return null;

  const activeIndex = Math.max(
    0,
    headings.findIndex((h) => h.id === activeId)
  );
  const progressPct = Math.round(((activeIndex + 1) / headings.length) * 100);

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white shadow-md overflow-hidden">
      {/* Card Header */}
      <div className="bg-gradient-to-r from-[#091e3e] to-[#0d2d5e] px-5 py-4 text-white">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#06a3da]/20 text-[#38bdf8]">
              <Compass className="h-4 w-4" />
            </span>
            <span className="text-xs font-extrabold uppercase tracking-wider">
              In This Article
            </span>
          </div>
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-[#38bdf8]">
            {activeIndex + 1} / {headings.length}
          </span>
        </div>

        {/* Mini progress bar */}
        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#06a3da] to-[#34ad54] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Travelling SVG Timeline List */}
      <nav className="p-4 max-h-[60vh] overflow-y-auto" aria-label="Table of Contents">
        <ul className="relative space-y-1">
          {/* Vertical track line */}
          <span
            aria-hidden="true"
            className="absolute left-[13px] top-3 bottom-3 w-[2px] rounded-full bg-slate-100"
          />

          {headings.map((h, idx) => {
            const isActive = h.id === activeId;
            const isPassed = idx < activeIndex;

            return (
              <li key={h.id} className="relative">
                <a
                  href={`#${h.id}`}
                  onClick={() => setActiveId(h.id)}
                  className={`group relative flex items-start gap-3 rounded-xl py-2 pr-3 pl-2 text-xs sm:text-[13px] transition-colors ${
                    isActive
                      ? "bg-[#eef9ff] font-bold text-[#091e3e]"
                      : isPassed
                      ? "font-medium text-slate-600 hover:bg-slate-50 hover:text-[#06a3da]"
                      : "font-medium text-slate-500 hover:bg-slate-50 hover:text-[#091e3e]"
                  }`}
                >
                  {/* Node / Travelling SVG */}
                  <span className="relative z-10 mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                    {isActive ? (
                      <motion.span
                        layoutId={shouldReduce ? undefined : "toc-travel-svg"}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="flex h-5 w-5 items-center justify-center rounded-full bg-[#06a3da] text-white shadow-sm shadow-[#06a3da]/40"
                      >
                        <svg
                          viewBox="0 0 20 20"
                          fill="none"
                          className="h-3 w-3"
                          aria-hidden="true"
                        >
                          <path
                            d="M4 10h10m0 0-3.5-3.5M14 10l-3.5 3.5"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </motion.span>
                    ) : (
                      <span
                        className={`h-2.5 w-2.5 rounded-full border-2 transition-colors ${
                          isPassed
                            ? "border-[#34ad54] bg-[#34ad54]"
                            : "border-slate-300 bg-white group-hover:border-[#06a3da]"
                        }`}
                      />
                    )}
                  </span>

                  <span className="leading-snug">{h.text}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
