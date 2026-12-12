"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import "@/app/(public)/products/products.css";
import { products } from "@/lib/products";
import ProductIcon from "./ProductIcon";

export default function ProductsDropdown({ useLightText = false }: { useLightText?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pointer = useRef("mouse");

  // page maarina dropdown close aagum
  useEffect(() => setOpen(false), [pathname]);

  // veliya click / Esc -> close
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const enter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return; // touch-la hover illa
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const leave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  const active = pathname.startsWith("/products");

  return (
    <div className="pr-dd" ref={ref} onPointerEnter={enter} onPointerLeave={leave}>
      <button
        type="button"
        className={`pr-dd-btn ${active || open ? "is-active" : ""}`}
        style={useLightText && !active && !open ? { color: "rgba(255, 255, 255, 0.9)" } : undefined}
        aria-expanded={open}
        aria-haspopup="true"
        onPointerDown={(e) => (pointer.current = e.pointerType)}
        // mouse-la hover-ke open aagirukum, so click-na open-la irukkattum; touch-la toggle
        onClick={() => setOpen((o) => (pointer.current === "mouse" ? true : !o))}
      >
        Products <ChevronDown size={14} className={open ? "rot" : ""} />
      </button>

      <div className={`pr-dd-panel ${open ? "is-open" : ""}`} role="menu">
        <div className="pr-dd-grid">
          {products.map((p) => (
            <Link key={p.slug} href={`/products/${p.slug}`} className="pr-dd-item" role="menuitem">
              <ProductIcon name={p.icon} size={16} />
              <span>{p.name}</span>
            </Link>
          ))}
        </div>
        <Link href="/products" className="pr-dd-all">
          View all products &rarr;
        </Link>
      </div>
    </div>
  );
}
