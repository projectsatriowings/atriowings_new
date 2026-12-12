"use client";
import { useEffect } from "react";

// Cards animate when they scroll into view. Needs no props; place once inside the section.
export default function RevealInit() {
  useEffect(() => {
    document.documentElement.classList.add("pr-js");
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
