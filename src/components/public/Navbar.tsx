"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ProductsDropdown from "@/components/ProductsDropdown";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Blogs", href: "/blogs" },
  { label: "Careers", href: "/careers" },
];

export default function PublicNavbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const isDarkHeroRoute =
    pathname === "/" ||
    pathname === "/about" ||
    pathname === "/contact" ||
    pathname === "/portfolio" ||
    pathname === "/privacy" ||
    pathname === "/terms" ||
    pathname.startsWith("/services/");

  const useLightText = !scrolled && isDarkHeroRoute;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-sm"
          : isDarkHeroRoute
            ? "bg-transparent border-b border-transparent"
            : "bg-white/95 backdrop-blur-md border-b border-slate-100"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-20">
        <Link href="/" className="flex items-center shrink-0" aria-label="Atriowings Technologies Home">
          <img
            src={useLightText ? "/img/brand-logo-white.png" : "/img/brand-logo.png"}
            alt="Atriowings Technologies"
            className="h-11 sm:h-12 w-auto object-contain transition-opacity duration-300"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            if (item.href === "/products") {
              return <ProductsDropdown key={item.href} useLightText={useLightText} />;
            }
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 text-sm font-bold transition-colors ${
                  useLightText
                    ? active
                      ? "text-[#38bdf8]"
                      : "text-white/90 hover:text-[#38bdf8]"
                    : active
                      ? "text-[#06a3da]"
                      : "text-[#091e3e] hover:text-[#06a3da]"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className={`absolute inset-x-3 -bottom-1 h-0.5 rounded-full ${
                      useLightText ? "bg-[#38bdf8]" : "bg-[#06a3da]"
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact"
            className={`inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-bold transition ${
              useLightText
                ? "border border-white/25 bg-white/15 backdrop-blur-md text-white hover:bg-[#06a3da] hover:border-[#06a3da]"
                : "bg-[#091e3e] text-white shadow-md shadow-[#091e3e]/15 hover:bg-[#06a3da] hover:shadow-[#06a3da]/25"
            }`}
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden rounded-xl border p-2.5 transition ${
            useLightText
              ? "border-white/25 bg-white/10 text-white hover:bg-white/20"
              : "border-slate-200 text-[#091e3e] hover:bg-slate-50"
          }`}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-slate-100 bg-white"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-xl px-4 py-3 text-sm font-bold ${
                    isActive(item.href)
                      ? "bg-[#eef9ff] text-[#06a3da]"
                      : "text-[#091e3e] hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#06a3da] px-4 py-3 text-sm font-bold text-white"
              >
                Let&apos;s Talk
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
