export interface HomeSoftwareCategory {
  id: string;
  num: string;
  name: string;
  category: string;
  description: string;
  imageUrl: string;
  isIllustrative?: boolean;
}

export interface HomeServiceCardData {
  slug: string;
  title: string;
  description: string;
  imageUrl: string;
  badge?: string;
  featured?: boolean;
  highlights: string[];
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
}

export interface BuildProcessStep {
  num: string;
  title: string;
  description: string;
}

export interface VerifiedFeaturedProduct {
  id: string;
  name: string;
  category: string;
  shortTag: string;
  description: string;
  features: string[];
  imageUrl: string;
  href: string;
  previewBadge: string;
}

export const HOME_SOFTWARE_CATEGORIES: HomeSoftwareCategory[] = [
  {
    id: "billing-pos",
    num: "01",
    name: "Billing & POS Software",
    category: "Retail & GST Billing",
    description:
      "Smart billing, GST management, inventory tracking and sales management for businesses.",
    imageUrl: "/img/products/billing-pos-real.jpg",
    isIllustrative: true,
  },
  {
    id: "erp-solutions",
    num: "02",
    name: "ERP Solutions",
    category: "Enterprise Operations",
    description:
      "Integrated business operations, workflow management and centralized business administration.",
    imageUrl: "/img/products/erp-solutions-real.jpg",
    isIllustrative: true,
  },
  {
    id: "inventory-management",
    num: "03",
    name: "Inventory Management Software",
    category: "Stock & Warehousing",
    description:
      "Stock tracking, purchase management, product management and inventory control.",
    imageUrl: "/img/products/inventory-management-real.jpg",
    isIllustrative: true,
  },
  {
    id: "hrms-software",
    num: "04",
    name: "HRMS Software",
    category: "Workforce & Payroll",
    description:
      "Human Resource Management System for employee records, attendance, payroll and workforce management.",
    imageUrl: "/img/products/hrms-real.jpg",
    isIllustrative: true,
  },
  {
    id: "hms-hospital",
    num: "05",
    name: "HMS – Hospital Management System",
    category: "Healthcare Operations",
    description:
      "Hospital administration, patient records, appointments, billing and healthcare workflows.",
    imageUrl: "/img/products/hms-hospital-real.jpg",
    isIllustrative: true,
  },
  {
    id: "temple-management",
    num: "06",
    name: "Temple Management Software",
    category: "Trust & Devotee ERP",
    description:
      "Temple administration, devotee management, donation management, pooja bookings and temple operations.",
    imageUrl: "/img/products/temple-management-real.jpg",
    isIllustrative: true,
  },
  {
    id: "business-growth-association",
    num: "07",
    name: "Business Growth Association Software",
    category: "Membership & Networking",
    description:
      "Membership management, business networking, association administration and member activities.",
    imageUrl: "/img/products/business-growth-real.jpg",
    isIllustrative: true,
  },
  {
    id: "academy-management",
    num: "08",
    name: "Academy Management Software",
    category: "Education & Admissions",
    description:
      "Student management, admissions, attendance, academic records and educational administration.",
    imageUrl: "/img/products/academy-management-real.jpg",
    isIllustrative: true,
  },
  {
    id: "franchise-management",
    num: "09",
    name: "Franchise Management Software",
    category: "Multi-Branch Control",
    description:
      "Franchise operations, branch management, centralized administration and business monitoring.",
    imageUrl: "/img/products/franchise-management-real.jpg",
    isIllustrative: true,
  },
  {
    id: "custom-software",
    num: "10",
    name: "Custom Software Development",
    category: "Tailor-Made Systems",
    description:
      "Tailor-made software applications designed around individual business requirements.",
    imageUrl: "/img/products/custom-software-real.jpg",
    isIllustrative: true,
  },
];

export const HOME_DIGITAL_SERVICES: HomeServiceCardData[] = [
  {
    slug: "digital-marketing",
    title: "Meta Ads & Digital Marketing",
    badge: "Featured Growth Partner",
    featured: true,
    description:
      "Reach the right audience, generate quality leads and grow your business with strategic digital advertising.",
    imageUrl: "/img/Services/digital-marketing-3d.png",
    highlights: ["Meta & Instagram Ads", "Campaign Analytics", "Lead Generation Funnels"],
  },
  {
    slug: "web-developing",
    title: "Web Development",
    badge: "Scalable Web Platforms",
    description:
      "Build modern websites, powerful web applications and scalable digital platforms.",
    imageUrl: "/img/Services/web-development-3d.png",
    highlights: ["Modern Websites", "Application Dashboards", "Cloud Architecture"],
  },
  {
    slug: "video-ads",
    title: "Video Ads & Editing",
    badge: "Creative Production",
    description:
      "Create engaging promotional videos, advertising creatives and compelling visual content.",
    imageUrl: "/img/Services/video-ads-3d.png",
    highlights: ["Promotional Videos", "Editing Timeline", "Ad Creatives"],
  },
  {
    slug: "product-design",
    title: "Product Design",
    badge: "UI/UX & Product Systems",
    description:
      "Design intuitive digital products, modern interfaces and meaningful user experiences.",
    imageUrl: "/img/Services/product-development-3d.png",
    highlights: ["UI/UX Screens", "Design Systems", "App Interfaces"],
  },
];

export const WHY_CHOOSE_ATRIOWINGS: WhyChooseItem[] = [
  {
    id: "business-focused",
    title: "Business-Focused Solutions",
    description:
      "Every module is shaped around real operational workflows—reducing manual effort and saving team hours.",
  },
  {
    id: "modern-technology",
    title: "Modern Technology",
    description:
      "Built on reliable, modern full-stack frameworks engineered for speed, security, and maintainability.",
  },
  {
    id: "scalable-applications",
    title: "Scalable Applications",
    description:
      "Architectures designed to grow seamlessly from a single store or branch to multi-location operations.",
  },
  {
    id: "user-friendly",
    title: "User-Friendly Experiences",
    description:
      "Clean, structured dashboards and interfaces that staff and teams can adopt quickly with minimal training.",
  },
  {
    id: "dedicated-support",
    title: "Dedicated Support",
    description:
      "Responsive post-launch assistance, smooth onboarding, and direct access to the engineering team.",
  },
  {
    id: "reliable-partnership",
    title: "Reliable Partnership",
    description:
      "Transparent communication, clear milestones, and long-term commitment from discovery through growth.",
  },
];

export const HOW_WE_BUILD_STEPS: BuildProcessStep[] = [
  {
    num: "01",
    title: "Understand Business Requirements",
    description:
      "We study your current operations, bottlenecks, and goals to define the right software blueprint.",
  },
  {
    num: "02",
    title: "Plan & Design",
    description:
      "Crafting intuitive screen flows, data architecture, and clean UI prototypes before writing code.",
  },
  {
    num: "03",
    title: "Develop & Integrate",
    description:
      "Engineering reliable frontend, backend, billing logic, and third-party APIs with clean modularity.",
  },
  {
    num: "04",
    title: "Test & Deliver",
    description:
      "Thorough functional, workflow, and cross-device QA checks ahead of smooth production rollout.",
  },
  {
    num: "05",
    title: "Support & Improve",
    description:
      "Ongoing monitoring, refinements, and feature enhancements as your organization scales.",
  },
];

// Strictly sourced from existing verified products in src/data/serviceShowcaseData.ts
export const VERIFIED_FEATURED_PRODUCTS: VerifiedFeaturedProduct[] = [
  {
    id: "textile-billing",
    name: "Textile Billing Software",
    category: "Billing & Inventory",
    shortTag: "Apparel & Garment ERP",
    description:
      "End-to-end garment and fabric showroom billing UI designed for rapid counter checkout, size/color matrix barcodes, GST invoicing, and supplier stock tracking.",
    features: [
      "Size, Color & Design Variant Matrix",
      "Barcode Generation & Fast POS Billing",
      "GST Invoicing, Returns & Credit Notes",
      "Wholesale & Retail Rate Management",
    ],
    imageUrl: "/img/products/billing-pos-real.jpg",
    href: "/services/product-design",
    previewBadge: "Software Interface Preview",
  },
  {
    id: "retail-billing",
    name: "Retail Billing Software",
    category: "Retail & Supermarket",
    shortTag: "Smart POS & Store Suite",
    description:
      "High-speed point-of-sale interface built for supermarkets, boutiques, and multi-counter retail stores with real-time stock alerts and daily profit dashboards.",
    features: [
      "Multi-Counter Touch & Keyboard POS",
      "Instant Barcode & Thermal Receipt Print",
      "Low-Stock Alerts & Purchase Orders",
      "Customer Loyalty & Day-End Tally",
    ],
    imageUrl: "/img/products/inventory-management-real.jpg",
    href: "/services/product-design",
    previewBadge: "Software Interface Preview",
  },
  {
    id: "hrms",
    name: "HRMS",
    category: "Enterprise Workforce",
    shortTag: "Human Resource Management System",
    description:
      "Comprehensive HR management interface for employee records, attendance, leave management, automated payroll processing, and self-service payslip workflows.",
    features: [
      "Employee Records & Digital Onboarding",
      "Attendance, Shift & Leave Approvals",
      "Automated Payroll Processing & Payslips",
      "Role-Based HR & Performance Workflows",
    ],
    imageUrl: "/img/products/hrms-real.jpg",
    href: "/services/product-design",
    previewBadge: "Software Interface Preview",
  },
  {
    id: "hms",
    name: "HMS – Hospital Management System",
    category: "Healthcare Operations",
    shortTag: "Hospital & Clinic Suite",
    description:
      "Smart hospital management interface that streamlines patient records, doctor appointments, medical billing, and hospital operations through one integrated platform.",
    features: [
      "Patient Registration & Appointment Queues",
      "OPD / IPD Records & Ward Tracking",
      "Medical, Lab & Pharmacy Billing Sync",
      "Clinical Reports & Discharge Summaries",
    ],
    imageUrl: "/img/products/hms-hospital-real.jpg",
    href: "/services/product-design",
    previewBadge: "Software Interface Preview",
  },
];
