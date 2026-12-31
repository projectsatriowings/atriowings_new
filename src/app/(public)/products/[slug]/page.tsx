import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ChevronRight, Check, PlayCircle, ExternalLink } from "lucide-react";
import "../products.css";
import { getProduct, products } from "@/lib/products";
import ProductIcon from "@/components/ProductIcon";
import ProductCard from "@/components/ProductCard";
import ScreenFrame from "@/components/ScreenFrame";
import { BillingCore, UniqueFeatures } from "@/components/BillingFeatures";
import { Cta, Faqs, SectionHead, WhySection } from "@/components/sections";

type Params = { slug: string };

export function generateStaticParams() {
  return products.filter((p) => !p.externalUrl).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.description,
    alternates: {
      canonical: `/products/${slug}`,
    },
    openGraph: {
      title: p.name,
      description: p.description,
      url: `/products/${slug}`,
      images: [{ url: p.image || "/img/og-image.png" }],
    },
    twitter: {
      card: "summary_large_image",
      title: p.name,
      description: p.description,
      images: [p.image || "/img/og-image.png"],
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  if (p.externalUrl) redirect(p.externalUrl);

  // same category first, appuram matha products
  const others = [
    ...products.filter((x) => x.slug !== p.slug && x.category === p.category),
    ...products.filter((x) => x.slug !== p.slug && x.category !== p.category),
  ].slice(0, 3);

  return (
    <main className="pr-page" style={{ ["--acc" as string]: p.accent }}>
      {/* HERO */}
      <section className="pr-hero pr-hero-detail">
        <div className="pr-wrap">
          <nav className="pr-crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <ChevronRight size={13} />
            <Link href="/products">Products</Link>
            <ChevronRight size={13} />
            <span>{p.name}</span>
          </nav>

          <div className="pr-hero-grid pr-hero-grid-wide">
            <div className="pr-reveal">
              <h1>
                {p.headline[0]}
                <br />
                <em>{p.headline[1]}</em>
              </h1>
              <h3 className="pr-tagline">{p.tagline}</h3>
              <p>{p.description}</p>

              <ul className="pr-chips">
                {p.highlights.map((h) => (
                  <li key={h}>
                    <Check size={14} /> {h}
                  </li>
                ))}
              </ul>

              <div className="pr-hero-cta">
                <a href="#features" className="pr-btn pr-btn-dark">
                  Explore Features &rarr;
                </a>
                <Link href="/contact" className="pr-btn pr-btn-light">
                  <PlayCircle size={18} /> Watch Demo
                </Link>
              </div>
            </div>

            <div className="pr-hero-visual">
              <div className="pr-show-stage">
                <div className="pr-slide-single">
                  <ScreenFrame product={p} priority />
                  <span className="pr-float pr-float-a">{p.highlights[0]}</span>
                  <span className="pr-float pr-float-b">{p.highlights[1]}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="pr-section" id="features">
        <div className="pr-wrap">
          <SectionHead title="Key Features" text={`Everything ${p.name} gives you to run your business better.`} center />
          <div className="pr-feat-grid">
            {p.features.map((f, i) => (
              <div key={f.title} className="pr-feat pr-reveal" style={{ animationDelay: `${(i % 3) * 0.08}s` }}>
                <span className="pr-ico">
                  <ProductIcon name={f.icon} size={22} />
                </span>
                <h4>{f.title}</h4>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {p.category === "billing" && <BillingCore />}
      <UniqueFeatures p={p} />

      {/* SEE IT IN ACTION */}
      <section className="pr-section">
        <div className="pr-wrap">
          <SectionHead title="See It in Action" text="This is the real dashboard your team will use every day." center />
          <div className="pr-action">
            <div className="pr-action-shot">
              <ScreenFrame product={p} variant="full" />
            </div>
            <div className="pr-action-list">
              <h3>What you see on this dashboard</h3>
              <ul>
                {p.seen.map((s) => (
                  <li key={s.title}>
                    <Check size={18} />
                    <div>
                      <h4>{s.title}</h4>
                      <p>{s.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* MODULES */}
      <section className="pr-section">
        <div className="pr-wrap">
          <SectionHead title="Modules Included" text={`Everything inside ${p.name}, ready to switch on.`} />
          <ul className="pr-modules">
            {p.modules.map((m) => (
              <li key={m}>
                <Check size={16} /> {m}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* AUDIENCE + HOW IT WORKS */}
      <section className="pr-section">
        <div className="pr-wrap pr-two">
          <div className="pr-panel">
            <h2>Who is it for?</h2>
            <p>{p.name} is built for:</p>
            <ul className="pr-tags">
              {p.audience.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>

          <div className="pr-panel">
            <h2>How it works</h2>
            <ol className="pr-steps">
              {p.steps.map((s, i) => (
                <li key={s.title}>
                  <b>{i + 1}</b>
                  <div>
                    <h4>{s.title}</h4>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <WhySection />
      <Faqs items={p.faqs} />
      <Cta title={`Ready to try ${p.name}?`} text="Book a free demo and see how it fits your business." />

      {/* OTHER PRODUCTS */}
      <section className="pr-section">
        <div className="pr-wrap">
          <SectionHead title="Explore More Products" />
          <div className="pr-grid">
            {others.map((o) => (
              <ProductCard key={o.slug} product={o} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
