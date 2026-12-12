import { billingCore, type Product } from "@/lib/products";
import ProductIcon from "./ProductIcon";
import RevealInit from "./RevealInit";

// Common features of every billing software, with animation (pure CSS).
export function BillingCore({ title = "Built into Every Billing Software" }: { title?: string }) {
  return (
    <section className="pr-section pr-bill">
      <RevealInit />
      <span className="pr-orb pr-orb-a" /><span className="pr-orb pr-orb-b" />
      <div className="pr-wrap">
        <div className="pr-bill-head" data-reveal>
          <h2>{title}</h2>
          <p>Whether it is a grocery store, textile showroom, restaurant or pharmacy, you get all of this.</p>
        </div>
        <div className="pr-bill-grid">
          {billingCore.map((f, i) => (
            <div key={f.title} className="pr-bill-card" data-reveal style={{ animationDelay: `${i * 0.07}s` }}>
              <span className="pr-bill-ico"><ProductIcon name={f.icon} size={22} /></span>
              <h4>{f.title}</h4>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Features that belong only to this product.
export function UniqueFeatures({ p }: { p: Product }) {
  if (!p.unique?.length) return null;
  return (
    <section className="pr-section pr-uniq">
      <RevealInit />
      <div className="pr-wrap">
        <div className="pr-bill-head" data-reveal>
          <h2>Only in {p.name.replace(/ Software$/, "")}</h2>
          <p>Features made specially for this business.</p>
        </div>
        <div className="pr-uniq-grid">
          {p.unique.map((f, i) => (
            <div key={f.title} className="pr-uniq-card" data-reveal style={{ animationDelay: `${i * 0.1}s` }}>
              <span className="pr-uniq-ico"><ProductIcon name={f.icon} size={24} /></span>
              <h4>{f.title}</h4>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
