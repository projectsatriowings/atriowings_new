import Link from "next/link";
import { categories, type Product } from "@/lib/products";
import ProductIcon from "./ProductIcon";
import ScreenFrame from "./ScreenFrame";

export default function ProductCard({ product: p, delay = 0 }: { product: Product; delay?: number }) {
  const cat = categories.find((c) => c.id === p.category)?.label;
  const content = (
    <>
      <div className="pr-card-img">
        <ScreenFrame product={p} />
        <span className="pr-card-cat">{cat}</span>
      </div>
      <div className="pr-card-body">
        <div className="pr-card-title">
          <span className="pr-ico">
            <ProductIcon name={p.icon} size={20} />
          </span>
          <h3>{p.name}</h3>
        </div>
        <p>{p.short}</p>
        <span className="pr-card-link">Explore Product &rarr;</span>
      </div>
    </>
  );

  if (p.externalUrl) {
    return (
      <a
        href={p.externalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="pr-card pr-reveal"
        data-cat={p.category}
        style={{ animationDelay: `${delay}s`, ["--acc" as string]: p.accent }}
      >
        {content}
      </a>
    );
  }

  return (
    <Link
      href={`/products/${p.slug}`}
      className="pr-card pr-reveal"
      data-cat={p.category}
      style={{ animationDelay: `${delay}s`, ["--acc" as string]: p.accent }}
    >
      {content}
    </Link>
  );
}
