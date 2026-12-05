import "dotenv/config";
import fs from "fs";
import path from "path";
import { PrismaClient, PublishStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Atriowings Technologies database...");

  // 1. Site Settings
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      companyName: "Atriowings Technologies",
      tagline: "Web Development, Digital Marketing & Product Services",
      email: "info@atriowings.in",
      phone: "+91 8825948859",
      address:
        "No. 1, Gurudev Complex, 57th St, Venkatraman Nagar, Korattur, Chennai, Tamil Nadu 600080.",
      workingHours: "Mon - Sat: 9:00 AM - 7:00 PM",
      twitterUrl: "https://x.com/atriowings",
      facebookUrl: "https://www.facebook.com/share/1EFt4L3q4p/",
      linkedinUrl:
        "https://www.linkedin.com/posts/atriowings_atriowings-atriowingstechnologies-business-activity-6910483218567741440-4G05/",
      instagramUrl: "https://www.instagram.com/atriowings.technologies/",
      footerDescription:
        "We are proud to offer a wide range of web development and digital marketing services to build brand recognition and ultimately serve your customers well.",
      defaultSeoTitle:
        "Atriowings Technologies | Web Development & Digital Marketing",
      defaultSeoDescription:
        "Atriowings Technologies delivers expert web development, SEO, and digital marketing services to help your business grow.",
      defaultOgImage: "/img/og-image.png",
    },
  });

  // 2. Page Content
  const pageContents = [
    {
      pageKey: "home",
      sectionKey: "hero",
      title: "Web Development, Digital Marketing & Product Services",
      subtitle:
        "Atriowings Technologies is a leading global IT Solutions company that offers web development, digital marketing, product design and multimedia services.",
      body: "Empowering brands worldwide with modern web engineering, measurable digital marketing campaigns, intuitive product design, and high-converting multimedia.",
      ctaLabel: "Let's Talk",
      ctaHref: "/contact",
      imageUrl: "/img/hero-slide-1.webp",
    },
    {
      pageKey: "home",
      sectionKey: "intro",
      title: "The Best IT Solutions With Six Years of Experience",
      subtitle: "Who We Are",
      body: "Atriowings Technologies is a leading global IT Solutions company that offers web development, digital marketing, and multimedia services. We are dedicated, passionate service providers offering the best industry practices synced with technology expertise and business domain knowledge to drive the digital revolution.",
      ctaLabel: "About Atriowings",
      ctaHref: "/about",
      imageUrl: "/img/about2.webp",
    },
    {
      pageKey: "about",
      sectionKey: "story",
      title: "The Best IT Solutions With Six Years of Experience",
      subtitle: "Our Story",
      body: "Upgrade your IT Solutions by collaborating with a highly-skilled, experienced, hand-picked team of experts. We ensure your project is in your hands on time at an affordable price.\n\nSince day one, we have believed in a mutual win by creating world-class digital solutions. We paved our path in digital transformation through our proficiency in understanding business challenges and professional competence. We constantly strive to help our clients by harnessing the power of digital solutions, analytics, and advanced technologies to scale clients' businesses.",
      ctaLabel: "Request a Consultation",
      ctaHref: "/contact?tab=quote",
      imageUrl: "/img/about1.webp",
    },
    {
      pageKey: "about",
      sectionKey: "mission",
      title: "Our Mission",
      subtitle: "Driving Measurable Digital Transformation",
      body: "To empower growing businesses and enterprises with reliable, high-performance web engineering, ROI-focused digital marketing, and user-centered product design delivered on time and at fair value.",
      ctaLabel: null,
      ctaHref: null,
      imageUrl: null,
    },
    {
      pageKey: "about",
      sectionKey: "vision",
      title: "Our Vision",
      subtitle: "A Trusted Global Technology Partner",
      body: "To be the go-to digital transformation partner for ambitious brands worldwide—combining engineering rigor, creative storytelling, and transparent analytics for mutual long-term success.",
      ctaLabel: null,
      ctaHref: null,
      imageUrl: null,
    },
    {
      pageKey: "about",
      sectionKey: "approach",
      title: "Our Working Approach",
      subtitle: "Discovery to Long-Term Growth",
      body: "Every engagement follows a structured, transparent lifecycle: deep business discovery, clear architecture and strategy planning, interactive prototyping, clean full-stack implementation, rigorous QA and SEO audits, and continuous post-launch optimization.",
      ctaLabel: "Explore Our Services",
      ctaHref: "/services",
      imageUrl: "/img/Whychooseus.webp",
    },
  ];

  for (const item of pageContents) {
    await prisma.pageContent.upsert({
      where: {
        pageKey_sectionKey: {
          pageKey: item.pageKey,
          sectionKey: item.sectionKey,
        },
      },
      update: {},
      create: item,
    });
  }

  // 3. Services & Features
  const servicesSeed = [
    {
      slug: "web-developing",
      title: "Web Development Built for Speed and Growth",
      eyebrow: "Web Development",
      shortDesc:
        "Fast, responsive and scalable websites designed to turn visitors into customers and fuel business growth.",
      detailedDesc:
        "In today's digital landscape, your website is the primary touchpoint for clients across the globe. At Atriowings Technologies, we design and develop custom web solutions that go beyond visual elegance. We prioritize loading speeds, accessibility, and robust security frameworks.\n\nWhether you require a corporate portfolio, a heavy-traffic dynamic web application, or a multi-vendor e-commerce store, our engineering team implements clean, modular React and Next.js structures that scale seamlessly as your customer base expands.",
      imageUrl: "/img/Services/webdesiging1.webp",
      metricValue: "99+ Performance",
      metricLabel: "Typical Google PageSpeed target score for launched platforms.",
      displayOrder: 1,
      isFeatured: true,
      seoTitle: "Web Development Services in Chennai | Atriowings Technologies",
      seoDescription:
        "Custom Next.js, React, and full-stack web development built for speed, SEO, and scalable business growth.",
      tools: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Prisma",
        "PostgreSQL",
        "Figma",
      ],
      workflowSteps: [
        { number: "01", title: "Discover", desc: "Analyzing your target audience, site goals, and core system requirements." },
        { number: "02", title: "Plan", desc: "Setting route architectures, content outlines, and design visual styleguides." },
        { number: "03", title: "Design", desc: "Creating UI wireframes and high-fidelity interactive Figma mockups." },
        { number: "04", title: "Develop", desc: "Writing clean, type-checked Next.js code and configuring database setups." },
        { number: "05", title: "Test", desc: "Rigorous performance optimization, cross-device checks, and security audits." },
        { number: "06", title: "Launch", desc: "Production compilation, cloud deployment, and monitoring activation." },
      ],
      outcomes: [
        { title: "Faster Loading Speeds", metric: "Under 1.5s", desc: "Lowers bounce rates with optimized server rendering and asset delivery." },
        { title: "Higher Google Rankings", metric: "SEO-First", desc: "Semantic HTML structure and JSON-LD schema boost organic search visibility." },
        { title: "Scalable Infrastructure", metric: "Cloud Ready", desc: "Built on PostgreSQL and modern serverless/container architectures." },
      ],
      faqs: [
        { q: "How long does a typical web project take?", a: "A standard corporate or landing page project takes 3-4 weeks. Complex e-commerce systems or SaaS platforms usually take 6-10 weeks depending on custom features." },
        { q: "Will the website be fully mobile responsive?", a: "Yes, every website we design is fully optimized for mobile devices, tablets, and large screens." },
        { q: "Do you integrate third-party APIs and payment systems?", a: "Yes, we regularly configure secure payment gateways (Razorpay, Stripe) and integrate external APIs, CRMs, and email dispatchers." },
      ],
      features: [
        { icon: "Smartphone", title: "Responsive Layouts", description: "Pixel-perfect rendering across mobile phones, tablets, and high-resolution desktop screens." },
        { icon: "Zap", title: "Blazing Speed", description: "Static and server-rendered Next.js optimizations to keep load times fast." },
        { icon: "Search", title: "SEO-Ready Core", description: "Semantic HTML hierarchy, dynamic metadata, and JSON-LD schema bindings." },
        { icon: "Boxes", title: "Modular Architecture", description: "Component-driven React design system for rapid, clean feature additions." },
        { icon: "ShieldCheck", title: "Strict Security", description: "HTTPS configurations, route protections, and server-side validation." },
        { icon: "Database", title: "Data Integrations", description: "Clean PostgreSQL/Prisma integrations and third-party API workflows." },
      ],
    },
    {
      slug: "digital-marketing",
      title: "Digital Marketing Built for Conversion and ROI",
      eyebrow: "Digital Marketing",
      shortDesc:
        "Result-driven digital marketing campaigns including SEO, paid ads, and social media funnels to scale your brand presence.",
      detailedDesc:
        "In a highly competitive digital market, getting eyes on your platform is only half the battle. Atriowings Technologies focuses on conversion rate optimization (CRO) and direct customer acquisition. We construct custom marketing funnels tailored to your exact industry metrics.\n\nWe audit search console layouts, design optimized Google and Meta ad campaigns, and create engaging social copy that converts casual impressions into qualified sales opportunities.",
      imageUrl: "/img/Services/digitalmarketservice.webp",
      metricValue: "5.8x ROI Target",
      metricLabel: "Typical return on ad spend targeted on optimized campaign systems.",
      displayOrder: 2,
      isFeatured: true,
      seoTitle: "Digital Marketing & SEO Services | Atriowings Technologies",
      seoDescription:
        "Data-driven SEO, Google Ads, Meta Ads, and conversion funnel strategies to scale your customer acquisition.",
      tools: [
        "Google Analytics 4",
        "Google Ads",
        "Meta Ads Manager",
        "Google Search Console",
        "Ahrefs",
        "Semrush",
        "Tag Manager",
      ],
      workflowSteps: [
        { number: "01", title: "Analyze", desc: "Competitor tracking and evaluating your current digital reach." },
        { number: "02", title: "Strategize", desc: "Defining target keywords, ad budgets, and creative messaging." },
        { number: "03", title: "Set Up", desc: "Configuring GA4 tracking tags, pixels, and dedicated landing pages." },
        { number: "04", title: "Execute", desc: "Launching paid campaigns and activating organic search funnels." },
        { number: "05", title: "Optimize", desc: "A/B testing headlines, adjusting bidding, and scaling winning setups." },
        { number: "06", title: "Report", desc: "Granular weekly conversion, traffic source, and ROI breakdowns." },
      ],
      outcomes: [
        { title: "Increased Organic Traffic", metric: "SEO Growth", desc: "Ranks your business for high-intent keywords, generating consistent search views." },
        { title: "Lower Cost Per Acquisition", metric: "Targeted Spend", desc: "Reduces average customer acquisition cost through audience refinement." },
        { title: "Verified Lead Pipelines", metric: "Qualified Leads", desc: "Delivers qualified business enquiries directly to your sales team." },
      ],
      faqs: [
        { q: "What advertising channels do you specialize in?", a: "We specialize in Google Search, Display, Shopping, and YouTube Ads, as well as Meta Ads (Facebook & Instagram) and LinkedIn B2B campaigns." },
        { q: "How long before we start seeing organic SEO results?", a: "Technical fixes show improvements within weeks, while major authority scaling typically takes 3 to 6 months of consistent optimization." },
        { q: "Do you create the ad creatives and graphics?", a: "Yes, our design and media teams create high-converting visual banners, motion ads, and ad copy." },
      ],
      features: [
        { icon: "TrendingUp", title: "Search Engine Optimization", description: "In-depth keyword targeting, on-page optimization, and authority building." },
        { icon: "Megaphone", title: "Paid Advertising", description: "High-converting Google Search, Display, and Meta targeting pipelines." },
        { icon: "Filter", title: "Conversion Funnels", description: "Dedicated landing page flows designed to maximize qualified leads." },
        { icon: "Share2", title: "Social Media Strategy", description: "Structured posting calendars and creative assets to build community trust." },
        { icon: "Mail", title: "Email Campaigns", description: "Segmented email sequences and newsletters to retain customers." },
        { icon: "BarChart3", title: "Metrics Audits", description: "Routine performance reviews using Google Analytics 4 and Search Console." },
      ],
    },
    {
      slug: "product-design",
      title: "Product Development Built for Clarity and Conversion",
      eyebrow: "Product Development",
      shortDesc:
        "Stunning user interfaces and deeply researched user experiences designed to align with user needs and simplify system controls.",
      detailedDesc:
        "Great design is not just how a system looks, but how effortlessly it operates. Atriowings Technologies designs digital interfaces that make complex data structures feel natural and pleasant to navigate.\n\nWe map out custom user journeys, construct atomic design libraries, and deliver high-fidelity interactive Figma prototypes that validate visual ideas prior to starting backend engineering.",
      imageUrl: "/img/Services/product2.webp",
      metricValue: "+85% Usability",
      metricLabel: "Typical improvement in task completion clarity for optimized layouts.",
      displayOrder: 3,
      isFeatured: true,
      seoTitle: "UI/UX & Product Design Services | Atriowings Technologies",
      seoDescription:
        "User-centered product design, Figma prototyping, UX research, and scalable design systems.",
      tools: [
        "Figma",
        "FigJam",
        "Adobe Photoshop",
        "Adobe Illustrator",
        "Design Systems",
      ],
      workflowSteps: [
        { number: "01", title: "Empathize", desc: "Interviewing stakeholders and reviewing audience behavior." },
        { number: "02", title: "Define", desc: "Structuring system requirements, modules, and user objectives." },
        { number: "03", title: "Ideate", desc: "Sketching wireframes and reviewing layout directions." },
        { number: "04", title: "Prototype", desc: "Designing high-fidelity UI components and interactive flows." },
        { number: "05", title: "Test", desc: "Testing click-paths to identify and resolve usability friction." },
        { number: "06", title: "Deliver", desc: "Handing over structured Figma components and design tokens." },
      ],
      outcomes: [
        { title: "Lower System Friction", metric: "Clear UX", desc: "Reduces navigation mistakes by organizing dashboard modules logically." },
        { title: "Accelerated Dev Hand-off", metric: "Clean Specs", desc: "Minimizes front-end revisions with strict Figma component states." },
        { title: "Unified Brand Identity", metric: "Consistent UI", desc: "Creates a cohesive visual appearance across web, app, and marketing." },
      ],
      faqs: [
        { q: "What assets do you deliver at the end of the project?", a: "Organized, editable Figma files containing atomic design components, responsive mobile/desktop UI mockups, interactive prototypes, and SVG exports." },
        { q: "Do you write front-end code for the designs?", a: "Yes, our development team can seamlessly implement the approved Figma designs into production Next.js applications." },
      ],
      features: [
        { icon: "PenTool", title: "Figma Prototyping", description: "Interactive high-fidelity prototypes demonstrating click pathways and transitions." },
        { icon: "Users", title: "UX Research", description: "Studying user behavior patterns, personas, and layout usability." },
        { icon: "GitBranch", title: "User Flows & Sitemaps", description: "Logical navigation structures minimizing steps to conversion." },
        { icon: "Palette", title: "Design Systems", description: "Strict typography rules, reusable palettes, and component states." },
        { icon: "Layers", title: "Atomic Design", description: "Modular interface building blocks for web and mobile viewports." },
        { icon: "Code2", title: "Developer Hand-off", description: "Clean layout specs, vector icons, and CSS design tokens." },
      ],
    },
    {
      slug: "video-ads",
      title: "Video Ads & Editing Built for High Engagement",
      eyebrow: "Video Ads & Editing",
      shortDesc:
        "High-impact video ads, promotional reels, and corporate motion graphics designed to capture attention in the first three seconds.",
      detailedDesc:
        "Video is the most consumed format across the web. Atriowings Technologies creates professional video ads, corporate explainers, and engaging social reels that highlight your product values instantly.\n\nWe structure the edits, apply professional color grading, mix precise sound effects, and design custom motion graphic overlays to deliver high-converting social campaigns.",
      imageUrl: "/img/Services/video-ads3-opt.webp",
      metricValue: "3x Engagement",
      metricLabel: "Typical lift in click-through rates with optimized motion assets.",
      displayOrder: 4,
      isFeatured: false,
      seoTitle: "Video Ads & Motion Editing Services | Atriowings Technologies",
      seoDescription:
        "Commercial video ads, social reels, motion graphics, and professional post-production editing.",
      tools: [
        "Adobe Premiere Pro",
        "Adobe After Effects",
        "DaVinci Resolve",
        "Adobe Photoshop",
        "Adobe Audition",
      ],
      workflowSteps: [
        { number: "01", title: "Script & Storyboard", desc: "Writing ad hooks, dialog outlines, and pacing structure." },
        { number: "02", title: "Assemble", desc: "Selecting the best raw clips and arranging the narrative timeline." },
        { number: "03", title: "Animate", desc: "Adding custom text animations, logo intros, and transitions." },
        { number: "04", title: "Audio & Effects", desc: "Layering music, voiceovers, and dynamic sound design." },
        { number: "05", title: "Color Grade", desc: "Grading clips to match your brand palette and tone." },
        { number: "06", title: "Export", desc: "Rendering HD deliverables in 9:16, 16:9, and 1:1 formats." },
      ],
      outcomes: [
        { title: "Higher Video Retention", metric: "Hook-First", desc: "Dynamic subtitles and pacing keep viewers watching past the 3-second mark." },
        { title: "Increased Click Rates", metric: "Clear CTAs", desc: "End-cards and visual prompts drive viewers directly to your landing pages." },
        { title: "Multi-Format Assets", metric: "Omnichannel", desc: "Ready-to-publish exports for Reels, Shorts, YouTube, and Meta Feeds." },
      ],
      faqs: [
        { q: "What aspect ratios do you deliver?", a: "We deliver 9:16 vertical (Reels, Shorts), 16:9 widescreen (YouTube, websites), and 1:1 square (Feeds)." },
        { q: "How many revision rounds are included?", a: "We include 2 rounds of structural edits at the rough-cut stage and 1 final polish round." },
      ],
      features: [
        { icon: "Film", title: "Video Ads", description: "High-converting short ad spots tailored for Meta and YouTube." },
        { icon: "Sparkles", title: "Motion Graphics", description: "Custom visual overlays, animated typography, and logo cards." },
        { icon: "Volume2", title: "Sound Design", description: "Balanced background tracks, voiceovers, and sound effects." },
        { icon: "Sliders", title: "Color Grading", description: "Professional color matching and grading in DaVinci Resolve." },
        { icon: "Captions", title: "Caption Typography", description: "Readable dynamic captions for sound-off social viewing." },
        { icon: "Video", title: "Asset Packaging", description: "Multi-ratio exports ready for every social and web channel." },
      ],
    },
    {
      slug: "content-writing",
      title: "Content Writing Built for SEO and Authority",
      eyebrow: "Content Writing",
      shortDesc:
        "High-value articles, technical blog writing, and landing page copy written to rank on Google and establish industry leadership.",
      detailedDesc:
        "Search engines reward original, valuable content. Atriowings Technologies writes articles and website copy that solve actual user questions, rather than just filling pages with generic paragraphs.\n\nWe research keywords, compile search intent briefs, outline headings logically, and edit copy to make it clear, engaging, and fully optimized for digital search indexing systems.",
      imageUrl: "/img/Services/contantwriiting1.avif",
      metricValue: "+120% Keyword Reach",
      metricLabel: "Typical increase in organic ranking terms with structured content.",
      displayOrder: 5,
      isFeatured: false,
      seoTitle: "SEO Content Writing & Copywriting Services | Atriowings Technologies",
      seoDescription:
        "Human-written SEO blog posts, website copywriting, and technical documentation that ranks and converts.",
      tools: [
        "Google Docs",
        "Surfer SEO",
        "Ahrefs",
        "Semrush",
        "Grammarly Pro",
      ],
      workflowSteps: [
        { number: "01", title: "Keyword Research", desc: "Finding high-intent search queries matching your audience." },
        { number: "02", title: "Intent Briefing", desc: "Outlining heading structures and primary reader takeaways." },
        { number: "03", title: "Drafting", desc: "Writing engaging, clear body copy by human subject writers." },
        { number: "04", title: "SEO Check", desc: "Auditing keyword placement, meta tags, and internal links." },
        { number: "05", title: "Review", desc: "Collaborating with stakeholders to refine brand voice." },
        { number: "06", title: "Publishing", desc: "Formatting content directly into your CMS with metadata." },
      ],
      outcomes: [
        { title: "Organic Keyword Rankings", metric: "Search Visibility", desc: "Positions your articles for high-intent customer searches." },
        { title: "Longer Session Duration", metric: "Reader Engagement", desc: "Well-structured guides keep visitors reading on your site." },
        { title: "Stronger Brand Authority", metric: "Thought Leadership", desc: "Builds customer trust as an expert resource in your field." },
      ],
      faqs: [
        { q: "Is the content written by humans?", a: "Yes, all our content is researched and written by human copywriters and edited for accuracy and brand voice." },
        { q: "Do you publish the content to our CMS?", a: "Yes, we can format and publish directly into your CMS including SEO metadata and cover images." },
      ],
      features: [
        { icon: "FileText", title: "SEO Blog Articles", description: "Engaging articles optimized around primary and long-tail keywords." },
        { icon: "Target", title: "Copywriting", description: "Persuasive landing page copy written to drive conversions." },
        { icon: "BookOpen", title: "Technical Writing", description: "Clear documentation, case studies, and product guides." },
        { icon: "Newspaper", title: "Press Releases", description: "Structured corporate announcements for media distribution." },
        { icon: "SearchCheck", title: "Keyword Optimization", description: "Natural keyword integration and logical heading hierarchies." },
        { icon: "CheckCircle2", title: "Proofreading & Editing", description: "Strict grammar, tone, and originality verification." },
      ],
    },
    {
      slug: "consultation",
      title: "Business Consultation Built for Strategy and Growth",
      eyebrow: "Consultation",
      shortDesc:
        "Comprehensive technology audits, digital roadmaps, and business strategies designed to optimize operations and scale tech setups.",
      detailedDesc:
        "Using the wrong software stack can limit company growth. Atriowings Technologies conducts deep technology audits to identify operational bottlenecks and scale database setups.\n\nWe draft clear system maps, evaluate hosting costs, design digital transformation strategies, and provide expert guidance to prepare your platforms for future traffic surges.",
      imageUrl: "/img/Services/itsolution2.webp",
      metricValue: "-30% Hosting Costs",
      metricLabel: "Typical server cost reduction targeted via stack optimization.",
      displayOrder: 6,
      isFeatured: false,
      seoTitle: "IT & Digital Strategy Consultation | Atriowings Technologies",
      seoDescription:
        "Technology audits, system architecture planning, cloud cost optimization, and digital growth roadmaps.",
      tools: [
        "System Architecture Maps",
        "PostgreSQL Analyzer",
        "Cloud Cost Audits",
        "Security Reviews",
      ],
      workflowSteps: [
        { number: "01", title: "System Discovery", desc: "Reviewing current codebases, hosting configs, and databases." },
        { number: "02", title: "Identify Bottlenecks", desc: "Tracing API latency and database query bottlenecks." },
        { number: "03", title: "Draft Strategy", desc: "Proposing clean architectural improvements and migrations." },
        { number: "04", title: "Cost Modeling", desc: "Evaluating cloud budgets and redundant subscriptions." },
        { number: "05", title: "Implementation Plan", desc: "Providing a granular, actionable engineering roadmap." },
        { number: "06", title: "Milestone Audit", desc: "Verifying completed improvements and performance metrics." },
      ],
      outcomes: [
        { title: "Optimized Hosting Costs", metric: "Cost Efficiency", desc: "Reduces cloud spend by optimizing queries and caching." },
        { title: "Stable System Architecture", metric: "High Availability", desc: "Prepares your platform to handle traffic spikes reliably." },
        { title: "Aligned Tech Roadmap", metric: "Clear Direction", desc: "Aligns engineering milestones with business growth goals." },
      ],
      faqs: [
        { q: "Do you sign Non-Disclosure Agreements (NDAs)?", a: "Yes, we sign formal NDAs before reviewing any proprietary codebases, databases, or roadmaps." },
        { q: "What deliverables do we get?", a: "A structured audit report covering system vulnerabilities, bottlenecks, cost comparisons, and an implementation blueprint." },
      ],
      features: [
        { icon: "Search", title: "Technology Audits", description: "In-depth review of databases, servers, frameworks, and APIs." },
        { icon: "Network", title: "Architecture Design", description: "High-performance system topologies built for reliability." },
        { icon: "Compass", title: "Growth Roadmapping", description: "Step-by-step technological timelines aligned with business goals." },
        { icon: "ShieldAlert", title: "Security Reviews", description: "Auditing access controls, validation, and data protection." },
        { icon: "Coins", title: "Cost Optimization", description: "Reviewing cloud hosting budgets and eliminating waste." },
        { icon: "Handshake", title: "Strategic Advising", description: "Ongoing review sessions with founders and technical leads." },
      ],
    },
  ];

  for (const s of servicesSeed) {
    const { features, ...serviceData } = s;
    const existing = await prisma.service.findUnique({ where: { slug: s.slug } });
    if (!existing) {
      await prisma.service.create({
        data: {
          ...serviceData,
          features: {
            create: features.map((f, idx) => ({ ...f, displayOrder: idx + 1 })),
          },
        },
      });
    }
  }

  // 4. Portfolio Categories & Projects
  const categories = [
    { name: "Web & Corporate", slug: "web-corporate", displayOrder: 1 },
    { name: "E-Commerce & Travel", slug: "ecommerce-travel", displayOrder: 2 },
    { name: "Digital Marketing & SEO", slug: "digital-marketing-seo", displayOrder: 3 },
    { name: "Healthcare & Education", slug: "healthcare-education", displayOrder: 4 },
  ];

  const catMap: Record<string, string> = {};
  for (const c of categories) {
    const cat = await prisma.portfolioCategory.upsert({
      where: { slug: c.slug },
      update: {},
      create: c,
    });
    catMap[c.slug] = cat.id;
  }

  const projectsSeed = [
    {
      title: "Universal Engineering Portal",
      slug: "universal-engineering-portal",
      summary: "Premium engineering website showcasing machinery portfolios and corporate assets.",
      categoryId: catMap["web-corporate"],
      imageUrl: "/img/portfolio/universal-engineering.webp",
      projectUrl: "/portfolio",
      clientName: "Universal Engineering",
      displayOrder: 1,
      isFeatured: true,
    },
    {
      title: "Travel Hassle Free",
      slug: "travel-hassle-free",
      summary: "Modern dynamic travel agency portal featuring holiday packages and custom queries.",
      categoryId: catMap["ecommerce-travel"],
      imageUrl: "/img/portfolio/travel-hassle-free.webp",
      projectUrl: "https://travelhasslefree.com/",
      clientName: "Travel Hassle Free",
      displayOrder: 2,
      isFeatured: true,
    },
    {
      title: "GJS Hospital Portal",
      slug: "gjs-hospital-portal",
      summary: "User-friendly patient intake and hospital information portal designed for quick mobile access.",
      categoryId: catMap["healthcare-education"],
      imageUrl: "/img/portfolio/gjs-hospitals.webp",
      projectUrl: "https://gjshospitals.com/",
      clientName: "GJS Hospitals",
      displayOrder: 3,
      isFeatured: true,
    },
    {
      title: "PRS Dental Care",
      slug: "prs-dental-care",
      summary: "Clean visual brand system, custom layouts, and responsive appointment booking pages.",
      categoryId: catMap["healthcare-education"],
      imageUrl: "/img/portfolio/prs-dental.webp",
      projectUrl: "https://prsdentalcare.com/",
      clientName: "PRS Dental Care",
      displayOrder: 4,
      isFeatured: true,
    },
    {
      title: "Sivaji Sons Corporate Portal",
      slug: "sivaji-sons-corporate-portal",
      summary: "Enterprise platform layout reflecting trust, heritage, and product catalog depth.",
      categoryId: catMap["web-corporate"],
      imageUrl: "/img/portfolio/sivaji-sons.webp",
      projectUrl: "http://www.sivajison.com/",
      clientName: "Sivaji Sons",
      displayOrder: 5,
      isFeatured: true,
    },
    {
      title: "Dhara Foundations",
      slug: "dhara-foundations",
      summary: "Dynamic community portal showcasing welfare programs and outreach initiatives.",
      categoryId: catMap["web-corporate"],
      imageUrl: "/img/portfolio/dhara-foundations.webp",
      projectUrl: "https://dharafoundations.com/",
      clientName: "Dhara Foundations",
      displayOrder: 6,
      isFeatured: false,
    },
    {
      title: "Ghurudev Academy",
      slug: "ghurudev-academy",
      summary: "Advanced learning portal and educational resource platform for students.",
      categoryId: catMap["healthcare-education"],
      imageUrl: "/img/portfolio/ghurudev.webp",
      projectUrl: "https://ghurudev.in/",
      clientName: "Ghurudev Academy",
      displayOrder: 7,
      isFeatured: false,
    },
    {
      title: "Digital Ghuru Academy",
      slug: "digital-ghuru-academy",
      summary: "Paid ads campaign and lead capture flows scaling student admissions.",
      categoryId: catMap["digital-marketing-seo"],
      imageUrl: "/img/portfolio/digital-ghuru.webp",
      projectUrl: "https://digitalghuru.in/",
      clientName: "Digital Ghuru",
      displayOrder: 8,
      isFeatured: false,
    },
    {
      title: "Newsghuru Media Growth",
      slug: "newsghuru-media-growth",
      summary: "Search engine optimization and high-speed digital publishing architecture.",
      categoryId: catMap["digital-marketing-seo"],
      imageUrl: "/img/portfolio/newsghuru-english.webp",
      projectUrl: "https://www.newsghuru.com/",
      clientName: "Newsghuru",
      displayOrder: 9,
      isFeatured: false,
    },
    {
      title: "Scissors Properties",
      slug: "scissors-properties",
      summary: "Responsive corporate website showcasing real estate portfolios and listings.",
      categoryId: catMap["web-corporate"],
      imageUrl: "/img/portfolio/scissors-properties.webp",
      projectUrl: "/portfolio",
      clientName: "Scissors Properties",
      displayOrder: 10,
      isFeatured: false,
    },
    {
      title: "Sri Gnana Sai Baba Mandir",
      slug: "sri-gnana-sai-baba-mandir",
      summary: "Expanded web reach, local SEO profiles, and community engagement portal.",
      categoryId: catMap["digital-marketing-seo"],
      imageUrl: "/img/portfolio/sai-baba-mandir.webp",
      projectUrl: "https://srignanasaibabamandir.com/",
      clientName: "Sri Gnana Sai Baba Mandir",
      displayOrder: 11,
      isFeatured: false,
    },
    {
      title: "Blessence Brand & Marketing",
      slug: "blessence-brand-marketing",
      summary: "Social media marketing, targeted organic growth, and product launch funnel.",
      categoryId: catMap["digital-marketing-seo"],
      imageUrl: "/img/portfolio/blessence.webp",
      projectUrl: "/portfolio",
      clientName: "Blessence",
      displayOrder: 12,
      isFeatured: false,
    },
  ];

  for (const p of projectsSeed) {
    await prisma.portfolioProject.upsert({
      where: { slug: p.slug },
      update: {},
      create: p,
    });
  }

  // 5. Clients (from LogoMarquee.tsx)
  const clientsSeed = [
    { name: "Sai Baba Mandir", logoUrl: "/img/vendor/sai.webp" },
    { name: "Dhara Foundations", logoUrl: "/img/vendor/dhara.webp" },
    { name: "Divine", logoUrl: "/img/vendor/divine.webp" },
    { name: "Mithra", logoUrl: "/img/vendor/mithra.webp" },
    { name: "M Cars", logoUrl: "/img/vendor/mcars.webp" },
    { name: "Scissors Properties", logoUrl: "/img/vendor/sissers.webp" },
    { name: "Blessence", logoUrl: "/img/vendor/blessence.webp" },
    { name: "Miniso", logoUrl: "/img/vendor/miniso poster logo.webp" },
    { name: "PRS Dental Care", logoUrl: "/img/vendor/PRS LOGO.webp" },
    { name: "Sivaji Sons", logoUrl: "/img/vendor/sivajisons.webp" },
    { name: "Joyson Trust", logoUrl: "/img/vendor/joysontrust.webp" },
    { name: "Space Media", logoUrl: "/img/vendor/spacemedia.webp" },
    { name: "Meera Filings", logoUrl: "/img/vendor/meera filngs.webp" },
    { name: "Studio J", logoUrl: "/img/vendor/studioj.webp" },
    { name: "Universal Engineering", logoUrl: "/img/vendor/uelogo.webp" },
    { name: "Vasanth", logoUrl: "/img/vendor/vasanth.webp" },
    { name: "VR Tech", logoUrl: "/img/vendor/vrtech.webp" },
    { name: "Newsghuru", logoUrl: "/img/vendor/newsghru.webp" },
    { name: "Digital Ghuru", logoUrl: "/img/vendor/digitalghru.webp" },
  ];

  const existingClientsCount = await prisma.client.count();
  if (existingClientsCount === 0) {
    await prisma.client.createMany({
      data: clientsSeed.map((c, idx) => ({
        name: c.name,
        logoUrl: c.logoUrl,
        displayOrder: idx + 1,
        isPublished: true,
      })),
    });
  }

  // 6. Blog Categories & Posts
  const blogCategories = [
    { name: "Web Development", slug: "web-development", description: "Engineering, Next.js, accessibility, and web architecture." },
    { name: "Digital Marketing", slug: "digital-marketing", description: "SEO, GA4 analytics, paid ads, and growth strategies." },
    { name: "Design & Branding", slug: "design-branding", description: "UI/UX design, brand identity, and visual systems." },
    { name: "Content & Media", slug: "content-media", description: "SEO copywriting, video ads, and content strategy." },
  ];

  const blogCatMap: Record<string, string> = {};
  for (const bc of blogCategories) {
    const created = await prisma.blogCategory.upsert({
      where: { slug: bc.slug },
      update: {},
      create: bc,
    });
    blogCatMap[bc.slug] = created.id;
  }

  const blogsPath = path.join(__dirname, "seed-data", "blogs.json");
  if (fs.existsSync(blogsPath)) {
    const rawBlogs = JSON.parse(
      fs.readFileSync(blogsPath, "utf8").replace(/^\uFEFF/, "")
    ) as Array<{
      slug: string;
      title: string;
      excerpt: string;
      coverImage: string;
      content: string;
    }>;

    for (let i = 0; i < rawBlogs.length; i++) {
      const b = rawBlogs[i];
      const slugLower = b.slug.toLowerCase();
      let categoryId = blogCatMap["digital-marketing"];
      if (
        slugLower.includes("web") ||
        slugLower.includes("coding") ||
        slugLower.includes("accessibility")
      ) {
        categoryId = blogCatMap["web-development"];
      } else if (slugLower.includes("design") || slugLower.includes("brand")) {
        categoryId = blogCatMap["design-branding"];
      } else if (slugLower.includes("content") || slugLower.includes("video")) {
        categoryId = blogCatMap["content-media"];
      }

      const publishedDate = new Date(Date.now() - i * 1000 * 60 * 60 * 24 * 4);
      await prisma.blogPost.upsert({
        where: { slug: b.slug },
        update: {},
        create: {
          title: b.title,
          slug: b.slug,
          excerpt: b.excerpt || b.title,
          content: b.content || b.excerpt || b.title,
          coverImage: b.coverImage,
          authorName: "Atriowings Editorial Team",
          categoryId,
          status: PublishStatus.PUBLISHED,
          isFeatured: i < 2,
          publishedAt: publishedDate,
          seoTitle: b.title,
          seoDescription: b.excerpt,
          ogImage: b.coverImage,
        },
      });
    }
  }

  // 7. Job Openings (from Atriowings_ref/lib/jobs.js)
  const jobsSeed = [
    {
      title: "Frontend Developer",
      slug: "frontend-developer",
      department: "Web Development",
      location: "Chennai, India",
      employmentType: "Full Time",
      experience: "1-3 Years",
      summary:
        "Build fast, responsive and scalable web applications for Atriowings clients using React.js, Next.js and modern JavaScript technologies.",
      description:
        "As a Frontend Developer at Atriowings, you will be responsible for creating modern, high-performance web applications. You will collaborate with designers and backend developers to translate Figma mockups into clean, interactive, and responsive React/Next.js pages.",
      responsibilities: [
        "Develop responsive and interactive web applications using React.js and Next.js.",
        "Integrate RESTful APIs and ensure seamless front-to-back connectivity.",
        "Optimize application performance, loading speeds, and visual aesthetics.",
        "Collaborate with the UI/UX team to implement pixel-perfect user interfaces.",
        "Ensure web accessibility standards and cross-browser compatibility.",
      ],
      requirements: [
        "Strong proficiency in JavaScript, TypeScript, HTML5, and CSS3.",
        "Hands-on experience with React.js, Next.js, and state management.",
        "Familiarity with Tailwind CSS or modern CSS architecture.",
        "Good understanding of Git and modern frontend tooling.",
      ],
      benefits: [
        "Competitive salary & performance bonuses.",
        "Creative and flexible workspace.",
        "Opportunity to work on diverse global projects.",
        "Continuous learning and professional growth support.",
      ],
      skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "REST APIs", "Git"],
      displayOrder: 1,
    },
    {
      title: "Backend Developer",
      slug: "backend-developer",
      department: "Web Development",
      location: "Chennai, India",
      employmentType: "Full Time",
      experience: "2-4 Years",
      summary:
        "Design and build robust REST APIs, server-side logic and database integrations using Node.js, Express and PostgreSQL for client projects.",
      description:
        "We are looking for a backend developer who loves building scalable architectures, database systems, and robust APIs. You will own the core business logic of client products and ensure fast data access and secure authorization systems.",
      responsibilities: [
        "Design, build, and maintain efficient, reusable, and reliable Node.js server applications.",
        "Design database schemas, write optimized SQL queries, and implement migrations (Prisma, PostgreSQL).",
        "Implement secure authentication and authorization protocols.",
        "Monitor server health, logs, and optimize database read/write speeds.",
      ],
      requirements: [
        "Strong programming experience in Node.js and TypeScript/JavaScript.",
        "Solid knowledge of PostgreSQL and Prisma ORM.",
        "Experience building and documenting RESTful APIs.",
      ],
      benefits: [
        "Attractive salary package.",
        "Mentorship from experienced senior developers.",
        "Flexible working hours.",
      ],
      skills: ["Node.js", "PostgreSQL", "Prisma ORM", "REST APIs", "TypeScript", "Git"],
      displayOrder: 2,
    },
    {
      title: "Video Editor & Motion Designer",
      slug: "video-editor-motion-designer",
      department: "Video Ads & Editing",
      location: "Chennai, India",
      employmentType: "Full Time",
      experience: "1-3 Years",
      summary:
        "Create eye-catching video ads, reels and promotional content for clients using Premiere Pro, After Effects and DaVinci Resolve.",
      description:
        "We are seeking a talented Video Editor & Motion Designer who can tell compelling visual stories. You will assemble raw footage, apply seamless sound design, design sleek motion graphics, and deliver high-impact ad campaigns.",
      responsibilities: [
        "Edit raw footage into engaging short-form (reels, shorts) and long-form video assets.",
        "Design and animate custom intros, title cards, overlays, and transitional motion graphics.",
        "Mix audio tracks, apply sound effects, and perform color grading in DaVinci Resolve.",
      ],
      requirements: [
        "Strong portfolio/showreel demonstrating video editing and motion graphics capability.",
        "Proficient in Adobe Premiere Pro, After Effects, and Photoshop.",
        "Creative eye for pacing, visual composition, and audio syncing.",
      ],
      benefits: [
        "Competitive compensation matching market standard.",
        "High-end editing workstations provided.",
        "Creative freedom in a collaborative team environment.",
      ],
      skills: ["Premiere Pro", "After Effects", "Motion Graphics", "Color Grading", "Sound Design"],
      displayOrder: 3,
    },
    {
      title: "Digital Marketing Executive",
      slug: "digital-marketing-executive",
      department: "Digital Marketing",
      location: "Chennai, India",
      employmentType: "Full Time",
      experience: "1-2 Years",
      summary:
        "Plan and execute result-driven digital marketing campaigns including SEO, SEM, social media and paid ads to grow client brand presence.",
      description:
        "We are seeking a results-oriented Digital Marketing Executive. You will run multi-channel campaigns, write compelling ad copy, manage social media profiles, and track analytics metrics to scale Atriowings client reach.",
      responsibilities: [
        "Plan, create, and schedule daily organic social media campaigns across platforms.",
        "Monitor, manage, and optimize paid Google Search, Display, and Meta Ad campaigns.",
        "Analyze weekly traffic, conversion metrics, and ROI using GA4 and Search Console.",
      ],
      requirements: [
        "Experience running organic social media and paid advertisement campaigns.",
        "Good understanding of SEM and digital funnel stages.",
        "Familiarity with Google Analytics 4 and Meta Business Manager.",
      ],
      benefits: [
        "Competitive package & campaign bonuses.",
        "Marketing tool subscriptions provided.",
        "Direct client interaction opportunities.",
      ],
      skills: ["Meta Ads", "Google Ads", "SEO", "GA4", "Copywriting"],
      displayOrder: 4,
    },
    {
      title: "Content Writer",
      slug: "content-writer",
      department: "Content Writing",
      location: "Chennai, India",
      employmentType: "Full Time",
      experience: "1-2 Years",
      summary:
        "Craft compelling blog posts, website copy, social media content and marketing materials for diverse Atriowings client industries.",
      description:
        "As a Content Writer at Atriowings, you will craft high-quality copy that educates, inspires, and converts. You will write blogs, website landing pages, email newsletters, and social media copy across diverse client verticals.",
      responsibilities: [
        "Research, draft, and publish high-quality SEO-optimized articles, blogs, and copy.",
        "Collaborate with the SEO team to target specific search intent and keywords.",
        "Proofread, edit, and ensure grammatical perfection across all copy deliverables.",
      ],
      requirements: [
        "Portfolio of published articles or copywriting work.",
        "Flawless grammar and command of tone variations.",
        "Familiarity with SEO concepts and search intent.",
      ],
      benefits: [
        "Competitive monthly pay.",
        "Writing assistant subscriptions provided.",
        "Friendly, growth-oriented work culture.",
      ],
      skills: ["Content Writing", "SEO Copywriting", "Proofreading", "Research"],
      displayOrder: 5,
    },
    {
      title: "Business Development Executive",
      slug: "business-development-executive",
      department: "Consultation",
      location: "Chennai, India",
      employmentType: "Full Time",
      experience: "1-3 Years",
      summary:
        "Identify and onboard new clients, manage consultations and build long-term relationships to grow Atriowings' portfolio across service areas.",
      description:
        "We are seeking a driven Business Development Executive. You will consult with inbound leads, qualify prospects, construct service proposals, present sales pitches, and close contracts for Web Development, Design, and Marketing services.",
      responsibilities: [
        "Identify potential clients, qualify inbound enquiries, and build a robust pipeline.",
        "Conduct consultation calls to map client goals to Atriowings solutions.",
        "Develop customized proposals, scope documents, and estimates.",
      ],
      requirements: [
        "Experience in B2B service sales, software solutions, or digital agency sales.",
        "Excellent verbal and written communication skills.",
        "Strong follow-up discipline and goal-oriented mindset.",
      ],
      benefits: [
        "Competitive base salary + attractive commission payouts.",
        "Direct exposure working with founders and directors.",
        "Annual performance bonuses.",
      ],
      skills: ["B2B Sales", "Client Consulting", "Proposal Drafting", "CRM Management"],
      displayOrder: 6,
    },
  ];

  for (const job of jobsSeed) {
    await prisma.jobOpening.upsert({
      where: { slug: job.slug },
      update: {},
      create: job,
    });
  }

  console.log("Database seed completed successfully.");
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
