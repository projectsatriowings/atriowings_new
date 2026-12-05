"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Layers,
  Megaphone,
  PenTool,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Video,
} from "lucide-react";
import {
  AnimatedHeadline,
  ParallaxMedia,
  RevealSection,
  StaggerCard,
  StaggerGrid,
} from "@/components/motion/MotionPrimitives";

interface HeroData {
  title: string;
  subtitle: string | null;
  body: string | null;
  ctaLabel: string | null;
  ctaHref: string | null;
  imageUrl: string | null;
}

interface ServiceSummary {
  id: string;
  slug: string;
  eyebrow: string;
  title: string;
  shortDesc: string;
  metricValue: string | null;
  imageUrl: string | null;
}

interface ProjectSummary {
  id: string;
  title: string;
  slug: string;
  summary: string;
  imageUrl: string;
  projectUrl: string | null;
  category: { name: string };
}

interface ClientSummary {
  id: string;
  name: string;
  logoUrl: string;
}

interface BlogSummary {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string | null;
  publishedAt: string | null;
  category: { name: string } | null;
}

const SERVICE_ICONS: Record<string, typeof Code2> = {
  "web-developing": Code2,
  "digital-marketing": TrendingUp,
  "product-design": PenTool,
  "video-ads": Video,
  "content-writing": Megaphone,
  consultation: ShieldCheck,
};

export default function HomeSections({
  hero,
  intro,
  services,
  projects,
  clients,
  blogs,
  phone,
}: {
  hero: HeroData;
  intro: HeroData;
  services: ServiceSummary[];
  projects: ProjectSummary[];
  clients: ClientSummary[];
  blogs: BlogSummary[];
  phone: string;
}) {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#091e3e] text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-[#06a3da]/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-[24rem] w-[24rem] rounded-full bg-[#34ad54]/15 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#06a3da]/35 bg-white/10 backdrop-blur-md px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#38bdf8]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Global IT &amp; Digital Growth Partner
              </motion.div>

              <AnimatedHeadline
                text={hero.title}
                className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.12] tracking-tight text-white"
              />

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl"
              >
                {hero.subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.48 }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <Link
                  href={hero.ctaHref || "/contact"}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#06a3da]/30 transition hover:bg-[#0487b6] hover:-translate-y-0.5"
                >
                  {hero.ctaLabel || "Let's Talk"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 backdrop-blur-md px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  Explore Services
                </Link>
              </motion.div>
            </div>

            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="relative rounded-3xl border border-white/15 bg-white/5 p-3 backdrop-blur-xl shadow-2xl"
              >
                <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-[#0d274d]">
                  <img
                    src={hero.imageUrl || "/img/hero-slide-1.webp"}
                    alt="Atriowings Technologies Digital Solutions"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-md">
                    <p className="text-xs text-slate-300">Experience</p>
                    <p className="text-lg font-extrabold text-white">6+ Years</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-md">
                    <p className="text-xs text-slate-300">Headquarters</p>
                    <p className="text-lg font-extrabold text-[#38bdf8]">Chennai, India</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CLIENT LOGO MARQUEE */}
      {clients.length > 0 && (
        <section className="border-b border-slate-100 bg-[#eef9ff]/60 py-10 overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-6 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#06a3da]">
              Trusted by Growing Businesses &amp; Institutions
            </p>
          </div>
          <div className="relative overflow-hidden">
            <div className="animate-marquee flex items-center gap-12">
              {[...clients, ...clients].map((c, idx) => (
                <div
                  key={`${c.id}-${idx}`}
                  className="flex h-16 w-36 shrink-0 items-center justify-center rounded-xl bg-white/80 px-4 py-2 shadow-sm border border-slate-100"
                >
                  <img
                    src={c.logoUrl}
                    alt={`${c.name} logo`}
                    className="max-h-11 w-auto object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. COMPANY INTRODUCTION */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <RevealSection className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center rounded-full bg-[#eef9ff] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#06a3da]">
                {intro.subtitle || "About Us"}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#091e3e] leading-tight">
                {intro.title}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {intro.body}
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2">
                {[
                  "Professional Staff",
                  "Fair & Transparent Pricing",
                  "On-Time Delivery",
                  "Dedicated Support",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-2 text-sm font-bold text-[#091e3e]">
                    <CheckCircle2 className="h-4 w-4 text-[#06a3da] shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <Link
                  href={intro.ctaHref || "/about"}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#091e3e] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#06a3da]"
                >
                  {intro.ctaLabel || "About Atriowings"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="text-sm font-bold text-[#06a3da] hover:underline"
                >
                  Call {phone}
                </a>
              </div>
            </RevealSection>

            <div className="lg:col-span-6">
              <ParallaxMedia className="rounded-3xl border border-slate-200 shadow-xl aspect-[4/3]">
                <img
                  src={intro.imageUrl || "/img/about2.webp"}
                  alt="Atriowings Technologies Team"
                  className="h-full w-full object-cover"
                />
              </ParallaxMedia>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES OVERVIEW */}
      <section className="py-20 lg:py-24 bg-[#eef9ff]/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#06a3da] border border-[#06a3da]/20">
              Our Services
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#091e3e]">
              Custom IT &amp; Digital Solutions for Your Business
            </h2>
            <p className="mt-3 text-slate-600">
              End-to-end engineering, design, marketing, and consulting tailored to scale your brand.
            </p>
          </RevealSection>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = SERVICE_ICONS[service.slug] || Layers;
              return (
                <StaggerCard
                  key={service.id}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-shadow hover:shadow-xl hover:border-[#06a3da]/40 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eef9ff] text-[#06a3da] group-hover:bg-[#06a3da] group-hover:text-white transition">
                        <Icon className="h-6 w-6" />
                      </div>
                      {service.metricValue && (
                        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#34ad54]">
                          {service.metricValue}
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-[#091e3e] mb-2">
                      {service.eyebrow}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#06a3da] group-hover:gap-2.5 transition-all"
                    >
                      Explore {service.eyebrow}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. FEATURED PORTFOLIO */}
      {projects.length > 0 && (
        <section className="py-20 lg:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealSection className="flex flex-wrap items-end justify-between gap-4 mb-12">
              <div>
                <span className="inline-flex items-center rounded-full bg-[#eef9ff] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#06a3da]">
                  Featured Work
                </span>
                <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#091e3e]">
                  Selected Client Projects
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-bold text-[#091e3e] hover:border-[#06a3da] hover:text-[#06a3da] transition"
              >
                View Full Portfolio
                <ArrowRight className="h-4 w-4" />
              </Link>
            </RevealSection>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <StaggerCard
                  key={project.id}
                  className="group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-xl transition"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#06a3da]">
                      {project.category.name}
                    </span>
                    <h3 className="text-lg font-bold text-[#091e3e]">{project.title}</h3>
                    <p className="text-sm text-slate-600 line-clamp-2">{project.summary}</p>
                  </div>
                </StaggerCard>
              ))}
            </StaggerGrid>
          </div>
        </section>
      )}

      {/* 6. LATEST BLOGS */}
      {blogs.length > 0 && (
        <section className="py-20 lg:py-24 bg-slate-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <RevealSection className="flex flex-wrap items-end justify-between gap-4 mb-12">
              <div>
                <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#06a3da] border border-slate-200">
                  Latest Insights
                </span>
                <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#091e3e]">
                  From the Atriowings Blog
                </h2>
              </div>
              <Link
                href="/blogs"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#06a3da] hover:underline"
              >
                Read All Articles
                <ArrowRight className="h-4 w-4" />
              </Link>
            </RevealSection>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogs.map((blog) => (
                <StaggerCard
                  key={blog.id}
                  className="group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col"
                >
                  <Link href={`/blogs/${blog.slug}`} className="block aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={blog.coverImage || "/img/Services/webdesiging1.webp"}
                      alt={blog.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </Link>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      {blog.category && (
                        <span className="inline-block rounded-full bg-[#eef9ff] px-2.5 py-0.5 text-xs font-bold text-[#06a3da] mb-2">
                          {blog.category.name}
                        </span>
                      )}
                      <h3 className="text-lg font-bold text-[#091e3e] group-hover:text-[#06a3da] transition">
                        <Link href={`/blogs/${blog.slug}`}>{blog.title}</Link>
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 line-clamp-2">{blog.excerpt}</p>
                    </div>
                    <Link
                      href={`/blogs/${blog.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#06a3da]"
                    >
                      Read Article <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </StaggerCard>
              ))}
            </StaggerGrid>
          </div>
        </section>
      )}

      {/* 7. CTA BANNER */}
      <section className="py-20 bg-[#091e3e] text-white relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#06a3da]/20 blur-3xl" />
        <RevealSection className="relative mx-auto max-w-4xl px-4 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold">
            Ready to Scale Your Digital Presence?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            Partner with Atriowings Technologies for high-speed web engineering, conversion-focused digital marketing, and creative product design.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/contact?tab=quote"
              className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#06a3da]/30 hover:bg-[#0487b6] transition"
            >
              Request a Free Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </RevealSection>
      </section>
    </>
  );
}
