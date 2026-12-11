export interface SubCapability {
  name: string;
  desc: string;
}

export interface CapabilityItem {
  id: string;
  num: string;
  category: string;
  title: string;
  short: string;
  desc: string;
  detail: string;
  subServices: SubCapability[];
}

export interface ToolkitCategory {
  id: string;
  label: string;
  tools: Array<{
    name: string;
    usage: string;
  }>;
}

export interface ProcessStepItem {
  num: string;
  badge: string;
  title: string;
  desc: string;
}

export interface AdvantageItem {
  title: string;
  desc: string;
  metric?: string;
}

export interface FaqItem {
  q: string;
  a: string;
  category?: string;
}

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
  orientation: "landscape" | "portrait";
  description: string;
  src: string;
}

export interface ServicePageContent {
  slug: "digital-marketing" | "web-developing" | "video-ads" | "product-design";
  eyebrow: string;
  heroTitle: string;
  heroAccent: string;
  heroDescription: string;
  heroCtaLabel: string;
  heroTags: string[];
  heroVisualImage: string;
  heroVisualAlt: string;
  overviewEyebrow: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  overviewImage: string;
  overviewImageAlt: string;
  capabilitiesEyebrow: string;
  capabilitiesHeading: string;
  capabilitiesSubtitle: string;
  capabilityCategories?: string[];
  capabilities: CapabilityItem[];
  toolkitEyebrow: string;
  toolkitHeading: string;
  toolkitSubtitle: string;
  toolkitCategories: ToolkitCategory[];
  processEyebrow: string;
  processHeading: string;
  processSubtitle: string;
  processSteps: ProcessStepItem[];
  advantagesEyebrow: string;
  advantagesHeading: string;
  advantagesSubtitle: string;
  advantages: AdvantageItem[];
  faqEyebrow: string;
  faqHeading: string;
  faqSubtitle: string;
  faqs: FaqItem[];
  ctaEyebrow: string;
  ctaHeading: string;
  ctaDescription: string;
  ctaLabel: string;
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
    accent: "from-[#091e3e] to-[#06a3da]",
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
    accent: "from-[#06a3da] to-[#34ad54]",
    imageUrl: "/img/Services/product3.webp",
  },
  {
    id: "temple-management",
    name: "Temple Management Software",
    shortTag: "Seva, Donation & Trust ERP",
    category: "Trust & Administration",
    description:
      "Thoughtfully structured devotional administration platform simplifying archana/seva ticketing, hundi & donation receipts, devotee records, and festival accounting.",
    highlights: [
      "Seva, Pooja & Vazhipadu Counter Receipts",
      "Donation, Hundi & Trust Ledger Reports",
      "Devotee Registry & SMS Reminders",
      "Festival & Annadanam Scheduling",
    ],
    accent: "from-[#0284c7] to-[#091e3e]",
    imageUrl: "/img/Services/product4.webp",
  },
  {
    id: "hrms",
    name: "HRMS",
    shortTag: "Human Resource Management System",
    category: "Enterprise Workforce",
    description:
      "Comprehensive HR management interface for employee records, attendance, leave management, automated payroll processing, and self-service payslip workflows.",
    highlights: [
      "Employee Records & Digital Onboarding",
      "Attendance, Shift & Leave Approvals",
      "Automated Payroll Processing & Payslips",
      "Role-Based HR & Performance Workflows",
    ],
    accent: "from-[#06a3da] to-[#1d4ed8]",
    imageUrl: "/img/Services/Productimgdesignimg2.webp",
  },
  {
    id: "hms",
    name: "HMS",
    shortTag: "Hospital Management System",
    category: "Healthcare Operations",
    description:
      "Smart hospital management interface that streamlines patient records, doctor appointments, medical billing, and hospital operations through one integrated platform.",
    highlights: [
      "Patient Registration & Appointment Queues",
      "OPD / IPD Records & Ward Tracking",
      "Medical, Lab & Pharmacy Billing Sync",
      "Clinical Reports & Discharge Summaries",
    ],
    accent: "from-[#0e7490] to-[#06a3da]",
    imageUrl: "/img/Services/product2.webp",
  },
  {
    id: "business-growth",
    name: "Business Growth Management",
    shortTag: "CRM, Sales Pipeline & Revenue Suite",
    category: "Growth & CRM",
    description:
      "Unified revenue operations platform tracking lead funnels, conversion analytics, follow-up workflows, and recurring sales targets across every marketing channel.",
    highlights: [
      "Visual Lead & Deal Pipeline Stages",
      "Automated Follow-Ups & Task Reminders",
      "Revenue Forecast & ROAS Dashboards",
      "Team Performance & Target Tracking",
    ],
    accent: "from-[#06a3da] to-[#091e3e]",
    imageUrl: "/img/Services/software-business-growth.jpg",
  },
  {
    id: "franchise-management",
    name: "Franchise Management Software",
    shortTag: "Multi-Outlet & Royalty Control ERP",
    category: "Multi-Branch Operations",
    description:
      "Centralized franchise network portal to monitor outlet-wise daily revenue, royalty settlements, centralized stock indents, and brand SOP compliance.",
    highlights: [
      "Outlet-Wise Real-Time Sales & KPI Sync",
      "Automated Royalty & Fee Calculations",
      "Branch Stock Indents & Supply Approvals",
      "Brand Audit Checklists & Territory Reports",
    ],
    accent: "from-[#0284c7] to-[#2563eb]",
    imageUrl: "/img/Services/software-franchise.jpg",
  },
  {
    id: "academy-management",
    name: "Academy Management Software",
    shortTag: "Admissions, Batches, Fees & LMS",
    category: "Education & Training",
    description:
      "Complete institute and coaching academy platform covering student onboarding, batch timetables, biometric/app attendance, automated fee receipts, and exam reports.",
    highlights: [
      "Student Admissions & Inquiry CRM",
      "Batch Scheduling & Faculty Timetables",
      "Installment Fee Receipts & Due Alerts",
      "Attendance Logs & Progress Dashboards",
    ],
    accent: "from-[#06a3da] to-[#34ad54]",
    imageUrl: "/img/Services/software-academy.jpg",
  },
];

export const VIDEO_ADS_SHOWCASE: VideoShowcaseItem[] = [
  {
    id: "video-1",
    title: "Brand Launch Promo Reel",
    format: "Brand Story • Commercial",
    category: "Commercial",
    orientation: "landscape",
    description:
      "Fast-paced commercial brand story engineered to capture attention in the first three seconds.",
    src: encodeURI("/WhatsApp Unknown 2026-12-05 at 3.32.15 PM/WhatsApp Video 2026-12-05 at 3.25.25 PM.mp4"),
  },
  {
    id: "video-2",
    title: "High-Converting Product Reel",
    format: "Instagram • Reel • 9:16",
    category: "Reels",
    orientation: "portrait",
    description:
      "Vertical hook-driven product showcase tailored for Instagram Reels and YouTube Shorts.",
    src: encodeURI("/WhatsApp Unknown 2026-12-05 at 3.32.15 PM/WhatsApp Video 2026-12-05 at 3.25.25 PM (1).mp4"),
  },
  {
    id: "video-3",
    title: "Commercial Brand Story",
    format: "Brand Awareness • Motion Edit",
    category: "Commercial",
    orientation: "landscape",
    description:
      "Structured brand story edit combining crisp framing, balanced color grading, and engaging pacing.",
    src: encodeURI("/WhatsApp Unknown 2026-12-05 at 3.32.15 PM/WhatsApp Video 2026-12-05 at 3.25.25 PM (2).mp4"),
  },
  {
    id: "video-4",
    title: "Campaign Hook & Offer Cut",
    format: "Performance Ad • 16:9",
    category: "Ads",
    orientation: "landscape",
    description:
      "Dynamic social media ad cut tailored for high retention and clear offer communication.",
    src: encodeURI("/WhatsApp Unknown 2026-12-05 at 3.32.15 PM/WhatsApp Video 2026-12-05 at 3.25.26 PM.mp4"),
  },
  {
    id: "video-5",
    title: "Digital Service Highlight",
    format: "Commercial • Multi-Format",
    category: "Reels",
    orientation: "landscape",
    description:
      "Crisp promotional video highlighting product and service value propositions with custom motion overlays.",
    src: encodeURI("/WhatsApp Unknown 2026-12-05 at 3.32.15 PM/WhatsApp Video 2026-12-05 at 3.25.26 PM (1).mp4"),
  },
  {
    id: "video-6",
    title: "Performance Paid Ad Creative",
    format: "Paid Campaigns • Social Ad",
    category: "Ads",
    orientation: "landscape",
    description:
      "Performance ad creative built to increase click-through rates and strengthen campaign recall across feeds.",
    src: encodeURI("/WhatsApp Unknown 2026-12-05 at 3.32.15 PM/WhatsApp Video 2026-12-05 at 3.25.26 PM (2).mp4"),
  },
];

export const SERVICE_DETAILS_CONTENT: Record<string, ServicePageContent> = {
  "digital-marketing": {
    slug: "digital-marketing",
    eyebrow: "DIGITAL MARKETING THAT DRIVES GROWTH",
    heroTitle: "Turn Your Digital Presence Into",
    heroAccent: "Real Business Growth",
    heroDescription:
      "We combine creative strategy, data-driven insights, and performance-focused campaigns to help your brand reach the right audience, generate quality leads, and grow online.",
    heroCtaLabel: "Let's Grow Your Business",
    heroTags: ["14 Specialized Capabilities", "End-to-End Execution", "Data-Driven ROI"],
    heroVisualImage: "/img/Services/digitalmarketservice.webp",
    heroVisualAlt: "Atriowings Digital Marketing Strategy & Analytics Visual",
    overviewEyebrow: "OUR DIGITAL MARKETING APPROACH",
    overviewHeading: "Strategy, Creativity & Performance Aligned to Your Goals",
    overviewParagraphs: [
      "Atriowings Technologies delivers full-spectrum digital marketing engineered to elevate your brand visibility, capture high-intent leads, and turn web traffic into measurable revenue.",
      "From Search Engine Optimization (SEO), Google Ads, and Meta Ads to Social Media Management, Content Marketing, WhatsApp & Email automation, and GA4 performance analytics—every campaign starts with your objectives, target audience, and growth priorities.",
    ],
    overviewImage: "/img/Services/seoservics2.webp",
    overviewImageAlt: "Atriowings SEO and Organic Search Strategy Illustration",
    capabilitiesEyebrow: "DIGITAL MARKETING SERVICES",
    capabilitiesHeading: "Services That Drive Growth",
    capabilitiesSubtitle:
      "14 specialized digital marketing capabilities engineered to elevate brand visibility, capture high-intent leads, and convert traffic into business growth.",
    capabilityCategories: [
      "All Services",
      "Social & Influencer",
      "Paid Advertising",
      "SEO & Search",
      "Content & Creative",
      "CRM & Analytics",
    ],
    capabilities: [
      {
        id: "smm",
        num: "01",
        category: "Social & Influencer",
        title: "Social Media Marketing",
        short: "SMM",
        desc: "Targeted brand awareness, strategic audience growth, and multi-channel engagement on top social networks.",
        detail:
          "Build an authoritative, loyal social following. We design tailored distribution strategies, interactive campaigns, and targeted media pushes that connect your brand with high-intent audiences on the platforms they check every day.",
        subServices: [
          { name: "Facebook Marketing", desc: "Custom audience segments, interactive community posts, and high-engagement content strategies." },
          { name: "Instagram Marketing", desc: "Visual storytelling, reel formatting, story takeovers, and brand aesthetic curation." },
          { name: "LinkedIn Marketing", desc: "B2B thought leadership, industry authority positioning, executive branding, and networking." },
          { name: "YouTube Marketing", desc: "Channel growth, video SEO, subscriber acquisition funnels, and branded video sponsorships." },
        ],
      },
      {
        id: "social-management",
        num: "02",
        category: "Social & Influencer",
        title: "Social Media Management",
        short: "Management",
        desc: "End-to-end calendar planning, creative publishing, short-form reels, and proactive community moderation.",
        detail:
          "Effortless, consistent social operations. We organize monthly content schedules, produce scroll-stopping daily creatives, script reels, and actively engage your audience in comments and direct messages.",
        subServices: [
          { name: "Content Planning", desc: "Data-driven monthly editorial calendars aligned with business launches and trending topics." },
          { name: "Post & Creative Management", desc: "Timely multi-platform scheduling, hashtag curation, and visual brand consistency." },
          { name: "Reels & Short Videos", desc: "Vertical video scripting, snappy editing, sound selection, and engagement-first pacing." },
          { name: "Community Management", desc: "Fast response to customer DMs, comment moderation, brand voice interaction, and relationship building." },
        ],
      },
      {
        id: "seo",
        num: "03",
        category: "SEO & Search",
        title: "Search Engine Optimization (SEO)",
        short: "SEO",
        desc: "Rank on page one of Google, attract qualified organic visitors, and build compounding long-term search dominance.",
        detail:
          "Capture high-intent buyers at the exact moment they search for your solutions. We optimize your website code, develop high-value keyword targets, earn authoritative backlinks, and maximize your local visibility.",
        subServices: [
          { name: "On-Page SEO", desc: "Title tags, meta descriptions, semantic header structures, internal linking, and content relevance." },
          { name: "Off-Page SEO", desc: "High-domain-authority backlink outreach, digital PR, brand mentions, and link profile cleanup." },
          { name: "Local SEO", desc: "Google Business Profile ranking, local citation building, geo-targeted queries, and map pack optimization." },
          { name: "Keyword Research", desc: "Competitor keyword gap analysis, search intent mapping, and high-conversion search queries." },
        ],
      },
      {
        id: "google-ads",
        num: "04",
        category: "Paid Advertising",
        title: "Google Ads / PPC Advertising",
        short: "Google Ads",
        desc: "High-converting search, display, and video ad campaigns calibrated for maximum return on ad spend (ROAS).",
        detail:
          "Put your offer directly in front of buyers with commercial purchase intent. We continuously test keyword variations, craft persuasive ad copy, optimize negative keyword lists, and structure remarketing funnels.",
        subServices: [
          { name: "Search Ads", desc: "High-intent search query targeting, bid strategy optimization, and click-through rate boosting." },
          { name: "Display Ads", desc: "Visually striking contextual banner advertising across partner websites." },
          { name: "YouTube Ads", desc: "In-stream skippable ads, bumper ads, and video action campaigns designed to drive conversions." },
          { name: "Remarketing Campaigns", desc: "Targeting warm website visitors with compelling offers to win back dropped leads." },
        ],
      },
      {
        id: "meta-ads",
        num: "05",
        category: "Paid Advertising",
        title: "Meta Ads",
        short: "Meta Ads",
        desc: "Hyper-targeted Facebook & Instagram ad funnels built for rapid customer acquisition and profitable lead conversion.",
        detail:
          "Unlock scalable customer acquisition through Meta's platform. We construct multi-stage conversion funnels, test creative hooks, leverage lookalike audiences, and optimize cost-per-lead.",
        subServices: [
          { name: "Facebook Ads", desc: "Newsfeed carousels, video ads, lead forms, and detailed demographic targeting for high conversion." },
          { name: "Instagram Ads", desc: "Immersive vertical Story and Reel ads tailored for mobile buyers and visual appeal." },
          { name: "Lead Generation Campaigns", desc: "Frictionless instant native forms that capture verified contact details directly inside Meta apps." },
          { name: "Conversion Campaigns", desc: "Pixel and Conversions API (CAPI) optimized campaigns focused on direct checkout and sales." },
        ],
      },
      {
        id: "content-marketing",
        num: "06",
        category: "Content & Creative",
        title: "Content Marketing",
        short: "Content",
        desc: "Authoritative blog articles, engaging social narratives, and high-converting marketing copywriting that educates and sells.",
        detail:
          "Transform traffic into educated, eager buyers. We write authoritative, SEO-rich blog articles, create engaging social thought leadership, and craft conversion-driven website copy that builds lasting trust.",
        subServices: [
          { name: "Blog Content", desc: "Comprehensive, search-optimized articles that solve customer pain points and rank for core queries." },
          { name: "Social Media Content", desc: "Punchy carousels, thought leadership threads, and engagement-driven micro-content." },
          { name: "Website Content", desc: "Clear value propositions, product copy, and UX micro-copy that guide visitors toward action." },
          { name: "Marketing Copywriting", desc: "Direct-response sales letters, email copy, ad scripts, and persuasive call-to-actions." },
        ],
      },
      {
        id: "creative-design",
        num: "07",
        category: "Content & Creative",
        title: "Creative Design",
        short: "Design",
        desc: "High-impact social posters, conversion-focused ad creatives, digital banners, and shareable infographics.",
        detail:
          "Capture eyes in crowded feeds with premium visual design. Our creative specialists produce bespoke branding graphics, high-converting ad layouts, display banners, and visual data infographics.",
        subServices: [
          { name: "Social Media Posters", desc: "Brand-aligned post visuals designed to maximize likes, saves, and shares." },
          { name: "Ad Creatives", desc: "High-contrast, benefit-oriented static and dynamic visuals tested to lower cost-per-click." },
          { name: "Banners", desc: "Responsive web banners, promotional headers, and multi-format display network collateral." },
          { name: "Infographics", desc: "Data-packed visual illustrations that distill complex concepts into shareable assets." },
        ],
      },
      {
        id: "video-marketing",
        num: "08",
        category: "Content & Creative",
        title: "Video Marketing",
        short: "Video",
        desc: "Engaging promotional videos, short-form reels, crisp motion graphics, and product video demonstrations.",
        detail:
          "Video is the leading consumer format online. We handle everything from concept scripting and pacing to editing, motion graphics animations, and vertical short-form formatting.",
        subServices: [
          { name: "Promotional Videos", desc: "Brand story videos and campaign commercials that establish immediate credibility." },
          { name: "Reels & Shorts", desc: "Fast-paced, hook-driven vertical videos optimized for Instagram Reels and YouTube Shorts." },
          { name: "Motion Graphics", desc: "Animated typography, 2D/3D brand accents, and dynamic visual explainers." },
          { name: "Product Videos", desc: "Clear product walkthroughs, feature demonstrations, and customer unboxing formats." },
        ],
      },
      {
        id: "influencer-marketing",
        num: "09",
        category: "Social & Influencer",
        title: "Influencer Marketing",
        short: "Influencers",
        desc: "Vetted creator partnerships, strategic campaign roadmaps, and full-cycle collaboration management with verified ROI.",
        detail:
          "Borrow the trust of credible creators. We scout the ideal micro and macro influencers for your niche, negotiate agreements, oversee creative alignment, and track UTM/coupon attribution.",
        subServices: [
          { name: "Influencer Selection", desc: "Audience authenticity auditing, engagement rate validation, and niche alignment." },
          { name: "Campaign Planning", desc: "Creative campaign angles, deliverable roadmaps, giveaway coordination, and content guidelines." },
          { name: "Collaboration Management", desc: "End-to-end outreach, contract negotiation, product gifting, and approval management." },
          { name: "Campaign Tracking", desc: "UTM link monitoring, custom coupon code attribution, and return-on-investment reporting." },
        ],
      },
      {
        id: "landing-pages",
        num: "10",
        category: "SEO & Search",
        title: "Website & Landing Page Marketing",
        short: "Landing Pages",
        desc: "Frictionless, conversion-optimized landing pages engineered for fast load speeds and high form-fill rates.",
        detail:
          "Never waste ad traffic on underperforming pages. We architect mobile-first landing pages featuring clear proof, benefit hierarchies, and streamlined lead capture mechanisms.",
        subServices: [
          { name: "Landing Page Creation", desc: "Custom, brand-matched landing pages engineered specifically for targeted campaign traffic." },
          { name: "Conversion Optimization", desc: "A/B split testing headlines, CTA buttons, layout arrangements, and trust badges." },
          { name: "Website Performance", desc: "Core Web Vitals enhancement, image compression, and mobile responsiveness audits." },
          { name: "Lead Capture Setup", desc: "Smart form integration, automated CRM webhooks, validation rules, and instant lead alerts." },
        ],
      },
      {
        id: "whatsapp-email",
        num: "11",
        category: "CRM & Analytics",
        title: "WhatsApp & Email Marketing",
        short: "WhatsApp & Email",
        desc: "Direct-to-inbox automated drip sequences, WhatsApp broadcast campaigns, and timely customer retention follow-ups.",
        detail:
          "Turn one-time visitors into repeat customers. We build intelligent automated email nurture series, broadcast WhatsApp marketing campaigns, and recover dropped leads with timed follow-ups.",
        subServices: [
          { name: "WhatsApp Campaigns", desc: "Official WhatsApp Business API integration, broadcast messages, and interactive buttons." },
          { name: "Promotional Messages", desc: "Flash sales, festive announcements, exclusive product drops, and discount promotions." },
          { name: "Email Campaigns", desc: "Segmented newsletter broadcasts, drip welcome series, and promotional email blasts." },
          { name: "Customer Follow-ups", desc: "Automated post-purchase check-ins, re-engagement triggers, and feedback workflows." },
        ],
      },
      {
        id: "lead-generation",
        num: "12",
        category: "Paid Advertising",
        title: "Lead Generation",
        short: "Lead Gen",
        desc: "High-intent multi-channel acquisition funnels designed to consistently fill your sales pipeline with verified leads.",
        detail:
          "Predictable business growth through reliable lead volume. We engineer full-funnel lead acquisition combining paid traffic, lead magnets, qualifying questions, and real-time CRM routing.",
        subServices: [
          { name: "Lead Generation Campaigns", desc: "Tailored multi-channel paid ad campaigns focused on delivering sales-ready prospects." },
          { name: "Landing Page Leads", desc: "Dedicated high-converting squeeze pages with concise, clear enquiry forms." },
          { name: "Social Media Leads", desc: "Native lead forms on Meta and LinkedIn that capture pre-filled contact details seamlessly." },
          { name: "Lead Management", desc: "Lead verification, spam filtering, CRM lead scoring, and instant sales routing." },
        ],
      },
      {
        id: "orm",
        num: "13",
        category: "CRM & Analytics",
        title: "Online Reputation Management",
        short: "Reputation",
        desc: "Proactive Google review generation, brand sentiment monitoring, and positive customer engagement management.",
        detail:
          "Your reputation is one of your most valuable assets. We help you generate genuine reviews on Google, monitor brand mentions across the web, and respond professionally to build consumer confidence.",
        subServices: [
          { name: "Google Reviews", desc: "Automated SMS and email review collection workflows that prompt satisfied clients to leave feedback." },
          { name: "Brand Reputation", desc: "Continuous brand sentiment monitoring across forums, social media, and review portals." },
          { name: "Customer Engagement", desc: "Thoughtful, on-brand responses to both positive feedback and constructive criticism." },
          { name: "Review Management", desc: "Flagging illegitimate negative reviews, managing disputes, and highlighting top testimonials." },
        ],
      },
      {
        id: "analytics",
        num: "14",
        category: "CRM & Analytics",
        title: "Analytics & Performance Marketing",
        short: "Analytics",
        desc: "End-to-end event tracking, Google Analytics 4 setup, Meta Insights, and transparent monthly ROI reporting.",
        detail:
          "Every dollar invested should be accounted for. We configure server-side analytics, custom conversion event tracking, attribution modeling, and deliver clear monthly performance dashboards.",
        subServices: [
          { name: "Campaign Tracking", desc: "UTM taxonomy structuring, Google Tag Manager event tracking, and conversion API." },
          { name: "Google Analytics", desc: "GA4 configuration, custom funnel visualization, user journey tracking, and conversion goals." },
          { name: "Meta Insights", desc: "Demographic, frequency, placement, and creative fatigue diagnostics on Meta platforms." },
          { name: "Monthly Performance Reports", desc: "Executive PDF & live dashboards showing cost-per-lead, conversions, and ROI." },
        ],
      },
    ],
    toolkitEyebrow: "OUR DIGITAL TOOLKIT",
    toolkitHeading: "The Tools Behind Smarter Digital Growth",
    toolkitSubtitle:
      "We use industry-leading platforms to research, create, optimize, automate, and measure campaigns that deliver meaningful results.",
    toolkitCategories: [
      {
        id: "seo-research",
        label: "SEO & Research",
        tools: [
          { name: "Google Search Console", usage: "Monitor search performance, indexing and visibility." },
          { name: "Google Analytics 4", usage: "Understand site traffic and how visitors behave." },
          { name: "Semrush", usage: "Keyword, competitor and site research." },
          { name: "Ahrefs", usage: "Backlink and keyword analysis." },
        ],
      },
      {
        id: "advertising",
        label: "Advertising",
        tools: [
          { name: "Google Ads", usage: "Plan and optimize search, display and video campaigns." },
          { name: "Meta Ads Manager", usage: "Run and measure Facebook and Instagram campaigns." },
        ],
      },
      {
        id: "social",
        label: "Social Media Management",
        tools: [
          { name: "Meta Business Suite", usage: "Plan, publish and manage social content and messages." },
          { name: "Buffer", usage: "Schedule posts and track social engagement." },
        ],
      },
      {
        id: "creative",
        label: "Content & Creative",
        tools: [
          { name: "Canva", usage: "Design social posts and marketing creatives." },
          { name: "Adobe Express", usage: "Produce quick branded graphics and short videos." },
        ],
      },
      {
        id: "automation",
        label: "Email Marketing & Automation",
        tools: [
          { name: "Mailchimp", usage: "Build email campaigns and audience segments." },
          { name: "HubSpot", usage: "Manage leads, nurturing and marketing automation." },
        ],
      },
      {
        id: "analytics-tools",
        label: "Analytics & Reporting",
        tools: [
          { name: "Looker Studio", usage: "Build dashboards and clear campaign reports." },
          { name: "Google Analytics 4", usage: "Measure conversions and campaign results." },
        ],
      },
    ],
    processEyebrow: "OUR MARKETING WORKFLOW",
    processHeading: "From Strategy to Measurable Campaign Growth",
    processSubtitle:
      "A clear, data-backed execution cycle designed to capture demand, optimize ad spend, and compound organic rankings.",
    processSteps: [
      {
        num: "01",
        badge: "Audit",
        title: "Audience & Competitor Research",
        desc: "We analyze your target audience, competitors, keyword gaps, and current online presence.",
      },
      {
        num: "02",
        badge: "Plan",
        title: "Channel & Funnel Strategy",
        desc: "Prioritize the right mix of SEO, Google Ads, Meta Ads, social content, and landing pages.",
      },
      {
        num: "03",
        badge: "Track",
        title: "GA4, Pixels & Tag Setup",
        desc: "Configure Google Analytics 4, Tag Manager, Meta Pixel/CAPI, and conversion goals.",
      },
      {
        num: "04",
        badge: "Execute",
        title: "Campaigns & SEO Publishing",
        desc: "Launch paid ad sets, publish optimized content, and roll out monthly social calendars.",
      },
      {
        num: "05",
        badge: "Optimize",
        title: "A/B Testing & Bid Tuning",
        desc: "Refine ad creatives, landing pages, negative keywords, and audience targeting.",
      },
      {
        num: "06",
        badge: "Report",
        title: "Transparent ROI Reporting",
        desc: "Deliver clear metrics on traffic, leads, conversions, and recommended next steps.",
      },
    ],
    advantagesEyebrow: "THE ATRIOWINGS ADVANTAGE",
    advantagesHeading: "Why Choose Atriowings for Digital Marketing?",
    advantagesSubtitle:
      "We combine creative thinking, data-driven decisions, and continuous optimization to turn your digital presence into measurable business growth.",
    advantages: [
      {
        title: "Strategy Built Around Your Goals",
        desc: "Every campaign starts with your business objectives, target audience, and growth priorities.",
      },
      {
        title: "Data-Driven Decisions",
        desc: "We use meaningful performance insights to guide campaign improvements and smarter investments.",
      },
      {
        title: "Creative That Captures Attention",
        desc: "We develop engaging content and campaign concepts that help your brand stand out.",
      },
      {
        title: "Performance-Focused Campaigns",
        desc: "We focus on relevant traffic, quality leads, conversions, and progress toward your goals.",
      },
      {
        title: "Transparent Communication",
        desc: "We provide clear updates, explain performance, and align our work with your priorities.",
      },
      {
        title: "Continuous Optimization",
        desc: "We review campaign results and refine our approach as audience behavior and business needs evolve.",
      },
    ],
    faqEyebrow: "NEED TO KNOW MORE?",
    faqHeading: "Frequently Asked Questions",
    faqSubtitle:
      "Find answers about our digital marketing services, campaigns, reporting, and collaboration.",
    faqs: [
      {
        q: "What digital marketing services do you offer?",
        a: "We offer SEO, social media marketing, paid advertising, content marketing, email marketing, and performance analytics tailored to business goals.",
      },
      {
        q: "How do you develop a digital marketing strategy?",
        a: "We consider your goals, target audience, competitors, and current online presence before recommending suitable channels and campaign priorities.",
      },
      {
        q: "How long does SEO take to show results?",
        a: "SEO typically takes several months to show meaningful progress. Timelines vary based on competition, website condition, and the work required.",
      },
      {
        q: "Can you manage our social media accounts?",
        a: "Yes. Depending on your requirements, we can help with content planning, creative assets, publishing, audience engagement, and performance tracking.",
      },
      {
        q: "Do you offer Google Ads and social media advertising?",
        a: "Yes. Campaigns can be planned and optimized around your audience, objectives, budget, and conversion goals.",
      },
      {
        q: "How do you measure campaign performance?",
        a: "We track relevant metrics such as traffic, engagement, leads, conversions, and campaign cost to evaluate progress against agreed goals.",
      },
      {
        q: "Will I receive regular reports?",
        a: "Reporting frequency and format can be agreed upon at the beginning of the engagement, with insights into performance and recommended next steps.",
      },
      {
        q: "How can I get started with Atriowings?",
        a: "Contact our team to discuss your business goals, current challenges, and priorities. We can then recommend an appropriate approach.",
      },
    ],
    ctaEyebrow: "START A CONVERSATION",
    ctaHeading: "Ready to turn your traffic into growth?",
    ctaDescription:
      "Tell us about your business and goals, and we will map out the right digital marketing plan for you.",
    ctaLabel: "Get a Free Consultation",
  },

  "web-developing": {
    slug: "web-developing",
    eyebrow: "WEB DEVELOPMENT SERVICES",
    heroTitle: "Digital Experiences Designed Around",
    heroAccent: "Your Business",
    heroDescription:
      "Every business has different goals. We build tailored web experiences that combine thoughtful planning, responsive UI/UX, reliable engineering, and fast performance.",
    heroCtaLabel: "Speak with a Web Specialist",
    heroTags: ["Website Planning & Strategy", "Human-Centered UI/UX", "Performance & Speed Tuning"],
    heroVisualImage: "/img/Services/webdesiging1.webp",
    heroVisualAlt: "Atriowings Web Development Responsive Engineering Visual",
    overviewEyebrow: "OUR APPROACH",
    overviewHeading: "Digital Experiences Designed Around Your Business",
    overviewParagraphs: [
      "Every business has different goals. We build tailored web experiences that combine thoughtful design, reliable technology, and intuitive functionality.",
      "Our comprehensive development process begins with in-depth website planning and empathetic UI/UX research. We ensure every page journey is purposeful, reducing bounce rates and guiding users directly toward conversion.",
      "Under the hood, we engineer responsive, high-performance codebases that load quickly across all devices. Combined with SEO-ready structures and ongoing maintenance, our websites deliver sustainable digital growth.",
    ],
    overviewImage: "/img/Services/webdesiging2.webp",
    overviewImageAlt: "Atriowings Web Design & Development Team Collaboration",
    capabilitiesEyebrow: "CAPABILITIES",
    capabilitiesHeading: "Services We Offer",
    capabilitiesSubtitle:
      "End-to-end web engineering capabilities designed to satisfy diverse commercial requirements, from lean company portals to complex web applications.",
    capabilities: [
      {
        id: "business-websites",
        num: "01",
        category: "Websites",
        title: "Business Website Development",
        short: "Corporate Sites",
        desc: "Professional, bespoke websites engineered to establish authority, communicate your services clearly, and turn visitors into qualified inquiries.",
        detail:
          "We design and build custom corporate, portfolio, and company profile sites planned around your audience, brand, and conversion goals rather than one-size-fits-all templates.",
        subServices: [
          { name: "Brand Credibility", desc: "Custom visual identity and structured storytelling that build immediate client trust." },
          { name: "Custom CMS", desc: "Manage pages, blogs, and service updates effortlessly without touching code." },
          { name: "Lead Generation", desc: "Clear calls to action and conversion-focused enquiry forms across key touchpoints." },
          { name: "SEO-Ready Architecture", desc: "Clean semantic HTML, metadata, sitemaps, and structured headings built for search visibility." },
        ],
      },
      {
        id: "web-apps",
        num: "02",
        category: "Web Apps",
        title: "Custom Web Applications",
        short: "Web Apps",
        desc: "Interactive web applications tailored directly to your business workflows, cloud systems, and real-time operational demands.",
        detail:
          "From client portals and admin dashboards to full-stack platforms, we engineer maintainable React and Next.js applications backed by structured databases and secure APIs.",
        subServices: [
          { name: "React & Next.js Architecture", desc: "Component-driven frontend structures built for clarity and rapid iteration." },
          { name: "Cloud & REST APIs", desc: "Reliable backend integrations connecting payment gateways, CRMs, and business tools." },
          { name: "Dynamic Dashboards", desc: "Role-based admin panels, reporting views, data tables, and interactive workflows." },
          { name: "Database Modeling", desc: "Well-structured PostgreSQL and MongoDB schemas designed for data integrity." },
        ],
      },
      {
        id: "ecommerce",
        num: "03",
        category: "E-Commerce",
        title: "E-commerce Development",
        short: "E-Commerce",
        desc: "Scalable online shopping experiences built with smooth product discovery, secure checkout workflows, and inventory sync.",
        detail:
          "Turn browsers into buyers with fast-loading product catalogs, intuitive filtering, mobile-friendly carts, and trusted payment gateway integrations.",
        subServices: [
          { name: "Payment Gateways", desc: "Seamless checkout setup with trusted payment processors and order confirmations." },
          { name: "Inventory Sync", desc: "Real-time SKU, pricing, and stock status tracking across categories." },
          { name: "Conversion Focused", desc: "Streamlined product pages and checkout steps engineered to minimize cart drop-offs." },
          { name: "Order Management", desc: "Clear order tracking, customer accounts, and automated dispatch notifications." },
        ],
      },
      {
        id: "responsive-design",
        num: "04",
        category: "Frontend",
        title: "Responsive Web Design",
        short: "Responsive UI",
        desc: "Fluid, multi-breakpoint interfaces that adapt smoothly and intuitively across smartphones, tablets, laptops, and desktop monitors.",
        detail:
          "Every layout, navigation bar, and interactive component is tested across real screen sizes so visitors get a consistent, effortless experience on every device.",
        subServices: [
          { name: "Mobile-First", desc: "Layouts designed first for thumb-friendly mobile browsing before scaling up." },
          { name: "Touch-Optimized", desc: "Comfortable tap targets, responsive drawers, and smooth gesture interactions." },
          { name: "Pixel Precision", desc: "Crisp typography, balanced spacing, and consistent visual hierarchy across breakpoints." },
          { name: "Cross-Browser QA", desc: "Verified rendering and layout stability across modern desktop and mobile browsers." },
        ],
      },
      {
        id: "redesign",
        num: "05",
        category: "Modernization",
        title: "Website Redesign",
        short: "Redesign",
        desc: "Comprehensive modernization of legacy websites to elevate visual aesthetics, streamline navigation, and boost performance and UX.",
        detail:
          "We review your current site and refresh its design, loading speed, usability, and mobile experience—or rebuild it on a modern foundation while preserving working content and SEO equity.",
        subServices: [
          { name: "UI/UX Overhaul", desc: "Modernized layouts and clearer user journeys that keep visitors engaged." },
          { name: "Speed Boost", desc: "Eliminating heavy legacy bloat for fast page loads and improved Core Web Vitals." },
          { name: "Brand Refresh", desc: "Updated visual system aligned with your current positioning and audience expectations." },
          { name: "Content Preservation", desc: "Careful URL mapping and structural migration so existing rankings remain protected." },
        ],
      },
      {
        id: "maintenance",
        num: "06",
        category: "Support",
        title: "Website Maintenance",
        short: "Maintenance",
        desc: "Dedicated ongoing technical support, security hardening, dependency updates, and continuous speed optimization to keep your site pristine.",
        detail:
          "Launch is just the beginning. We monitor uptime, apply security patches, update dependencies, and implement iterative enhancements so your website stays dependable.",
        subServices: [
          { name: "Security Patches", desc: "Regular dependency updates, route hardening, and proactive vulnerability checks." },
          { name: "Speed Audits", desc: "Ongoing Core Web Vitals monitoring and asset optimization as content grows." },
          { name: "Uptime Monitoring", desc: "Proactive checks and rapid troubleshooting to keep critical pages online." },
          { name: "Content & Feature Updates", desc: "Reliable engineering support whenever your business needs new sections or integrations." },
        ],
      },
    ],
    toolkitEyebrow: "OUR TECHNOLOGY",
    toolkitHeading: "Technologies We Build With",
    toolkitSubtitle:
      "Our developers use modern, reliable technologies to build scalable websites, powerful applications, and seamless digital experiences.",
    toolkitCategories: [
      {
        id: "frontend",
        label: "Frontend",
        tools: [
          { name: "React", usage: "Interactive component-driven UI architectures." },
          { name: "Next.js", usage: "Server-rendered and static web platforms built for speed & SEO." },
          { name: "JavaScript & TypeScript", usage: "Type-safe, maintainable frontend and full-stack logic." },
          { name: "HTML5 & CSS3", usage: "Semantic markup and responsive modern layouts." },
          { name: "Tailwind CSS", usage: "Consistent, high-speed utility styling systems." },
          { name: "Vue.js", usage: "Progressive reactive web interfaces when projects call for it." },
        ],
      },
      {
        id: "backend",
        label: "Backend & APIs",
        tools: [
          { name: "Node.js & Express.js", usage: "Fast, scalable server APIs and business integrations." },
          { name: "Java & Spring Boot", usage: "Enterprise-grade backend services for complex systems." },
          { name: "PostgreSQL", usage: "Relational data modeling for reliable, structured storage." },
          { name: "MongoDB", usage: "Flexible document storage for dynamic content schemas." },
        ],
      },
      {
        id: "workflow",
        label: "Design & Dev Tools",
        tools: [
          { name: "Figma", usage: "Collaborative UI wireframes, prototypes, and design hand-off." },
          { name: "Git & GitHub", usage: "Version-controlled engineering workflows and code reviews." },
          { name: "Postman", usage: "API contract validation and endpoint testing." },
        ],
      },
    ],
    processEyebrow: "DEVELOPMENT PHASES",
    processHeading: "Our Methodology",
    processSubtitle:
      "From the first idea to the final launch, every step is designed to deliver a better digital experience.",
    processSteps: [
      {
        num: "01",
        badge: "Analyze",
        title: "Discovery",
        desc: "Understand the business, audience, goals, and project requirements.",
      },
      {
        num: "02",
        badge: "Plan",
        title: "Strategy & Planning",
        desc: "Define the project scope, user journey, technology stack, and development roadmap.",
      },
      {
        num: "03",
        badge: "Design",
        title: "UI/UX Design",
        desc: "Create intuitive layouts, interactive prototypes, and visually engaging user experiences.",
      },
      {
        num: "04",
        badge: "Develop",
        title: "Development",
        desc: "Transform approved designs into responsive, functional, and scalable digital solutions.",
      },
      {
        num: "05",
        badge: "Test",
        title: "Testing & Quality",
        desc: "Test functionality, responsiveness, performance, and compatibility to ensure quality.",
      },
      {
        num: "06",
        badge: "Deploy",
        title: "Launch",
        desc: "Deploy the solution, verify the final implementation, and prepare it for real users.",
      },
      {
        num: "07",
        badge: "Grow",
        title: "Support & Growth",
        desc: "Monitor performance, resolve issues, and continuously improve the digital experience.",
      },
    ],
    advantagesEyebrow: "VALUE PROPOSITION",
    advantagesHeading: "Why Choose Atriowings?",
    advantagesSubtitle:
      "We combine deep technical rigor with commercial pragmatism to deliver websites that perform consistently and scale effortlessly.",
    advantages: [
      {
        title: "Responsive & User-Friendly Experiences",
        desc: "Every interface is engineered for frictionless navigation and accessible interactions on every device size.",
      },
      {
        title: "Performance-Focused Development",
        desc: "Speed is a feature. We optimize assets, code-splitting, and load times to achieve strong Core Web Vitals.",
      },
      {
        title: "Solutions Aligned with Business Goals",
        desc: "We do not build generic templates; every module is tailored to drive measurable business traction and retention.",
      },
      {
        title: "Maintainable and Scalable Code",
        desc: "Clean, documented component architectures that can easily grow alongside your evolving business roadmap.",
      },
      {
        title: "Clear Communication Throughout",
        desc: "Transparent milestone reporting, collaborative design reviews, and proactive project management at every step.",
      },
      {
        title: "Ongoing Support and Improvements",
        desc: "Long-term partnership with proactive maintenance, security patches, and iterative enhancements post-launch.",
      },
    ],
    faqEyebrow: "GOT QUESTIONS?",
    faqHeading: "Frequently Asked Questions",
    faqSubtitle:
      "Everything you need to know about our web development process, timelines, deliverables, and support.",
    faqs: [
      {
        category: "Web Development",
        q: "What types of websites do you develop?",
        a: "We build business and corporate websites, landing pages, portfolio and company profile sites, e-commerce stores, web portals and custom web applications. Each one is planned around your audience, brand and goals rather than a one-size-fits-all template.",
      },
      {
        category: "Web Development",
        q: "How long does it take to build a website?",
        a: "It depends on the number of pages, the complexity of the design, the features you need and how quickly content and feedback are shared. After understanding your requirements we give you a realistic timeline with clear milestones.",
      },
      {
        category: "Web Development",
        q: "Will my website work on mobile, tablet, and desktop?",
        a: "Yes. Every site we build is responsive and designed to look and work well across phones, tablets and desktop screens. We test layouts, navigation and performance on common devices and browsers before launch.",
      },
      {
        category: "Web Development",
        q: "Can you redesign or improve my existing website?",
        a: "Yes. We can review your current site and then refresh the design, improve speed, usability and mobile experience, or rebuild it on a modern foundation while keeping the content and structure that already work for you.",
      },
      {
        category: "Process & Pricing",
        q: "How much does a website project cost?",
        a: "Cost depends on scope, complexity, number of features, integrations, design requirements and timeline. Once we understand your requirements we can prepare a clear estimate, so every project is quoted individually.",
      },
      {
        category: "Process & Pricing",
        q: "What information do you need before starting a project?",
        a: "It helps to know your goals, target audience, the features you have in mind, any existing branding or content, examples you like, and your preferred timeline and budget range. If you are unsure about any of these, we can work them out together.",
      },
      {
        category: "Process & Pricing",
        q: "How do you handle revisions and changes during development?",
        a: "We share progress at key stages so you can give feedback early. Reasonable refinements are part of the process, and larger changes to the agreed scope are discussed openly so you understand any effect on timeline or cost.",
      },
      {
        category: "Process & Pricing",
        q: "Will I own the source code and project deliverables?",
        a: "Ownership and handover terms are agreed in writing before the project begins. We will confirm clearly what is delivered to you, including code, design files and access, as part of the project agreement.",
      },
      {
        category: "Process & Pricing",
        q: "Do you provide support after the project launches?",
        a: "Yes. We can provide post-launch support for fixes, monitoring, updates and improvements. The type and duration of support can be agreed with you based on the project.",
      },
      {
        category: "Process & Pricing",
        q: "How can I request a quote for my project?",
        a: "Use the contact form or email us at info@Atriowings.in with a short description of what you need. We will review it, ask any follow-up questions and then get back to you with the next steps.",
      },
    ],
    ctaEyebrow: "START A CONVERSATION",
    ctaHeading: "Ready to Build Your Next Website?",
    ctaDescription:
      "Tell us about your idea, and let's explore how the right web solution can support your business.",
    ctaLabel: "Let's Talk About Your Project",
  },

  "video-ads": {
    slug: "video-ads",
    eyebrow: "VIDEO ADS & EDITING",
    heroTitle: "Ads That Stop the Scroll.",
    heroAccent: "Reels That Sell.",
    heroDescription:
      "High-impact commercial video ads, promotional reels, product demos, and motion graphics designed to capture viewer attention in the first three seconds and boost ad performance.",
    heroCtaLabel: "Book a Video Campaign",
    heroTags: ["9:16 Reels & Shorts", "Commercial Video Ads", "Motion Graphics & Color Grading"],
    heroVisualImage: "/img/Services/video-ads3-opt.webp",
    heroVisualAlt: "Atriowings Commercial Video Production and Editing Studio",
    overviewEyebrow: "OUR WORK IN MOTION",
    overviewHeading: "Visual Storytelling Engineered for Social Traction & Ad Conversions",
    overviewParagraphs: [
      "Video is the most consumed format across social feeds and digital storefronts. Atriowings Technologies produces commercial video ads, engaging Instagram Reels, YouTube Shorts, and corporate motion explainers that communicate product value immediately.",
      "From concept scripting and hook structure to crisp timeline assembly, custom animated typography, sound design, and color grading, we deliver multi-format video creatives built to convert viewers into customers.",
    ],
    overviewImage: "/img/Services/videogif-opt.webp",
    overviewImageAlt: "Atriowings Video Post-Production and Motion Editing",
    capabilitiesEyebrow: "PRODUCTION & EDITING CAPABILITIES",
    capabilitiesHeading: "Video Formats Built for Performance",
    capabilitiesSubtitle:
      "End-to-end scripting, editing, motion graphics, and multi-ratio packaging tailored for Meta Ads, Instagram Reels, YouTube, and product launches.",
    capabilities: [
      {
        id: "commercial-ads",
        num: "01",
        category: "Paid Ads",
        title: "Commercial Video Ads",
        short: "Video Ads",
        desc: "High-converting short ad spots tailored for Meta Ads, YouTube campaigns, and product launches.",
        detail:
          "We craft compelling ad spots structured around proven hook-story-offer pacing, visual product highlights, and clear call-to-action end cards.",
        subServices: [
          { name: "3-Second Opening Hooks", desc: "Dynamic opening frames engineered to stop fast-scrolling social users." },
          { name: "Product Launch Ads", desc: "Spotlight edits showcasing key product benefits, textures, and features." },
          { name: "Offer & Conversion Cuts", desc: "A/B testable hook variations built to improve click-through rates." },
          { name: "CTA End-Cards", desc: "Branded closing sequences prompting direct clicks, inquiries, or purchases." },
        ],
      },
      {
        id: "reels-shorts",
        num: "02",
        category: "Social Reels",
        title: "Instagram Reels & YouTube Shorts",
        short: "Reels & Shorts",
        desc: "Fast-paced, hook-driven vertical (9:16) videos optimized for organic reach and paid social feeds.",
        detail:
          "Vertical video formats with rhythmic cuts, on-beat transitions, dynamic captions for sound-off viewers, and trend-aligned storytelling.",
        subServices: [
          { name: "9:16 Vertical Framing", desc: "Full-screen mobile framing tailored for Reels, Shorts, and Story placements." },
          { name: "Dynamic Captions", desc: "Readable animated subtitles keeping sound-off viewers engaged throughout." },
          { name: "Rhythmic Pacing", desc: "Tight frame-by-frame cutting aligned with background music and voiceovers." },
          { name: "Creator & Brand Reels", desc: "Authentic storytelling edits for service brands, founders, and retail launches." },
        ],
      },
      {
        id: "motion-graphics",
        num: "03",
        category: "Animation",
        title: "Motion Graphics & Kinetic Text",
        short: "Motion Graphics",
        desc: "Custom visual overlays, animated typography, logo reveals, and explainer sequences that clarify your message.",
        detail:
          "Bring static product shots and brand guidelines to life with clean 2D motion graphics, lower thirds, UI callouts, and smooth transitions.",
        subServices: [
          { name: "Animated Typography", desc: "Clean text callouts reinforcing key offers, features, and pricing." },
          { name: "Logo Intros & Outros", desc: "Polished brand stings that anchor every video asset consistently." },
          { name: "Explainer Overlays", desc: "Visual badges, arrows, and UI callouts highlighting product usability." },
          { name: "Custom Transitions", desc: "Seamless visual flow connecting scenes without jarring cuts." },
        ],
      },
      {
        id: "color-audio",
        num: "04",
        category: "Post-Production",
        title: "Color Grading & Sound Design",
        short: "Color & Audio",
        desc: "Consistent brand color grading, crisp audio mixing, voiceovers, and dynamic sound effects.",
        detail:
          "Professional post-production polish in DaVinci Resolve and Adobe Audition ensures every reel sounds crisp and matches your brand palette.",
        subServices: [
          { name: "Color Correction & Grading", desc: "Balanced skin tones, contrast, and brand-consistent visual mood." },
          { name: "Voiceover Sync & Cleanup", desc: "Clear narration leveling and background noise reduction." },
          { name: "Licensed Music & SFX", desc: "Impactful risers, whooshes, and music tracks matched to campaign tempo." },
          { name: "Multi-Track Mixing", desc: "Balanced audio levels optimized for mobile speakers and headphones." },
        ],
      },
      {
        id: "product-videos",
        num: "05",
        category: "Product",
        title: "Product Walkthroughs & Brand Films",
        short: "Product Films",
        desc: "Clear product demonstrations, service explainers, and corporate story videos that build buyer confidence.",
        detail:
          "Showcase how your product or software works in real life with focused feature demonstrations and structured brand narratives.",
        subServices: [
          { name: "Feature Demonstrations", desc: "Step-by-step visual walkthroughs answering buyer questions quickly." },
          { name: "E-Commerce Video Cards", desc: "Short marketplace videos designed for product pages and social catalogs." },
          { name: "Corporate Explainers", desc: "Professional company story videos for websites and client pitches." },
          { name: "Multi-Ratio Exports", desc: "Delivered ready in 9:16, 16:9, and 1:1 formats for every channel." },
        ],
      },
      {
        id: "ad-packaging",
        num: "06",
        category: "Delivery",
        title: "Multi-Format Ad Packaging",
        short: "Asset Packaging",
        desc: "Ready-to-publish exports across 9:16 vertical, 16:9 widescreen, and 1:1 feed ratios with thumbnail frames.",
        detail:
          "Stop re-cropping assets yourself. We package every final edit into exact platform aspect ratios and compressed web-ready deliverables.",
        subServices: [
          { name: "9:16 / 16:9 / 1:1 Cuts", desc: "Re-framed compositions keeping subjects centered in every ratio." },
          { name: "Thumbnail Frames", desc: "High-contrast cover frames designed to improve organic click-throughs." },
          { name: "Fast 3–5 Day Turnaround", desc: "Structured review rounds delivering campaign-ready files on schedule." },
          { name: "Full Commercial Rights", desc: "Unrestricted usage across websites, Meta Ads, YouTube, and print displays." },
        ],
      },
    ],
    toolkitEyebrow: "PRODUCTION STACK",
    toolkitHeading: "Studio & Post-Production Tools",
    toolkitSubtitle:
      "Industry-standard editing, motion design, audio mixing, and color grading tools for crisp commercial deliverables.",
    toolkitCategories: [
      {
        id: "editing-suite",
        label: "Editing & Post-Production",
        tools: [
          { name: "Adobe Premiere Pro", usage: "Multi-track commercial timeline editing and pacing." },
          { name: "Adobe After Effects", usage: "Motion graphics, kinetic typography, and visual overlays." },
          { name: "DaVinci Resolve", usage: "Precision color grading and cinematic tone matching." },
          { name: "Adobe Audition", usage: "Voiceover cleanup, sound design, and audio mastering." },
          { name: "Adobe Photoshop", usage: "Custom thumbnails, title cards, and visual graphics." },
        ],
      },
    ],
    processEyebrow: "OUR WORKFLOW",
    processHeading: "From Brief to Final Video Assets",
    processSubtitle:
      "A simple, streamlined creative workflow to deliver scroll-stopping video ads on time, every time.",
    processSteps: [
      {
        num: "01",
        badge: "Quick & Easy",
        title: "Share Your Brief",
        desc: "Tell us your product, campaign goal, platform, and references. We align on hooks and deliverables.",
      },
      {
        num: "02",
        badge: "Script & Plan",
        title: "Script & Storyboard",
        desc: "We structure the opening hook, shot sequence, captions, and pacing before editing begins.",
      },
      {
        num: "03",
        badge: "Motion & Edit",
        title: "Assemble, Animate & Mix",
        desc: "Cut the timeline, layer custom motion graphics, sound effects, and brand color grading.",
      },
      {
        num: "04",
        badge: "On-Time Delivery",
        title: "Review & Multi-Format Export",
        desc: "Incorporate your feedback and deliver crisp 9:16, 16:9, and 1:1 campaign-ready files.",
      },
    ],
    advantagesEyebrow: "THE ATRIOWINGS STUDIO ADVANTAGE",
    advantagesHeading: "Why Brands Choose Us for Video Ads & Editing",
    advantagesSubtitle:
      "We don't just cut clips—we craft hook-driven visual assets engineered to hold viewer attention and improve campaign performance.",
    advantages: [
      {
        title: "Hook-First Ad Structure",
        desc: "Every edit leads with strong visual hooks in the first 3 seconds to maximize retention.",
      },
      {
        title: "3–5 Business Day Turnaround",
        desc: "Streamlined rough-cut previews and final masters delivered quickly for active campaign launches.",
      },
      {
        title: "Optimized for Reels & Paid Ads",
        desc: "Formatted natively for Instagram Reels, Meta Ads, YouTube Shorts, and website hero banners.",
      },
      {
        title: "Sound-Off Caption Clarity",
        desc: "Dynamic on-screen typography ensures your core offer lands even when viewers watch muted.",
      },
      {
        title: "Multi-Ratio Deliverables",
        desc: "Receive properly framed 9:16 vertical, 16:9 landscape, and 1:1 square exports in one handoff.",
      },
      {
        title: "Full Commercial Usage Rights",
        desc: "Use your final video ads across organic social, paid ad accounts, and landing pages without recurring fees.",
      },
    ],
    faqEyebrow: "COMMONLY ASKED QUESTIONS",
    faqHeading: "Frequently Asked Questions",
    faqSubtitle:
      "Everything you need to know about our commercial video ads, reels editing, formats, and turnaround.",
    faqs: [
      {
        q: "What is your turnaround time for commercial video ads?",
        a: "Our standard turnaround is 3 to 5 business days after receiving your brief and footage. Initial preview cuts are shared quickly for feedback before final polish.",
      },
      {
        q: "Do you create commercial video ads optimized for Instagram Reels and Meta Ads?",
        a: "Yes. We produce vertical (9:16) reels, 16:9 widescreen banners, and 1:1 feed ads with captivating opening hooks, text overlays, sound effects, and licensed background music.",
      },
      {
        q: "What aspect ratios do you deliver?",
        a: "We deliver 9:16 vertical (Instagram Reels, YouTube Shorts), 16:9 widescreen (YouTube, websites), and 1:1 square (social feeds) so your creatives fit every placement cleanly.",
      },
      {
        q: "How many revision rounds are included?",
        a: "We include 2 rounds of structural edits at the rough-cut stage and 1 final polish round to make sure pacing, text, and audio match your brand expectations.",
      },
      {
        q: "Do I own full commercial rights to the video ads?",
        a: "Yes. Upon final delivery, you receive unrestricted commercial rights to use your video assets across your website, social media channels, and paid ad campaigns.",
      },
    ],
    ctaEyebrow: "GET STARTED TODAY",
    ctaHeading: "Ready to Launch Scroll-Stopping Video Ads?",
    ctaDescription:
      "Share your campaign goals or product footage with us and let's craft video creatives built to convert.",
    ctaLabel: "Book a Video Campaign",
  },

  "product-design": {
    slug: "product-design",
    eyebrow: "UI/UX & PRODUCT DESIGN SERVICES",
    heroTitle: "Product Design Built for",
    heroAccent: "Clarity and Conversion",
    heroDescription:
      "Great design is not just how a system looks, but how effortlessly it operates. We craft intuitive UI/UX systems, interactive Figma prototypes, and specialized billing & management software interfaces.",
    heroCtaLabel: "Discuss Your Product Design",
    heroTags: ["UI/UX & Figma Systems", "Billing & Management Products", "Seamless Dev Hand-off"],
    heroVisualImage: "/img/Services/product2.webp",
    heroVisualAlt: "Atriowings UI/UX and Product Design Interface Visual",
    overviewEyebrow: "OUR DESIGN PHILOSOPHY",
    overviewHeading: "Shape How Users Interact with Your Product & Software",
    overviewParagraphs: [
      "Atriowings Technologies designs digital interfaces that make complex data structures, billing workflows, and multi-role enterprise portals feel natural and effortless to navigate.",
      "From mapping custom user journeys and constructing atomic Figma component libraries to designing full product suites—including Textile Billing, Retail Billing, Pharmacy Billing, Temple Management, HRMS, and HMS—every screen is built to reduce friction and accelerate daily operations.",
    ],
    overviewImage: "/img/Services/Productimgdesignimg2.webp",
    overviewImageAlt: "Atriowings Product Interface Wireframes and Design Tokens",
    capabilitiesEyebrow: "UI/UX CAPABILITIES",
    capabilitiesHeading: "Product Design Services",
    capabilitiesSubtitle:
      "Full lifecycle product design covering user research, interactive prototyping, scalable design systems, and developer-ready hand-off.",
    capabilities: [
      {
        id: "figma-prototyping",
        num: "01",
        category: "Prototyping",
        title: "Figma Prototyping",
        short: "Prototyping",
        desc: "High-fidelity, interactive Figma prototypes demonstrating click pathways, menu structures, and transitions.",
        detail:
          "Validate workflows and stakeholder feedback before committing engineering time with realistic clickable product prototypes.",
        subServices: [
          { name: "Interactive Click Flows", desc: "Realistic screen-to-screen navigation validating user journeys early." },
          { name: "Multi-Viewport Mockups", desc: "Dedicated layouts for desktop dashboards, POS counters, and mobile views." },
          { name: "Micro-Interaction Specs", desc: "Clear state transitions, hover cues, and modal behaviors." },
          { name: "Stakeholder Review Links", desc: "Shareable Figma prototypes for rapid commenting and sign-off." },
        ],
      },
      {
        id: "ux-research",
        num: "02",
        category: "Research",
        title: "UX Research & Workflow Mapping",
        short: "UX Research",
        desc: "Studying user behavior patterns, operator workflows, and layout usability to eliminate daily friction.",
        detail:
          "Especially for high-volume billing counters, clinics, and HR teams, understanding real operator speed and shortcuts makes all the difference.",
        subServices: [
          { name: "Operator Workflow Audits", desc: "Identifying repetitive clicks and streamlining billing or admin steps." },
          { name: "Role & Permission Mapping", desc: "Tailoring interface views for cashiers, managers, doctors, and admins." },
          { name: "Usability Testing", desc: "Testing click-paths with real users to catch confusion early." },
          { name: "Information Architecture", desc: "Logical grouping of complex menus, ledgers, and reports." },
        ],
      },
      {
        id: "user-flows",
        num: "03",
        category: "Architecture",
        title: "User Flows & Sitemaps",
        short: "User Flows",
        desc: "Logical layout structures ensuring customers and staff complete tasks with minimal clicks.",
        detail:
          "From onboarding wizards to multi-step billing checkouts, we map every edge case, empty state, and error prompt clearly.",
        subServices: [
          { name: "Task Flow Diagrams", desc: "Step-by-step pathways for onboarding, invoicing, and approvals." },
          { name: "Edge-Case & Error States", desc: "Helpful validation messages, empty states, and confirmation dialogs." },
          { name: "Navigation Hierarchies", desc: "Intuitive sidebars, quick-search bars, and keyboard-friendly menus." },
          { name: "Conversion Checklists", desc: "Streamlined SaaS sign-up and demo request funnels." },
        ],
      },
      {
        id: "design-systems",
        num: "04",
        category: "Systems",
        title: "Design Systems & Styleguides",
        short: "Design Systems",
        desc: "Strict typography rules, reusable brand palettes, and documented component states for growing products.",
        detail:
          "Keep every screen visually cohesive as your product scales across modules and engineering teams.",
        subServices: [
          { name: "Color & Typography Tokens", desc: "Accessible contrast ratios and consistent typographic scale." },
          { name: "Form & Table Standards", desc: "Clean data tables, filters, badges, and validation inputs." },
          { name: "Component Variants", desc: "Default, hover, active, loading, and disabled states defined once." },
          { name: "Brand Alignment", desc: "Cohesive navy, cyan, and neutral visual systems tailored to your brand." },
        ],
      },
      {
        id: "atomic-design",
        num: "05",
        category: "UI Craft",
        title: "Atomic Design Principles",
        short: "Atomic UI",
        desc: "Modular interface building blocks ensuring consistency across web apps, POS screens, and mobile viewports.",
        detail:
          "Reusable atoms, molecules, and organisms allow new product features to ship faster without visual drift.",
        subServices: [
          { name: "Reusable UI Primitives", desc: "Buttons, inputs, pills, and cards standardized across every module." },
          { name: "Dashboard Templates", desc: "Clean KPI cards, chart containers, and reporting layouts." },
          { name: "Responsive Grids", desc: "Predictable spacing and grid alignment from wide monitors to tablets." },
          { name: "Iconography Consistency", desc: "Unified stroke weights and visual cues across all screens." },
        ],
      },
      {
        id: "dev-handoff",
        num: "06",
        category: "Delivery",
        title: "Developer Hand-off",
        short: "Dev Hand-off",
        desc: "Clean layout specs, vector icons, and CSS design tokens packaged for rapid frontend implementation.",
        detail:
          "Our designers understand frontend code, supplying organized Figma files that translate directly into clean React and Tailwind components.",
        subServices: [
          { name: "Structured Figma Layers", desc: "Auto-layout frames and named components ready for inspection." },
          { name: "SVG & Asset Exports", desc: "Optimized icons, illustrations, and responsive image ratios." },
          { name: "CSS & Spacing Tokens", desc: "Exact hex codes, radii, shadows, and padding scales documented." },
          { name: "QA Design Reviews", desc: "Side-by-side review during frontend build to preserve visual fidelity." },
        ],
      },
    ],
    toolkitEyebrow: "DESIGN TOOLKIT",
    toolkitHeading: "Tools Behind Our Product Design",
    toolkitSubtitle:
      "Modern collaborative prototyping, vector illustration, and design-system tooling for rapid, developer-ready product interfaces.",
    toolkitCategories: [
      {
        id: "design-tools",
        label: "Design & Prototyping",
        tools: [
          { name: "Figma", usage: "Interactive UI mockups, auto-layout components, and dev hand-off." },
          { name: "FigJam", usage: "User journey mapping, sitemaps, and stakeholder workshops." },
          { name: "Design Systems", usage: "Reusable color, typography, and component token libraries." },
          { name: "Adobe Illustrator", usage: "Custom vector icons, diagrams, and brand illustrations." },
          { name: "Adobe Photoshop", usage: "UI presentation mockups and product imagery refinement." },
        ],
      },
    ],
    processEyebrow: "OUR DESIGN PROCESS",
    processHeading: "Structured UI/UX Lifecycle from Discovery to Hand-Off",
    processSubtitle:
      "Every screen is researched, prototyped, and tested before engineering begins so products launch faster with fewer revisions.",
    processSteps: [
      {
        num: "01",
        badge: "Empathize",
        title: "Empathize & Audit",
        desc: "Interview stakeholders and study real user and operator workflows.",
      },
      {
        num: "02",
        badge: "Define",
        title: "Define Requirements",
        desc: "Structure system modules, user roles, and primary product objectives.",
      },
      {
        num: "03",
        badge: "Ideate",
        title: "Wireframe & Flows",
        desc: "Sketch layout options and map intuitive click-paths across screens.",
      },
      {
        num: "04",
        badge: "Prototype",
        title: "High-Fidelity Figma UI",
        desc: "Design polished components, billing tables, and interactive flows.",
      },
      {
        num: "05",
        badge: "Test",
        title: "Usability Validation",
        desc: "Walk through click-paths with users to eliminate friction points.",
      },
      {
        num: "06",
        badge: "Deliver",
        title: "Developer Hand-Off",
        desc: "Hand over structured Figma design systems, tokens, and SVG assets.",
      },
    ],
    advantagesEyebrow: "THE ATRIOWINGS ADVANTAGE",
    advantagesHeading: "Why Choose Atriowings for Product Design?",
    advantagesSubtitle:
      "We combine clean visual craft with deep understanding of business workflows—from billing counters to enterprise dashboards.",
    advantages: [
      {
        title: "Visual Rigor & Clarity",
        desc: "Clean layouts using precise grid alignment, readable typography, and balanced hierarchy.",
      },
      {
        title: "Workflow-First Usability",
        desc: "Every button, shortcut, and screen flow is mapped to minimize clicks and operator fatigue.",
      },
      {
        title: "Seamless Developer Hand-off",
        desc: "Our designers structure files using real component logic and Tailwind-friendly spacing.",
      },
      {
        title: "Domain-Tested Business Software UX",
        desc: "Proven interface patterns across Textile, Retail, Pharmacy, Temple, HRMS, and HMS software.",
      },
      {
        title: "Scalable Design Systems",
        desc: "Reusable UI kits keep multi-module products consistent as new features ship.",
      },
      {
        title: "Collaborative Iteration",
        desc: "Clickable Figma previews let your team review and refine every flow prior to coding.",
      },
    ],
    faqEyebrow: "NEED TO KNOW MORE?",
    faqHeading: "Frequently Asked Questions",
    faqSubtitle:
      "Common questions about our UI/UX process, software product designs, Figma deliverables, and collaboration.",
    faqs: [
      {
        q: "What assets do you deliver at the end of a product design project?",
        a: "You receive organized, editable Figma files containing atomic design components, responsive desktop/tablet/mobile UI screens, interactive clickable prototypes, and SVG asset exports.",
      },
      {
        q: "Do you design interfaces for business software like Billing, HRMS, and HMS?",
        a: "Yes. We specialize in complex operational interfaces including Textile Billing Software, Retail Billing Software, Pharmacy Billing Software, Temple Management Software, HRMS, and HMS.",
      },
      {
        q: "Can you redesign an existing legacy software or dashboard UI?",
        a: "Yes. We audit your existing workflows, simplify cluttered screens, modernize the design system, and deliver updated Figma specs ready for frontend implementation.",
      },
      {
        q: "Do you also handle frontend implementation if needed?",
        a: "Yes, our web engineering team can seamlessly implement approved Figma product designs into React or Next.js applications as a separate follow-on engagement.",
      },
    ],
    ctaEyebrow: "START A CONVERSATION",
    ctaHeading: "Ready to Design a Product Users Love?",
    ctaDescription:
      "Share your product idea or software workflow challenges with us, and let's craft an intuitive, high-clarity UI/UX system.",
    ctaLabel: "Discuss Your Product Design",
  },
};
