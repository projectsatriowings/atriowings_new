import { Fragment } from "react";
import { categories, products } from "@/lib/products";
import ProductCard from "./ProductCard";

// Pure CSS category filter (JS illa).
export default function ProductGrid() {
  const css = categories
    .map(
      (c) =>
        `.pr-products:has(#cat-${c.id}:checked) .pr-card:not([data-cat="${c.id}"]){display:none}` +
        `.pr-products:has(#cat-${c.id}:checked) label[for="cat-${c.id}"]{background:var(--pr-navy);color:#fff;border-color:var(--pr-navy)}`
    )
    .join("") + `.pr-products:has(#cat-all:checked) label[for="cat-all"]{background:var(--pr-navy);color:#fff;border-color:var(--pr-navy)}`;

  return (
    <div className="pr-products">
      <style>{css}</style>
      <div className="pr-filter" role="radiogroup" aria-label="Filter products by category">
        <input type="radio" name="cat" id="cat-all" className="pr-sr" defaultChecked />
        <label htmlFor="cat-all">All <b>{products.length}</b></label>
        {categories.map((c) => (
          <Fragment key={c.id}>
            <input type="radio" name="cat" id={`cat-${c.id}`} className="pr-sr" />
            <label htmlFor={`cat-${c.id}`}>
              {c.label} <b>{products.filter((p) => p.category === c.id).length}</b>
            </label>
          </Fragment>
        ))}
      </div>
      <div className="pr-grid">
        {products.map((p, i) => (
          <ProductCard key={p.slug} product={p} delay={(i % 3) * 0.08} />
        ))}
      </div>
    </div>
  );
}
