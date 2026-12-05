import Link from "next/link";
import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";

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
  return (
    <footer className="bg-[#091e3e] text-slate-300 relative overflow-hidden">
      <div className="pointer-events-none absolute top-0 left-1/4 h-64 w-64 rounded-full bg-[#06a3da]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <img
                src="/img/atriowings white logo.webp"
                alt={settings.companyName}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              {settings.footerDescription}
            </p>
            <Link
              href="/contact?tab=quote"
              className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0487b6]"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Get in Touch */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white">Get In Touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#06a3da] shrink-0 mt-1" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#06a3da] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-white transition">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#06a3da] shrink-0" />
                <a href={`tel:${settings.phone.replace(/\s+/g, "")}`} className="hover:text-white transition">
                  {settings.phone}
                </a>
              </li>
            </ul>
            <div className="flex flex-wrap gap-2 pt-2">
              {settings.twitterUrl && (
                <a
                  href={settings.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#06a3da] hover:border-[#06a3da] transition"
                >
                  X
                </a>
              )}
              {settings.facebookUrl && (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#06a3da] hover:border-[#06a3da] transition"
                >
                  Facebook
                </a>
              )}
              {settings.linkedinUrl && (
                <a
                  href={settings.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#06a3da] hover:border-[#06a3da] transition"
                >
                  LinkedIn
                </a>
              )}
              {settings.instagramUrl && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#06a3da] hover:border-[#06a3da] transition"
                >
                  Instagram
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Portfolio", href: "/portfolio" },
                { label: "Blogs", href: "/blogs" },
                { label: "Careers", href: "/careers" },
                { label: "Let's Talk", href: "/contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-[#06a3da] transition">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white">Our Services</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Web Development", href: "/services/web-developing" },
                { label: "Digital Marketing", href: "/services/digital-marketing" },
                { label: "Product Design", href: "/services/product-design" },
                { label: "Video Ads & Editing", href: "/services/video-ads" },
                { label: "Content Writing", href: "/services/content-writing" },
                { label: "Consultation", href: "/services/consultation" },
              ].map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="hover:text-[#06a3da] transition">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} {settings.companyName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
