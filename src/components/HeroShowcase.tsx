"use client";

import Link from "next/link";
import { Fragment, useEffect, useState } from "react";
import { heroProducts as products } from "@/lib/products";
import ScreenFrame from "./ScreenFrame";

const DELAY = 4000; // ms per dashboard

// Dashboards change automatically. Hover, focus or a tab click pauses/restarts it.
export default function HeroShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % products.length), DELAY);
    return () => clearTimeout(t);
  }, [active, paused]);

  const css = products
    .map(
      (_, i) =>
        `.pr-show:has(#sh-${i}:checked) .pr-slide-${i}{opacity:1;visibility:visible;transform:none;z-index:2}` +
        `.pr-show:has(#sh-${i}:checked) label[for="sh-${i}"]{background:var(--pr-navy);color:#fff;border-color:var(--pr-navy)}`
    )
    .join("");

  return (
    <div
      className="pr-show"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <style>{css}</style>
      <div className="pr-show-stage">
        {products.map((p, i) => (
          <div key={p.slug} className={`pr-slide pr-slide-${i}`}>
            <Link href={`/products/${p.slug}`} aria-label={`Open ${p.name}`}>
              <ScreenFrame product={p} priority={i === 0} />
            </Link>
            <span className="pr-float pr-float-a">{p.highlights[0]}</span>
            <span className="pr-float pr-float-b">{p.highlights[1]}</span>
          </div>
        ))}
      </div>
      <div className="pr-show-tabs" role="radiogroup" aria-label="Choose a dashboard to preview">
        {products.map((p, i) => (
          <Fragment key={p.slug}>
            <input
              type="radio"
              name="show"
              id={`sh-${i}`}
              className="pr-sr"
              checked={active === i}
              onChange={() => setActive(i)}
            />
            <label htmlFor={`sh-${i}`}>{p.name.replace(/ Software$/, "")}</label>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
