import Link from "next/link";
import { whyAtriowings } from "@/lib/products";
import ProductIcon from "./ProductIcon";

export function SectionHead({ title, text, center = false }: { title: string; text?: string; center?: boolean }) {
  return (
    <div className={`pr-sec-head ${center ? "center" : ""}`}>
      <h2>{title}</h2>
      <span className="pr-line" />
      {text && <p>{text}</p>}
    </div>
  );
}

export function WhySection() {
  return (
    <section className="pr-section">
      <div className="pr-wrap">
        <SectionHead title="Why Atriowings" text="Software built around how your business really runs." />
        <div className="pr-why">
          {whyAtriowings.map((w) => (
            <div key={w.title} className="pr-why-item">
              <span className="pr-ico">
                <ProductIcon name={w.icon} size={22} />
              </span>
              <h4>{w.title}</h4>
              <p>{w.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faqs({ items, title = "Frequently Asked Questions" }: { items: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="pr-section">
      <div className="pr-wrap pr-narrow">
        <SectionHead title={title} center />
        {items.map((f) => (
          <details key={f.q} className="pr-faq">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Cta({ title, text }: { title: string; text: string }) {
  return (
    <section className="pr-section">
      <div className="pr-wrap">
        <div className="pr-cta">
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <Link href="/contact" className="pr-btn pr-btn-white">
            Book a Free Demo &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
