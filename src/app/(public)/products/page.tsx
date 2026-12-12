import type { Metadata } from "next";
import Link from "next/link";
import "./products.css";
import { commonFeatures, generalFaqs, getStarted, products } from "@/lib/products";
import HeroShowcase from "@/components/HeroShowcase";
import ProductGrid from "@/components/ProductGrid";
import ProductIcon from "@/components/ProductIcon";
import { BillingCore } from "@/components/BillingFeatures";
import { Cta, Faqs, SectionHead, WhySection } from "@/components/sections";

export const metadata: Metadata = {
  title: "Products | Atriowings Technologies",
  description:
    "Software for grocery, textile, hotel and pharmacy billing, HMS, HRMS, academy, franchise, temple and business growth associations.",
};

export default function ProductsPage() {
  return (
    <main className="pr-page">
      {/* HERO */}
      <section className="pr-hero">
        <div className="pr-wrap pr-hero-grid pr-hero-grid-wide">
          <div className="pr-reveal">
            <span className="pr-pill">OUR PRODUCTS</span>
            <h1>
              Innovative Software
              <br />
              <em>Products for Your Business</em>
            </h1>
            <p>
              Explore our powerful software solutions designed to simplify operations and accelerate
              your business growth. Pick a dashboard on the right to preview it.
            </p>
            <div className="pr-hero-cta">
              <a href="#all-products" className="pr-btn pr-btn-dark">
                Explore Products &rarr;
              </a>
              <Link href="/contact" className="pr-btn pr-btn-light">
                Talk to Us
              </Link>
            </div>
            <div className="pr-count">
              <strong>{products.length}</strong> ready-to-use software products
            </div>
          </div>
          <div className="pr-hero-visual">
            <HeroShowcase />
          </div>
        </div>
      </section>

      {/* COMMON FEATURES STRIP */}
      <section className="pr-strip-wrap">
        <div className="pr-wrap">
          <ul className="pr-strip">
            {commonFeatures.map((f) => (
              <li key={f.title}>
                <ProductIcon name={f.icon} size={18} />
                {f.title}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BillingCore />

      {/* ALL PRODUCTS */}
      <section className="pr-section" id="all-products">
        <div className="pr-wrap">
          <SectionHead
            title="All Software Products"
            text="Pick the product that fits your business. Each one can be customised to your needs."
          />
          <ProductGrid />
        </div>
      </section>

      <WhySection />

      {/* HOW TO GET STARTED */}
      <section className="pr-section">
        <div className="pr-wrap">
          <SectionHead title="How to Get Started" center />
          <ol className="pr-start">
            {getStarted.map((s, i) => (
              <li key={s.title}>
                <b>{i + 1}</b>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faqs items={generalFaqs} />
      <Cta title="Not sure which product is right for you?" text="Tell us about your business and we will suggest the best fit, with a free demo." />
    </main>
  );
}
