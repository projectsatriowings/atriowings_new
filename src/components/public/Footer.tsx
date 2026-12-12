import Link from "next/link";
import { ArrowRight, ChevronRight, Mail, MapPin, Phone } from "lucide-react";

interface FooterSettings {
  companyName: string;
  email: string;
  phone: string;
  address: string;
  footerDescription: string;
  twitterUrl: string | null;
  facebookUrl: string | null;
  linkedinUrl: string | null;
  instagramUrl: string | null;
}

export default function PublicFooter({ settings }: { settings: FooterSettings }) {
  const formattedPhone = settings.phone.replace(/^(\+91)\s*(\d{5})(\d{5})$/, "$1 $2 $3");

  return (
    <footer className="relative overflow-hidden bg-[#071833] text-slate-300">
      {/* Subtle top cyan accent line & ambient glows */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#06a3da]/50 to-transparent" />
      <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-[#06a3da]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/6 h-64 w-64 rounded-full bg-[#38bdf8]/8 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.35fr_1.35fr_0.85fr_0.85fr] gap-10 lg:gap-12">
          {/* 1. Brand Column */}
          <div className="space-y-5">
            <Link href="/" className="inline-block">
              <img
                src="/img/brand-logo-white.png"
                alt={settings.companyName}
                className="h-11 w-auto object-contain"
              />
            </Link>

            <p className="text-sm leading-relaxed text-slate-300/90 max-w-sm">
              {settings.footerDescription}
            </p>

            {/* Social Icon Row */}
            <div className="flex items-center gap-2.5">
              {settings.twitterUrl && (
                <a
                  href={settings.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Atriowings on X"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-[#06a3da] hover:bg-[#06a3da] hover:text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              )}
              {settings.facebookUrl && (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Atriowings on Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-[#06a3da] hover:bg-[#06a3da] hover:text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13.5 9H16l.5-3h-3V4.5c0-.86.28-1.5 1.5-1.5H16.5V.3A21 21 0 0 0 14.3 0C12.1 0 10.5 1.34 10.5 3.8V6H8v3h2.5v9h3V9z" />
                  </svg>
                </a>
              )}
              {settings.linkedinUrl && (
                <a
                  href={settings.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Atriowings on LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-[#06a3da] hover:bg-[#06a3da] hover:text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A1.96 1.96 0 1 0 5.25 7.42A1.96 1.96 0 1 0 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.38 8.22 13.48 9.2 13.02 9.94V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                  </svg>
                </a>
              )}
              {settings.instagramUrl && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Atriowings on Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-[#06a3da] hover:bg-[#06a3da] hover:text-white"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
              )}
            </div>

            <div className="pt-1">
              <Link
                href="/contact?tab=quote"
                className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#06a3da]/20 transition-all hover:-translate-y-0.5 hover:bg-[#0487b6]"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* 2. Get in Touch Column */}
          <div className="space-y-5">
            <div>
              <h3 className="text-base font-extrabold text-white">Get In Touch</h3>
              <div className="mt-2 h-0.5 w-8 rounded-full bg-[#06a3da]" />
            </div>

            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#38bdf8]">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="leading-relaxed text-slate-300">{settings.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#38bdf8]">
                  <Mail className="h-4 w-4" />
                </span>
                <a
                  href={`mailto:${settings.email}`}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {settings.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#38bdf8]">
                  <Phone className="h-4 w-4" />
                </span>
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {formattedPhone}
                </a>
              </li>
            </ul>
          </div>

          {/* 3. Quick Links Column */}
          <div className="space-y-5">
            <div>
              <h3 className="text-base font-extrabold text-white">Quick Links</h3>
              <div className="mt-2 h-0.5 w-8 rounded-full bg-[#06a3da]" />
            </div>

            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Products", href: "/products" },
                { label: "Services", href: "/services" },
                { label: "Portfolio", href: "/portfolio" },
                { label: "Blogs", href: "/blogs" },
                { label: "Careers", href: "/careers" },
                { label: "Let's Talk", href: "/contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group inline-flex items-center gap-1.5 text-slate-300 hover:text-[#38bdf8] transition-colors"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#06a3da] opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100" />
                    <span>{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Services Column */}
          <div className="space-y-5">
            <div>
              <h3 className="text-base font-extrabold text-white">Our Services</h3>
              <div className="mt-2 h-0.5 w-8 rounded-full bg-[#06a3da]" />
            </div>

            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {[
                { label: "Web Development", href: "/services/web-developing" },
                { label: "Digital Marketing & SEO", href: "/services/digital-marketing" },
                { label: "Product Design", href: "/services/product-design" },
                { label: "Product Development", href: "/products" },
                { label: "Video Ads & Editing", href: "/services/video-ads" },
              ].map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="group inline-flex items-center gap-1.5 text-slate-300 hover:text-[#38bdf8] transition-colors"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#06a3da] opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100" />
                    <span>{s.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 border-t border-white/10 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {settings.companyName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
