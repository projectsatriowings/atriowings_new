export interface ProductSoftwareItem {
  id: string;
  name: string;
  shortTag: string;
  category: string;
  description: string;
  highlights: string[];
  accent: string;
  imageUrl: string;
}

export interface VideoShowcaseItem {
  id: string;
  title: string;
  format: string;
  category: string;
  description: string;
  src: string;
}

export interface AdvantagePillar {
  title: string;
  description: string;
  metric: string;
}

export const PRODUCT_DESIGN_SOFTWARE: ProductSoftwareItem[] = [
  {
    id: "textile-billing",
    name: "Textile Billing Software",
    shortTag: "Apparel & Garment ERP",
    category: "Billing & Inventory",
    description:
      "End-to-end garment and fabric showroom billing UI designed for rapid counter checkout, size/color matrix barcodes, GST invoicing, and supplier stock tracking.",
    highlights: [
      "Size, Color & Design Variant Matrix",
      "Barcode Generation & Fast POS Billing",
      "GST Invoicing, Returns & Credit Notes",
      "Wholesale & Retail Rate Management",
    ],
    accent: "from-[#06a3da] to-[#2563eb]",
    imageUrl: "/img/Services/product1.webp",
  },
  {
    id: "retail-billing",
    name: "Retail Billing Software",
    shortTag: "Smart POS & Store Suite",
    category: "Retail & Supermarket",
    description:
      "High-speed point-of-sale interface built for supermarkets, boutiques, and multi-counter retail stores with real-time stock alerts and daily profit dashboards.",
    highlights: [
      "Multi-Counter Touch & Keyboard POS",
      "Instant Barcode & Thermal Receipt Print",
      "Low-Stock Alerts & Purchase Orders",
      "Customer Loyalty & Day-End Tally",
    ],
    accent: "from-[#6366f1] to-[#8b5cf6]",
    imageUrl: "/img/Services/product2.webp",
  },
  {
    id: "pharmacy-billing",
    name: "Pharmacy Billing Software",
    shortTag: "Medical Store & Pharma POS",
    category: "Healthcare Retail",
    description:
      "Intuitive medical shop billing interface featuring batch-wise inventory, expiry date tracking, schedule drug alerts, and HSN/GST-compliant pharmacy bills.",
    highlights: [
      "Batch Number & Expiry Date Alerts",
      "Salt / Substitute Quick Search",
      "Schedule H/H1 Prescription Logs",
      "Automated Supplier Reorder Lists",
    ],
    accent: "from-[#10b981] to-[#059669]",
    imageUrl: "/img/Services/product3.webp",
  },
  {
    id: "temple-management",
    name: "Temple Management Software",
    shortTag: "Seva, Donation & Trust ERP",
    category: "Trust & Religious",
    description:
      "Thoughtfully structured devotional administration platform simplifying archana/seva ticketing, hundi & donation receipts, devotee records, and festival accounting.",
    highlights: [
      "Seva, Pooja & Vazhipadu Counter Receipts",
      "Donation, Hundi & Trust Ledger Reports",
      "Devotee Registry & SMS Reminders",
      "Festival & Annadanam Scheduling",
    ],
    accent: "from-[#f59e0b] to-[#ea580c]",
    imageUrl: "/img/Services/product4.webp",
  },
  {
    id: "hrms",
    name: "HRMS",
    shortTag: "Human Resource Management System",
    category: "Enterprise Workforce",
    description:
      "Clean, role-based workforce portal covering employee onboarding, biometric & shift attendance, leave workflows, automated payroll processing, and self-service payslips.",
    highlights: [
      "Employee Profiles & Digital Onboarding",
      "Attendance, Shift & Leave Approvals",
      "Automated Payroll, PF & ESI Slips",
      "Performance Reviews & HR Analytics",
    ],
    accent: "from-[#0ea5e9] to-[#6366f1]",
    imageUrl: "/img/Services/Productimgdesignimg2.webp",
  },
  {
    id: "hms",
    name: "HMS",
    shortTag: "Hospital Management System",
    category: "Healthcare Operations",
    description:
      "Unified clinical and administrative interface connecting OPD/IPD patient registration, doctor scheduling, lab & pharmacy billing, bed occupancy, and discharge summaries.",
    highlights: [
      "OPD / IPD Registration & Token Queue",
      "Doctor Appointments & EMR History",
      "Lab, Radiology & Ward Billing Sync",
      "Insurance Claims & Discharge Reports",
    ],
    accent: "from-[#ec4899] to-[#8b5cf6]",
    imageUrl: "/img/Services/product2.webp",
  },
];

export const VIDEO_ADS_SHOWCASE: VideoShowcaseItem[] = [
  {
    id: "video-1",
    title: "Brand Launch Promo Reel",
    format: "Social Ad Reel",
    category: "Motion & Commercial",
    description:
      "High-energy brand commercial cut with dynamic pacing, hook-first opening frames, and crisp typography.",
    src: encodeURI("/WhatsApp Unknown 2026-12-05 at 3.32.15 PM/WhatsApp Video 2026-12-05 at 3.25.25 PM.mp4"),
  },
  {
    id: "video-2",
    title: "Product Spotlight Ad",
    format: "Performance Video Ad",
    category: "Meta & Instagram Ads",
    description:
      "Conversion-focused product showcase engineered to capture viewer attention within the first 3 seconds.",
    src: encodeURI("/WhatsApp Unknown 2026-12-05 at 3.32.15 PM/WhatsApp Video 2026-12-05 at 3.25.25 PM (1).mp4"),
  },
  {
    id: "video-3",
    title: "Corporate Motion Explainer",
    format: "Brand Story",
    category: "Motion Graphics",
    description:
      "Structured corporate narrative combining visual transitions, color grading, and branded call-to-action end cards.",
    src: encodeURI("/WhatsApp Unknown 2026-12-05 at 3.32.15 PM/WhatsApp Video 2026-12-05 at 3.25.25 PM (2).mp4"),
  },
  {
    id: "video-4",
    title: "Campaign Hook & Offer Cut",
    format: "Short-Form Reel",
    category: "Reels & Shorts",
    description:
      "Fast-paced promotional edit crafted for sound-off social feeds with bold visual cues and rhythmic cuts.",
    src: encodeURI("/WhatsApp Unknown 2026-12-05 at 3.32.15 PM/WhatsApp Video 2026-12-05 at 3.25.26 PM.mp4"),
  },
  {
    id: "video-5",
    title: "Digital Service Highlight",
    format: "Commercial Edit",
    category: "Social Media Video",
    description:
      "Clean visual storytelling highlighting key service value propositions with balanced audio mixing.",
    src: encodeURI("/WhatsApp Unknown 2026-12-05 at 3.32.15 PM/WhatsApp Video 2026-12-05 at 3.25.26 PM (1).mp4"),
  },
  {
    id: "video-6",
    title: "High-Retention Ad Creative",
    format: "Paid Campaign Asset",
    category: "YouTube & Meta Ads",
    description:
      "Performance ad creative tailored to maximize click-through rates and lower cost per lead across social channels.",
    src: encodeURI("/WhatsApp Unknown 2026-12-05 at 3.32.15 PM/WhatsApp Video 2026-12-05 at 3.25.26 PM (2).mp4"),
  },
];

export const DIGITAL_MARKETING_ADVANTAGES: AdvantagePillar[] = [
  {
    title: "Targeted Audience",
    metric: "High-Intent Reach",
    description:
      "We focus on warm, high-intent audiences across Search, Meta, and LinkedIn rather than wasting budgets on generic impressions.",
  },
  {
    title: "Conversion Focus",
    metric: "Low CPA",
    description:
      "Every campaign and landing page funnel is optimized around conversion rate optimization (CRO), lower cost-per-acquisition, and qualified leads.",
  },
  {
    title: "SEO & Human Content",
    metric: "Organic Authority",
    description:
      "We combine technical SEO, Google Search Console audits, keyword intent mapping, and 100% human-written articles that rank and convert.",
  },
  {
    title: "Routine A/B Testing & Audits",
    metric: "Transparent ROI",
    description:
      "We continuously test ad creatives, headlines, and landing pages while giving you honest access to spending logs, GA4 metrics, and weekly ROI breakdowns.",
  },
];
