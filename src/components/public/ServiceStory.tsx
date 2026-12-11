"use client";

import { useState, useEffect, useRef, type RefObject } from "react";

const IMG: Record<string, string> = {
  textile: "/img/products/textile.jpg",
  retail: "/img/products/retail.jpg",
  pharmacy: "/img/products/pharmacy.jpg",
  growth: "/img/products/growth.jpg",
  franchise: "/img/products/franchise.jpg",
  academy: "/img/products/academy.jpg",
  hrms: "/img/products/hrms.jpg",
  hms: "/img/products/hms.jpg",
  temple: "/img/products/temple.jpg",
  restaurant: "/img/products/restaurant.jpg",
};

const NAVY = "#005A8C";
const SKY = "#0084C9";
const H = { fontFamily: "Rubik, inherit", color: NAVY };

type StageTuple = [string, string, string, string[], string, string];
const STAGES: StageTuple[] = [
  [
    "Research",
    "UX Research & Workflow Mapping",
    "Study how your teams bill, record and approve today, then map where they lose time.",
    ["User interviews", "Task analysis", "Workflow maps", "Pain-point list"],
    "We sit with your cashiers, accountants and store managers to see the real day-to-day, so every screen starts from how your people actually work.",
    "Start with research",
  ],
  [
    "Flows",
    "User Flows & Sitemaps",
    "Plan every screen and path before any visual design starts.",
    ["Sitemaps", "User journeys", "Role permissions", "Navigation structure"],
    "Every role gets a clear path: what they see first, what they can approve and where they go next.",
    "See how we plan flows",
  ],
  [
    "Prototype",
    "Figma Prototyping",
    "Validate workflows and stakeholder feedback before committing engineering time.",
    ["Interactive click flows", "Multi-viewport mockups", "Micro-interaction specs", "Stakeholder review links"],
    "Click through the product on any device and share a review link with your team before a single line of code is written.",
    "View our prototypes",
  ],
  [
    "System",
    "Design Systems & Styleguides",
    "One shared source for colour, type and components.",
    ["Colour tokens", "Type scale", "Component library", "Usage rules"],
    "Colours, type and components live in one library, so every product feels like it came from the same team.",
    "Explore the design system",
  ],
  [
    "Build blocks",
    "Atomic Design Principles",
    "Modular building blocks that keep web apps, POS screens and mobile views consistent.",
    ["Atoms", "Molecules", "Organisms", "Page templates"],
    "Small reusable parts combine into complete screens, so new modules ship faster and stay consistent.",
    "See how we build",
  ],
  [
    "Hand-off",
    "Developer Hand-off",
    "Developers get measured, named and exportable screens.",
    ["Annotated specs", "Asset exports", "Component states", "Build support"],
    "Developers receive named layers, specs and exports, with design support while they build.",
    "Talk to our team",
  ],
];

type ProductTuple = [string, string, string, string, string[]];
const PRODUCTS: ProductTuple[] = [
  [
    "textile",
    "Textile Billing Software",
    "Apparel & garment ERP",
    "Garment and fabric showroom billing designed for rapid counter checkout, GST invoicing and supplier stock tracking.",
    ["Size, colour & design variant matrix", "Barcode generation & fast POS billing", "GST invoicing, returns & credit notes", "Wholesale & retail rate management"],
  ],
  [
    "retail",
    "Retail Billing Software",
    "Smart POS & store suite",
    "High-speed point of sale for supermarkets, boutiques and multi-counter retail stores.",
    ["Multi-counter touch & keyboard POS", "Barcode & thermal receipt print", "Low-stock alerts & purchase orders", "Customer loyalty & day-end tally"],
  ],
  [
    "pharmacy",
    "Pharmacy Billing Software",
    "Medical store & pharma POS",
    "Medical shop billing with batch-wise inventory, expiry tracking and GST-compliant bills.",
    ["Batch number & expiry alerts", "Salt / substitute quick search", "Schedule H/H1 prescription logs", "Automated supplier reorder lists"],
  ],
  [
    "restaurant",
    "Restaurant Billing Software",
    "Dine-in & kitchen suite",
    "Table-wise billing, takeaway and QR ordering with a live floor view for restaurants and cafés.",
    ["Live floor map & table status", "Takeaway & QR table ordering", "Kitchen order tracking", "Table-wise settle & bill"],
  ],
  [
    "temple",
    "Temple Management Software",
    "Trust & administration",
    "Seva ticketing, donation receipts, devotee records and festival accounting.",
    ["Seva, pooja & vazhipadu receipts", "Donation, hundi & trust ledgers", "Devotee registry & SMS reminders", "Festival & annadanam scheduling"],
  ],
  [
    "hrms",
    "HRMS Software",
    "Enterprise workforce",
    "Employee records, attendance, leave, payroll and self-service payslips.",
    ["Records & digital onboarding", "Attendance, shift & leave approvals", "Payroll processing & payslips", "Role-based HR workflows"],
  ],
  [
    "hms",
    "HMS Software",
    "Healthcare operations",
    "Patient records, appointments, medical billing and hospital operations on one platform.",
    ["Registration & appointment queues", "OPD / IPD records & ward tracking", "Medical, lab & pharmacy billing sync", "Clinical reports & discharge summaries"],
  ],
  [
    "growth",
    "Business Growth Management",
    "CRM & revenue suite",
    "Lead funnels, conversion analytics, follow-ups and sales targets in one place.",
    ["Lead & deal pipeline stages", "Automated follow-ups & reminders", "Revenue forecast & ROAS dashboards", "Team target tracking"],
  ],
  [
    "franchise",
    "Franchise Management Software",
    "Multi-branch operations",
    "Monitor outlet revenue, royalty settlements, stock indents and brand compliance.",
    ["Outlet-wise sales & KPI sync", "Royalty & fee calculations", "Branch stock indents & approvals", "Brand audit checklists"],
  ],
  [
    "academy",
    "Academy Management Software",
    "Education & training",
    "Student onboarding, batch timetables, attendance, fee receipts and exam reports.",
    ["Admissions & inquiry CRM", "Batch & faculty timetables", "Instalment receipts & due alerts", "Attendance & progress dashboards"],
  ],
];

const TOP = 80; // height of your fixed header
const FULL = `calc(100vh - ${TOP}px)`;
const clamp = (v: number): number => Math.max(0, Math.min(1, v));

function useProgress(): [RefObject<HTMLElement | null>, number] {
  const ref = useRef<HTMLElement | null>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      if (!ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const denom = r.height - window.innerHeight + TOP;
      if (denom <= 0) return;
      setP(clamp((TOP - r.top) / denom));
    };
    on();
    window.addEventListener("scroll", on, true);
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on, true);
      window.removeEventListener("resize", on);
    };
  }, []);
  return [ref, p];
}

const HERO_IMG: Record<string, string> = {
  retail: "/img/hero/retail.jpg",
  academy: "/img/hero/academy.jpg",
  hrms: "/img/hero/hrms.jpg",
  hms: "/img/hero/hms.jpg",
};

type HeroTuple = [string, string, string, string, string, string, string, string, string];
const HERO: HeroTuple[] = [
  [
    "01",
    "RETAIL POS",
    "SMART POS & STORE SUITE",
    "High-speed point of sale for supermarkets, boutiques and multi-counter retail stores.",
    "retail",
    "#EEF6FB",
    NAVY,
    SKY,
    "50% 40%",
  ],
  [
    "02",
    "HRMS",
    "ENTERPRISE WORKFORCE",
    "Employee records, attendance, leave, payroll and self-service payslips.",
    "hrms",
    "#D3EAF7",
    NAVY,
    SKY,
    "50% 40%",
  ],
  [
    "03",
    "ACADEMY",
    "EDUCATION & TRAINING",
    "Student onboarding, batch timetables, attendance, fee receipts and exam reports.",
    "academy",
    "#0A5F94",
    "#ffffff",
    "#8FD3F5",
    "50% 30%",
  ],
  [
    "04",
    "HOSPITAL",
    "HEALTHCARE OPERATIONS",
    "Patient records, appointments, medical billing and hospital operations on one platform.",
    "hms",
    "#0b1e3f",
    "#ffffff",
    "#8FD3F5",
    "50% 40%",
  ],
];

function Hero() {
  return (
    <section className="relative overflow-hidden" aria-label="Featured products">
      <style>{`
        .hero4{display:grid;grid-template-columns:repeat(4,1fr);height:${FULL};min-height:620px}
        .hero4 .pnl{position:relative;overflow:hidden;display:flex;flex-direction:column;padding:92px 40px 0}
        .hero4 .pimg{transition:transform .9s cubic-bezier(.2,.7,.2,1)}
        .hero4 .pnl:hover .pimg{transform:scale(1.05)}
        .hero4 .rise{opacity:0;animation:rise .8s cubic-bezier(.2,.7,.2,1) forwards}
        .hero4 .cta{transition:background .25s,transform .25s}
        .hero4 .cta:hover{transform:translateX(3px)}
        @keyframes rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
        @media(max-width:1023px){.hero4{grid-template-columns:repeat(2,1fr);height:auto}.hero4 .pnl{min-height:640px}}
        @media(max-width:639px){.hero4{grid-template-columns:1fr}.hero4 .pnl{padding:84px 24px 0}}
        @media(min-width:1024px){
          .hero4{display:flex}
          .hero4 .pnl{flex:1 1 0;min-width:0;transition:flex .8s cubic-bezier(.2,.7,.2,1)}
          .hero4 .pnl:hover,.hero4 .pnl:focus-within{flex:3.2 1 0}
          .hero4 .rise{min-width:330px}
          .hero4 .more{transition:opacity .4s ease}
          .hero4 .cta.more{transition:opacity .4s ease,background .25s,transform .25s}
          .hero4:hover .pnl:not(:hover) .more{opacity:0 !important;pointer-events:none}
        }
        @media (prefers-reduced-motion:reduce){.hero4 .rise{animation:none;opacity:1}.hero4 .pimg{transition:none}}
      `}</style>
      <h1 className="sr-only">We design software people enjoy using</h1>
      <div className="hero4">
        {HERO.map(([num, title, sub, text, key, bg, fg, ac, pos], k) => (
          <article key={num} className="pnl" tabIndex={0} style={{ background: bg, color: fg }}>
            {k === 0 && (
              <div
                className="absolute z-10 font-black text-2xl"
                style={{ left: 40, top: 28, color: SKY, fontFamily: H.fontFamily }}
              >
                Atriowings
              </div>
            )}
            {k === 3 && (
              <div
                className="absolute z-10 text-[10px] font-bold uppercase"
                style={{
                  right: 28,
                  top: 28,
                  letterSpacing: "0.22em",
                  fontFamily: "ui-monospace, monospace",
                  border: "1px solid rgba(255,255,255,.25)",
                  borderRadius: 999,
                  padding: "8px 16px",
                }}
              >
                Four featured products
              </div>
            )}
            <div className="relative z-10 rise" style={{ animationDelay: `${k * 120}ms` }}>
              <div
                className="flex items-center gap-3 text-xs font-bold"
                style={{ fontFamily: "ui-monospace, monospace", letterSpacing: "0.15em", opacity: 0.8 }}
              >
                {num}
                <span style={{ width: 28, height: 1, background: "currentColor" }} />
              </div>
              <h2
                className="font-black leading-none mt-8 break-words"
                style={{
                  fontFamily: H.fontFamily,
                  fontSize: "clamp(32px,3vw,56px)",
                  letterSpacing: "0.01em",
                }}
              >
                {title}
              </h2>
              <div
                className="mt-4 text-xs font-bold"
                style={{
                  color: ac,
                  letterSpacing: "0.25em",
                  fontFamily: "ui-monospace, monospace",
                }}
              >
                {sub}
              </div>
              <p className="more mt-6 text-base max-w-xs" style={{ opacity: 0.85, lineHeight: 1.6 }}>
                {text}
              </p>
              <a
                href="#products"
                className="cta more inline-flex items-center gap-3 mt-8 rounded-full text-xs font-bold uppercase"
                style={{
                  padding: "13px 24px",
                  letterSpacing: "0.15em",
                  border: `1px solid ${fg}33`,
                  background: `${fg}0d`,
                  color: fg,
                }}
              >
                Explore product <span aria-hidden="true">→</span>
              </a>
            </div>
            <div
              className="absolute inset-x-0 bottom-0 pointer-events-none overflow-hidden"
              style={{ height: "52%" }}
            >
              <img
                src={HERO_IMG[key]}
                alt={`${title} software in use`}
                className="pimg w-full h-full object-cover"
                style={{
                  objectPosition: pos,
                  WebkitMaskImage: "linear-gradient(to bottom,transparent 0,#000 42%)",
                  maskImage: "linear-gradient(to bottom,transparent 0,#000 42%)",
                }}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const BAND_FILL = [
  "linear-gradient(#0061a6,#005da3 50%,#005da2)",
  "linear-gradient(#ffffff,#ffffff 50%,#fdfdfd)",
  "linear-gradient(#024a84,#00417a 50%,#013e74)",
  "linear-gradient(#eaf3fa,#eaf3fa 50%,#e9f2f9)",
  "linear-gradient(#016bb5,#0067b0 50%,#015ea3)",
  "linear-gradient(#ffffff,#fefefe 50%,#f8fafe)",
];
const BAND_IMGS = [
  "/img/bands/research.jpg",
  "/img/bands/flows.jpg",
  "/img/bands/prototype.jpg",
  "/img/bands/system.jpg",
  "/img/bands/build-blocks.jpg",
  "/img/bands/hand-off.jpg",
];

function Bands() {
  const colors: [string, string][] = [
    ["#0084C9", "#fff"],
    ["#fff", "#0084C9"],
    ["#006BA3", "#fff"],
    ["#E6F3FA", "#005A8C"],
    ["#0084C9", "#fff"],
    ["#fff", "#0084C9"],
  ];

  return (
    <section>
      <style>{`
        .band>h2,.band .grp>p{max-width:44%}
        .band-cta{transition:transform .25s}.band-cta:hover{transform:translateX(3px)}
        @media(min-width:768px) and (max-height:780px){.band>h2{font-size:min(7vw,11vh)!important;margin-top:8px!important}.band .grp{padding-bottom:20px!important}.band .grp>p{margin-top:6px!important}.band .grp>div{margin-top:14px!important}}
        @media(max-width:767px){.band{background-size:cover,100% 100%!important;background-position:75% center,0 0!important}.band>h2,.band .grp>p{max-width:100%}.band>h2{font-size:clamp(44px,15vw,90px)!important}}
      `}</style>
      {STAGES.map(([short, name, intro, items, extra, cta], k) => (
        <div
          key={short}
          className="band sticky flex flex-col px-6 pt-3 pb-12"
          style={{
            top: TOP + k * 48,
            height: `calc(100vh - ${TOP + k * 48}px)`,
            minHeight: 480,
            overflow: "hidden",
            backgroundColor: colors[k][0],
            backgroundImage: `url(${BAND_IMGS[k]}), ${BAND_FILL[k]}`,
            backgroundRepeat: "no-repeat",
            backgroundSize: "contain, 100% 100%",
            backgroundPosition: "right center, 0 0",
            color: colors[k][1],
            borderTop: "2px solid #0084C9",
          }}
        >
          <div className="text-xl font-extrabold">{name}</div>
          <h2 className="font-black leading-none mt-6" style={{ fontSize: "clamp(48px,7vw,120px)" }}>
            {short}
          </h2>
          <div className="grp mt-auto" style={{ paddingBottom: "clamp(56px,11vh,120px)" }}>
            <p className="text-2xl max-w-2xl">{intro}</p>
            <p className="mt-4 text-lg max-w-xl" style={{ opacity: 0.9, lineHeight: 1.6 }}>
              {extra}
            </p>
            <p className="mt-4 font-bold">{items.join(", ")}</p>
            <div className="mt-8">
              <a
                href="#products"
                className="band-cta inline-flex items-center gap-3 rounded-full text-xs font-bold uppercase"
                style={{
                  padding: "14px 26px",
                  letterSpacing: "0.15em",
                  fontFamily: "ui-monospace, monospace",
                  background: colors[k][1],
                  color: colors[k][0],
                }}
              >
                {cta} <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

function Cinema() {
  const [ref, p] = useProgress();
  const pos = p * (PRODUCTS.length - 1);
  const now = Math.round(pos);
  const [, title, , text] = PRODUCTS[now] ?? PRODUCTS[0];

  return (
    <section
      id="products"
      ref={ref}
      className="relative scroll-mt-20"
      style={{ height: `${PRODUCTS.length * 70}vh`, background: "#fff" }}
    >
      <div className="sticky overflow-hidden text-center" style={{ top: TOP, height: FULL, color: SKY }}>
        <div className="relative mx-auto mt-8 max-w-3xl" style={{ height: "58%" }}>
          {PRODUCTS.map(([key, name], k) => {
            const d = k - pos;
            return (
              <div
                key={key}
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  opacity: clamp(1 - Math.abs(d) * 1.5),
                  transform: `scale(${d < 0 ? 1 - d * 2 : 1 - clamp(d) * 0.65})`,
                }}
              >
                {IMG[key] ? (
                  <img
                    src={IMG[key]}
                    alt={name}
                    className="max-w-full max-h-full w-full h-full object-contain"
                  />
                ) : (
                  <span className="text-5xl font-black">{name}</span>
                )}
              </div>
            );
          })}
        </div>
        <h2 className="text-3xl md:text-6xl font-black mt-6 px-4">{title}</h2>
        <p className="mt-4 text-lg md:text-xl text-slate-600 max-w-2xl mx-auto px-4">{text}</p>
      </div>
    </section>
  );
}

const CLOUDS = [
  "/img/clouds/cloud-1.webp",
  "/img/clouds/cloud-2.webp",
  "/img/clouds/cloud-3.webp",
];

const SHOPS: [string, string][] = [
  ["Retail", "/img/shops/retail.webp"],
  ["Pharmacy", "/img/shops/pharmacy.webp"],
  ["Restaurant", "/img/shops/restaurant.webp"],
  ["Hospital", "/img/shops/hospital.webp"],
  ["Academy", "/img/shops/academy.webp"],
];

const SOFTWARE = [
  "Retail Billing Software",
  "Pharmacy Billing Software",
  "Restaurant Billing Software",
  "Hospital Management Software",
  "Academy Management Software",
];
const SIZE = [0.94, 0.92, 1.23, 1.26, 1.15];
const SKY_CLOUDS: [number, number, number, number, number, number][] = [
  [0, 2, 520, 90, 20, 1],
  [1, 16, 340, 130, 85, 0.85],
  [2, 7, 420, 110, 60, 0.95],
  [1, 30, 260, 160, 30, 0.7],
  [0, 36, 300, 140, 110, 0.75],
];

function Town() {
  const [ref, p] = useProgress();
  const townNavy = "#0b1e3f";
  const light = p > 0.55;
  const [active, setActive] = useState<number | null>(null);

  return (
    <section ref={ref} className="relative" style={{ height: "260vh" }}>
      <style>{`@keyframes drift{from{left:-40%}to{left:105%}}@keyframes bob{50%{transform:translateY(-10px)}}.bld{max-height:42vh}@media (prefers-reduced-motion:reduce){.live{animation-play-state:paused!important}}`}</style>
      <div
        className="sticky flex flex-col overflow-hidden"
        style={{
          top: TOP,
          height: FULL,
          background: `linear-gradient(hsl(${215 - p * 8},72%,${30 + p * 28}%), hsl(205,80%,${55 + p * 33}%))`,
        }}
      >
        <div
          className="absolute pointer-events-none rounded-full"
          style={{
            left: "7%",
            top: `${55 - clamp(p * 1.4) * 48}%`,
            width: 110,
            height: 110,
            opacity: clamp(p * 4 + 0.15),
            background: "radial-gradient(circle,#fffef2 0%,#ffe66b 55%,#ffc21a 100%)",
            boxShadow: "0 0 40px 18px #ffe58acc, 0 0 130px 70px #ffd45a66",
          }}
        />
        {SKY_CLOUDS.map(([c, top, w, secs, start, o], k) => (
          <img
            key={k}
            src={CLOUDS[c]}
            alt=""
            className="live absolute pointer-events-none"
            style={{
              top: `${top}%`,
              width: w,
              maxWidth: "none",
              opacity: o * (0.55 + p * 0.45),
              animation: `drift ${secs}s -${start}s linear infinite`,
            }}
          />
        ))}
        <div
          className="relative text-center px-4 pt-8"
          style={{ color: light ? townNavy : "#fff" }}
        >
          <h2 className="text-3xl md:text-6xl font-black">Software that keeps a city running</h2>
        </div>
        <div className="relative mt-auto w-full overflow-x-auto overflow-y-hidden">
          <div style={{ minWidth: 640, paddingTop: 150 }}>
            <div
              className="relative flex items-end justify-center gap-x-2 max-w-7xl mx-auto px-2"
              style={{ zIndex: 1, marginBottom: -10 }}
            >
              {SHOPS.map(([name, src], k) => {
                const up = clamp((p - 0.2) * 4 - k * 0.4);
                const show = active === k && up > 0.9;
                const side =
                  k === 0
                    ? { left: 0 }
                    : k === 4
                      ? { right: 0 }
                      : { left: "50%", marginLeft: -140 };
                return (
                  <div
                    key={name}
                    className="relative min-w-0 cursor-pointer"
                    style={{ flex: SIZE[k] }}
                    tabIndex={0}
                    aria-label={SOFTWARE[k]}
                    onMouseEnter={() => setActive(k)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(k)}
                    onBlur={() => setActive(null)}
                    onClick={() => setActive(k)}
                  >
                    <div
                      className="absolute pointer-events-none z-10"
                      style={{
                        ...side,
                        bottom: "100%",
                        marginBottom: -30,
                        width: 280,
                        height: 170,
                        opacity: show ? 1 : 0,
                        transform: show ? "none" : "translateY(30px) scale(.6)",
                        transformOrigin: "50% 100%",
                        transition:
                          "opacity .35s, transform .55s cubic-bezier(.3,1.5,.5,1)",
                      }}
                    >
                      {[0, 1].map((n) => (
                        <img
                          key={n}
                          src={CLOUDS[0]}
                          alt=""
                          className="absolute inset-0 w-full h-full"
                        />
                      ))}
                      <div
                        className="absolute w-full text-center font-black text-lg leading-6"
                        style={{ top: "47%", color: townNavy }}
                      >
                        <div className="mx-auto" style={{ width: 170 }}>
                          {SOFTWARE[k]}
                        </div>
                      </div>
                    </div>
                    <div className="overflow-hidden">
                      <img
                        src={src}
                        alt={`Atriowings ${name.toLowerCase()} building`}
                        className="bld block w-full object-contain object-bottom"
                        style={{
                          transform: `translateY(${(1 - up) * 101}%)`,
                          opacity: up > 0 ? 1 : 0,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div>
              <div
                style={{
                  height: 14,
                  background: "repeating-linear-gradient(90deg,#d1d5db 0 46px,#9ca3af 46px 48px)",
                  borderBottom: "4px solid #6b7280",
                }}
              />
              <div
                className="relative"
                style={{ height: 70, background: "linear-gradient(#4b5563,#1f2937)" }}
              >
                <div
                  className="absolute w-full"
                  style={{
                    bottom: 18,
                    height: 5,
                    background: "repeating-linear-gradient(90deg,#fff 0 40px,transparent 40px 70px)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ServiceStory() {
  return (
    <div className="bg-white pt-20">
      <Hero />
      <Bands />
      <Cinema />
      <Town />
    </div>
  );
}
