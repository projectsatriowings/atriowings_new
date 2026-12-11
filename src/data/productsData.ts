export type ProductFilterGroup =
  | "All Products"
  | "Billing & POS"
  | "ERP & Operations"
  | "Healthcare & Temple"
  | "Growth & Education";

export interface AtriowingsProductItem {
  id: string;
  /** Matching id in HOME_SOFTWARE_CATEGORIES for deep-linking from homepage */
  solutionKey?: string;
  name: string;
  shortTag: string;
  category: string;
  filterGroup: Exclude<ProductFilterGroup, "All Products">;
  description: string;
  overview: string;
  highlights: string[];
  idealFor: string[];
  accent: string;
  imageUrl: string;
}

export const PRODUCT_FILTER_TABS: ProductFilterGroup[] = [
  "All Products",
  "Billing & POS",
  "ERP & Operations",
  "Healthcare & Temple",
  "Growth & Education",
];

export const ATRIOWINGS_PRODUCTS: AtriowingsProductItem[] = [
  {
    id: "textile-billing",
    solutionKey: "billing-pos",
    name: "Textile Billing Software",
    shortTag: "Apparel & Garment ERP",
    category: "Billing & Inventory",
    filterGroup: "Billing & POS",
    description:
      "End-to-end garment and fabric showroom billing system engineered for rapid counter checkout, size/color matrix barcodes, GST invoicing, and supplier stock tracking.",
    overview:
      "Built specifically for textile showrooms, saree houses, and garment wholesalers, combining fast barcode billing counters with variant-level stock visibility and clean GST compliance.",
    highlights: [
      "Size, Color & Design Variant Matrix",
      "Barcode Generation & Fast POS Billing",
      "GST Invoicing, Returns & Credit Notes",
      "Wholesale & Retail Rate Management",
    ],
    idealFor: ["Textile Showrooms", "Apparel Boutiques", "Garment Wholesalers"],
    accent: "from-[#06a3da] to-[#2563eb]",
    imageUrl: "/img/products/textile-billing-real.jpg",
  },
  {
    id: "retail-billing",
    solutionKey: "billing-pos",
    name: "Retail Billing Software",
    shortTag: "Smart POS & Store Suite",
    category: "Retail & Supermarket",
    filterGroup: "Billing & POS",
    description:
      "High-speed point-of-sale platform built for supermarkets, boutiques, and multi-counter retail stores with real-time stock alerts and daily profit dashboards.",
    overview:
      "Keep checkout queues moving smoothly with keyboard-first POS billing, thermal receipt printing, customer loyalty credits, and instant day-end cash & UPI reconciliation.",
    highlights: [
      "Multi-Counter Touch & Keyboard POS",
      "Instant Barcode & Thermal Receipt Print",
      "Low-Stock Alerts & Purchase Orders",
      "Customer Loyalty & Day-End Tally",
    ],
    idealFor: ["Supermarkets", "Department Stores", "Multi-Counter Retail"],
    accent: "from-[#091e3e] to-[#06a3da]",
    imageUrl: "/img/products/retail-billing-real.jpg",
  },
  {
    id: "pharmacy-billing",
    solutionKey: "billing-pos",
    name: "Pharmacy Billing Software",
    shortTag: "Medical Store & Pharma POS",
    category: "Healthcare Retail",
    filterGroup: "Billing & POS",
    description:
      "Dedicated medical shop billing platform featuring batch-wise inventory, expiry date tracking, schedule drug logs, and HSN/GST-compliant pharmacy invoices.",
    overview:
      "Eliminate expired-stock losses and speed up prescription counter billing with substitute medicine suggestions, batch traceability, and automated distributor reorder reports.",
    highlights: [
      "Batch Number & Expiry Date Alerts",
      "Salt / Substitute Quick Search",
      "Schedule H/H1 Prescription Logs",
      "Automated Supplier Reorder Lists",
    ],
    idealFor: ["Retail Pharmacies", "Hospital Dispensaries", "Pharma Distributors"],
    accent: "from-[#06a3da] to-[#34ad54]",
    imageUrl: "/img/products/pharmacy-billing-real.jpg",
  },
  {
    id: "erp-solutions",
    solutionKey: "erp-solutions",
    name: "Enterprise ERP Suite",
    shortTag: "Centralized Operations ERP",
    category: "Enterprise Administration",
    filterGroup: "ERP & Operations",
    description:
      "Integrated enterprise resource planning software unifying finance, procurement, sales workflows, multi-branch reporting, and role-based approvals in one system.",
    overview:
      "Designed for growing multi-department businesses that have outgrown disconnected spreadsheets, giving leadership real-time visibility across operations, accounts, and approvals.",
    highlights: [
      "Unified Sales, Purchase & Ledger Sync",
      "Role-Based Approvals & Audit Trails",
      "Branch-Wise Executive Dashboards",
      "Custom Workflow & Module Configuration",
    ],
    idealFor: ["Growing SMEs", "Trading Enterprises", "Multi-Department Teams"],
    accent: "from-[#091e3e] to-[#0284c7]",
    imageUrl: "/img/products/erp-solutions-real.jpg",
  },
  {
    id: "inventory-management",
    solutionKey: "inventory-management",
    name: "Inventory Management Software",
    shortTag: "Stock, Purchase & Warehouse Control",
    category: "Supply & Warehouse",
    filterGroup: "ERP & Operations",
    description:
      "Real-time stock tracking, supplier purchase orders, warehouse transfers, reorder thresholds, and valuation reporting built for zero blind spots.",
    overview:
      "Track every incoming GRN, internal godown transfer, and outgoing dispatch accurately so purchasing teams never overstock slow items or run out of fast sellers.",
    highlights: [
      "Multi-Warehouse & Godown Stock Sync",
      "GRN, Purchase Orders & Vendor Tracking",
      "Minimum Stock & Reorder Threshold Alerts",
      "SKU Valuation & Movement History",
    ],
    idealFor: ["Wholesalers", "Distributors", "Warehouses & Retail Chains"],
    accent: "from-[#0284c7] to-[#06a3da]",
    imageUrl: "/img/products/inventory-management-real.jpg",
  },
  {
    id: "hrms",
    solutionKey: "hrms-software",
    name: "HRMS – Human Resource Suite",
    shortTag: "Attendance, Payroll & Workforce",
    category: "Enterprise Workforce",
    filterGroup: "ERP & Operations",
    description:
      "Comprehensive HR management platform for employee records, shift & attendance logs, leave approvals, automated payroll calculation, and downloadable payslips.",
    overview:
      "Streamline monthly HR operations with clean employee directories, shift scheduling, leave balance rules, statutory deductions, and one-click salary register exports.",
    highlights: [
      "Employee Records & Digital Onboarding",
      "Attendance, Shift & Leave Approvals",
      "Automated Payroll Processing & Payslips",
      "Role-Based HR & Performance Workflows",
    ],
    idealFor: ["Corporate Offices", "Retail & Showroom Chains", "Service Teams"],
    accent: "from-[#06a3da] to-[#1d4ed8]",
    imageUrl: "/img/products/hrms-real.jpg",
  },
  {
    id: "hms",
    solutionKey: "hms-hospital",
    name: "HMS – Hospital Management System",
    shortTag: "OPD, IPD, Billing & Clinical Flow",
    category: "Healthcare Operations",
    filterGroup: "Healthcare & Temple",
    description:
      "Smart hospital administration platform that streamlines patient registration, doctor appointment queues, OPD/IPD records, lab/medical billing, and ward management.",
    overview:
      "Connect front-desk reception, doctors, nursing stations, pharmacy, and billing counters in one dependable clinical workflow engineered for daily hospital speed.",
    highlights: [
      "Patient Registration & Appointment Queues",
      "OPD / IPD Records & Ward Tracking",
      "Medical, Lab & Pharmacy Billing Sync",
      "Clinical Reports & Discharge Summaries",
    ],
    idealFor: ["Multi-Specialty Clinics", "Hospitals", "Diagnostic Centers"],
    accent: "from-[#0e7490] to-[#06a3da]",
    imageUrl: "/img/products/hms-hospital-real.jpg",
  },
  {
    id: "temple-management",
    solutionKey: "temple-management",
    name: "Temple Management Software",
    shortTag: "Seva, Donation & Trust ERP",
    category: "Trust & Administration",
    filterGroup: "Healthcare & Temple",
    description:
      "Respectful, purpose-built temple administration software simplifying archana/seva counter ticketing, hundi & donation receipts, devotee registries, and trust reports.",
    overview:
      "Built for temple trusts and religious institutions to bring transparent accounting, rapid festival pooja counter receipts, and organized devotee communication.",
    highlights: [
      "Seva, Pooja & Vazhipadu Counter Receipts",
      "Donation, Hundi & Trust Ledger Reports",
      "Devotee Registry & SMS Reminders",
      "Festival & Annadanam Scheduling",
    ],
    idealFor: ["Temples", "Religious Trusts", "Charitable Endowments"],
    accent: "from-[#0284c7] to-[#091e3e]",
    imageUrl: "/img/products/temple-management-real.jpg",
  },
  {
    id: "business-growth",
    solutionKey: "business-growth-association",
    name: "Business Growth & Association Suite",
    shortTag: "Membership, Networking & CRM",
    category: "Associations & Growth",
    filterGroup: "Growth & Education",
    description:
      "Unified platform for business associations, trade chapters, and revenue teams managing member directories, referral tracking, events, subscriptions, and sales funnels.",
    overview:
      "Empower chapter administrators and growing business networks to track member renewals, chapter meetings, referrals exchanged, and pipeline conversions effortlessly.",
    highlights: [
      "Member Directory & Chapter Management",
      "Referral, Lead & Follow-Up Tracking",
      "Event Attendance & Subscription Billing",
      "Revenue Forecast & Engagement Dashboards",
    ],
    idealFor: ["Business Associations", "Trade Chapters", "B2B Sales Teams"],
    accent: "from-[#06a3da] to-[#091e3e]",
    imageUrl: "/img/products/business-growth-real.jpg",
  },
  {
    id: "academy-management",
    solutionKey: "academy-management",
    name: "Academy Management Software",
    shortTag: "Admissions, Batches, Fees & LMS",
    category: "Education & Training",
    filterGroup: "Growth & Education",
    description:
      "Complete coaching institute and academy administration system covering student inquiry CRM, admissions, batch timetables, attendance logs, and installment fee receipts.",
    overview:
      "Keep parents, faculty, and institute counselors aligned with real-time batch schedules, automated fee due reminders, attendance records, and assessment tracking.",
    highlights: [
      "Student Admissions & Inquiry CRM",
      "Batch Scheduling & Faculty Timetables",
      "Installment Fee Receipts & Due Alerts",
      "Attendance Logs & Progress Dashboards",
    ],
    idealFor: ["Training Institutes", "Coaching Academies", "Skill Centers"],
    accent: "from-[#06a3da] to-[#34ad54]",
    imageUrl: "/img/products/academy-management-real.jpg",
  },
  {
    id: "franchise-management",
    solutionKey: "franchise-management",
    name: "Franchise Management Software",
    shortTag: "Multi-Outlet & Royalty Control ERP",
    category: "Multi-Branch Operations",
    filterGroup: "Growth & Education",
    description:
      "Centralized franchise network portal to monitor outlet-wise daily revenue, royalty settlements, branch stock indents, and brand SOP audit compliance.",
    overview:
      "Give franchisors a single command center across every regional branch—comparing outlet revenue, automating monthly royalty invoices, and streamlining supply requests.",
    highlights: [
      "Outlet-Wise Real-Time Sales & KPI Sync",
      "Automated Royalty & Fee Calculations",
      "Branch Stock Indents & Supply Approvals",
      "Brand Audit Checklists & Territory Reports",
    ],
    idealFor: ["Franchise Brands", "Multi-Branch Food & Retail", "Education Chains"],
    accent: "from-[#0284c7] to-[#2563eb]",
    imageUrl: "/img/products/franchise-management-real.jpg",
  },
  {
    id: "custom-software",
    solutionKey: "custom-software",
    name: "Custom Software Platforms",
    shortTag: "Tailor-Made Enterprise Engineering",
    category: "Bespoke Architecture",
    filterGroup: "ERP & Operations",
    description:
      "Bespoke web applications, internal portals, API integrations, and cloud business systems engineered specifically around your exact operational rules and workflows.",
    overview:
      "When off-the-shelf software doesn't fit your workflow, our engineering team architects, designs, and builds secure, scalable custom software you fully own.",
    highlights: [
      "Dedicated Discovery & Workflow Blueprint",
      "Modular Full-Stack Cloud Architecture",
      "Third-Party API, Payment & GST Sync",
      "Role Security, Backups & Long-Term Support",
    ],
    idealFor: ["Unique Business Models", "Legacy System Upgrades", "Custom SaaS Founders"],
    accent: "from-[#091e3e] to-[#06a3da]",
    imageUrl: "/img/products/custom-software-real.jpg",
  },
];

export const PRODUCT_ENGINEERING_PILLARS = [
  {
    num: "01",
    title: "Domain-Specific Workflows",
    desc: "Designed around real counter operators, clinicians, HR managers, and branch admins—never generic templates.",
  },
  {
    num: "02",
    title: "Role-Based Access & Audits",
    desc: "Granular permissions separating cashiers, managers, doctors, faculty, and super-admins with clean accountability.",
  },
  {
    num: "03",
    title: "Fast Deployment & Onboarding",
    desc: "Structured data import, staff training, and configuration so your team goes live without disrupting daily work.",
  },
  {
    num: "04",
    title: "Ongoing Upgrades & Support",
    desc: "Continuous feature refinements, GST/regulatory updates, and dedicated post-launch engineering support.",
  },
];
