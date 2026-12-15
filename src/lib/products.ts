// Ella product details inga dhaan irukku. Content maathanum-na ingaye maathunga,
// pages ellam automatic-a update aagum.
// Screenshots: public/products/<slug>.webp

import type { IconName } from "@/components/ProductIcon";

export type CategoryId = "billing" | "healthcare" | "education" | "community" | "business";

export const categories: { id: CategoryId; label: string }[] = [
  { id: "billing", label: "Billing & POS" },
  { id: "healthcare", label: "Healthcare" },
  { id: "education", label: "Education" },
  { id: "community", label: "Temple & Community" },
  { id: "business", label: "Business Operations" },
];

export type Product = {
  slug: string;
  name: string;
  short: string; // card description
  category: CategoryId;
  icon: IconName;
  accent: string;
  headline: [string, string]; // [dark part, blue part]
  tagline: string;
  description: string;
  highlights: string[]; // 3 chips under hero
  image: string; // dashboard screenshot
  seen: { title: string; text: string }[]; // "See it in action" callouts (screenshot-la theriyaradhu)
  modules: string[]; // sidebar modules
  features: { title: string; text: string; icon: IconName }[];
  audience: string[];
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  unique?: { title: string; text: string; icon: IconName }[]; // product-specific highlights
  externalUrl?: string;
};

export const products: Product[] = [
  {
    slug: "grocery-billing",
    name: "Grocery Billing Software",
    externalUrl: "https://abs.atriowings.in/solutions/supermarket",
    short: "Fast POS billing, GST filing, stock and supplier management for supermarkets and grocery stores.",
    category: "billing",
    icon: "ShoppingCart",
    accent: "#4a2a4f",
    headline: ["Smart", "Grocery Billing Software"],
    tagline: "Fast Billing. Full Control.",
    description:
      "A complete billing and POS system for supermarkets and grocery stores. Bill in seconds, track stock, manage suppliers and file GST from one dashboard.",
    highlights: ["GST Ready", "Retail + Wholesale", "Multi-Branch"],
    image: "/products/grocery-billing.webp",
    unique: [
      { title: "F1 Quick POS Counter", text: "Open the counter with one key and bill at supermarket speed.", icon: "Zap" },
      { title: "Hourly Rush Curve", text: "See today against yesterday hour by hour and plan your staff.", icon: "BarChart3" },
      { title: "Branch Switcher", text: "Jump between branches from the top bar with branch-wise reports.", icon: "Building2" },
      { title: "Retail Returns & Credit Notes", text: "Handle returns cleanly and see them in the day's numbers.", icon: "RefreshCw" },
    ],
    seen: [
      { title: "Today's retail sales", text: "Bills, average bill, gross profit, items sold and returns with comparison to yesterday." },
      { title: "Hourly sales curve", text: "See today against yesterday hour by hour and spot your rush times." },
      { title: "Payment modes", text: "Collections split by cash, UPI and card, with GST collected (CGST and SGST)." },
      { title: "Branch switcher", text: "Move between branches and open the POS counter with one click (F1)." },
    ],
    modules: ["POS Counter", "Wholesale", "Products", "Categories", "Inventory Hub", "Sales Analysis", "Discounts & Offers", "Customers", "Suppliers", "Accounts & Finance", "GST Filing", "User Management"],
    features: [
      { title: "Fast POS Counter", text: "Scan, bill and print in seconds with keyboard shortcuts for busy counters.", icon: "Zap" },
      { title: "GST Billing & Filing", text: "GST-compliant invoices and ready reports for filing.", icon: "Receipt" },
      { title: "Inventory Hub", text: "Live stock, low-stock alerts and purchase tracking.", icon: "Package" },
      { title: "Discounts & Offers", text: "Run item-wise, bill-wise and festival offers from one place.", icon: "Percent" },
      { title: "Customers & Suppliers", text: "Customer history, credit and supplier purchase records.", icon: "Users" },
      { title: "Sales Analysis", text: "Hourly, daily and product-wise reports with profit margin.", icon: "BarChart3" },
    ],
    audience: ["Supermarkets", "Grocery Stores", "Kirana Shops", "Wholesale Traders", "Provision Stores", "Convenience Stores"],
    steps: [
      { title: "Add products & categories", text: "Import from Excel or add items with price, GST and stock." },
      { title: "Start billing", text: "Bill at the POS counter, retail or wholesale." },
      { title: "Track and file", text: "Watch sales live and keep GST filing ready." },
    ],
    faqs: [
      { q: "Can I do retail and wholesale billing?", a: "Yes. Both are available in the same system with separate billing screens." },
      { q: "Does it support multiple branches?", a: "Yes. Switch between branches from the top bar and see branch-wise reports." },
      { q: "Is GST filing supported?", a: "Yes. GST details are captured on every bill and a GST Filing module is included." },
    ],
  },
  {
    slug: "textile-billing",
    name: "Textile Billing Software",
    externalUrl: "https://abs.atriowings.in/solutions/clothing",
    short: "Billing and stock for textile showrooms and wholesale cloth shops, with retail and wholesale counters.",
    category: "billing",
    icon: "Shirt",
    accent: "#b4233c",
    headline: ["Powerful", "Textile Billing Software"],
    tagline: "Built for Showrooms and Wholesalers.",
    description:
      "Billing software made for textile and garment businesses. Handle retail counters and wholesale invoices, manage stock by category and keep customers and suppliers organised.",
    highlights: ["Retail + Wholesale", "GST Ready", "Stock by Category"],
    image: "/products/textile-billing.webp",
    unique: [
      { title: "Barcode Labels", text: "Print labels for sarees, shirts and fabrics for fast billing.", icon: "QrCode" },
      { title: "Wholesale Invoices", text: "A separate wholesale billing and invoice section for bulk buyers.", icon: "Receipt" },
      { title: "Category-wise Stock", text: "Keep every type of cloth and garment in its own clean category.", icon: "Boxes" },
    ],
    seen: [
      { title: "Retail sales overview", text: "Bills, average bill, gross profit, items sold and returns for the day." },
      { title: "Wholesale menu", text: "Wholesale Billing, Wholesale Invoices and Sales Analysis under one section." },
      { title: "Hourly sales", text: "Compare today's sales with yesterday by hour to plan staff and stock." },
      { title: "Counts at a glance", text: "Products, categories, customers and suppliers shown right in the menu." },
    ],
    modules: ["POS Counter", "Wholesale Billing", "Wholesale Invoices", "Products", "Categories", "Inventory Hub", "Sales Analysis", "Customers", "Suppliers", "Accounts", "User Management", "Settings"],
    features: [
      { title: "Retail & Wholesale Billing", text: "Separate counters for walk-in customers and wholesale invoices.", icon: "Receipt" },
      { title: "Category-wise Stock", text: "Organise sarees, shirts, fabrics and more with clean categories.", icon: "Boxes" },
      { title: "Barcode Labels", text: "Generate and print barcode labels for fast billing.", icon: "QrCode" },
      { title: "Customer Records", text: "Keep customer purchase history and outstanding in one place.", icon: "Users" },
      { title: "Supplier Purchases", text: "Record purchases and track what you owe suppliers.", icon: "Truck" },
      { title: "Sales Analysis", text: "See what sells, when it sells and what earns the best margin.", icon: "BarChart3" },
    ],
    audience: ["Textile Showrooms", "Garment Shops", "Saree Stores", "Wholesale Cloth Merchants", "Boutiques", "Uniform Suppliers"],
    steps: [
      { title: "Set up categories & items", text: "Add your catalogue and opening stock." },
      { title: "Bill retail and wholesale", text: "Use the right counter for each customer." },
      { title: "Review sales", text: "Check best sellers, margins and customer dues." },
    ],
    faqs: [
      { q: "Can I bill wholesale customers separately?", a: "Yes. Wholesale Billing and Wholesale Invoices have their own section." },
      { q: "Can I print barcode labels?", a: "Yes. Labels can be generated for faster billing and stock checking." },
      { q: "Does it handle GST?", a: "Yes. Invoices carry GST details and reports are ready for your accountant." },
    ],
  },
  {
    slug: "hotel-billing",
    name: "Hotel Billing Software",
    short: "Table management, QR ordering, kitchen flow and billing for restaurants, hotels and cafes.",
    category: "billing",
    icon: "UtensilsCrossed",
    accent: "#c8202f",
    headline: ["Smooth", "Hotel Billing Software"],
    tagline: "From Table to Bill, Without the Chaos.",
    description:
      "Run your restaurant floor from one screen. See every table, take orders, send them to the kitchen and settle bills fast, whether the customer dines in or takes away.",
    highlights: ["Live Table Floor", "QR Ordering", "Kitchen Flow"],
    image: "/products/hotel-billing.webp",
    unique: [
      { title: "Kitchen Dashboard", text: "A live kitchen screen shows every order moving from ordered to cooking to ready.", icon: "UtensilsCrossed" },
      { title: "Waiter Alert", text: "Waiters get an alert the moment food is ready or a table needs them.", icon: "Bell" },
      { title: "Games While Waiting", text: "Guests play fun games on their phone while the food is being cooked.", icon: "Star" },
      { title: "Everything in One Login", text: "Counter, kitchen, QR menu and bills all run from one restaurant software.", icon: "Layers" },
      { title: "QR Menu for Every Table", text: "Guests scan, order, follow live status and pay by UPI from their own phone.", icon: "QrCode" },
      { title: "Bills Ready for Restaurants", text: "GST bills with your logo, FSSAI number, service charge and your own bill prefix.", icon: "Receipt" },
    ],
    seen: [
      { title: "Live floor view", text: "Every table with seats and status: free, seated, ordered, cooking, ready, eating, bill." },
      { title: "Today's numbers", text: "Sales today, orders today and tables busy shown at the top." },
      { title: "Needs you", text: "A counter that shows what is waiting for staff attention." },
      { title: "Settle a table", text: "Tap a table to see its order and settle the bill on the right panel." },
    ],
    modules: ["Dashboard", "Takeaway", "Tables & QR", "Menu", "Kitchen setup", "Reports", "Payments & Wi-Fi", "Shop settings"],
    features: [
      { title: "Table Management", text: "Edit your floor layout and see every table's status live.", icon: "Armchair" },
      { title: "QR Table Ordering", text: "Customers scan a QR at the table and order from the menu.", icon: "QrCode" },
      { title: "Kitchen Flow", text: "Orders move from cooking to ready so nothing gets missed.", icon: "UtensilsCrossed" },
      { title: "Takeaway Billing", text: "Quick counter billing for parcel and takeaway orders.", icon: "Receipt" },
      { title: "Menu Management", text: "Update items, prices and availability anytime.", icon: "ClipboardList" },
      { title: "Payments", text: "Accept cash, UPI and cards and settle bills in a tap.", icon: "CreditCard" },
    ],
    audience: ["Restaurants", "Hotels", "Cafes", "Tiffin Centres", "Bakeries", "Food Courts"],
    steps: [
      { title: "Draw your floor", text: "Add tables, seats and sections to match your place." },
      { title: "Take orders", text: "Waiters or guests order, the kitchen gets it instantly." },
      { title: "Settle and review", text: "Bill the table and check sales reports at day end." },
    ],
    faqs: [
      { q: "Can customers order from their phone?", a: "Yes. Tables can have QR codes that open your menu for ordering." },
      { q: "Does it handle takeaway orders?", a: "Yes. There is a separate Takeaway section for counter orders." },
      { q: "Can I change my table layout?", a: "Yes. Use Edit layout to arrange tables as they are in your place." },
    ],
  },
  {
    slug: "pharmacy-billing",
    name: "Pharmacy Billing Software",
    short: "Medicine billing, stock options, customers and suppliers for medical shops and pharmacies.",
    category: "billing",
    icon: "Pill",
    accent: "#4a2a4f",
    headline: ["Reliable", "Pharmacy Billing Software"],
    tagline: "Every Medicine. Every Bill. Under Control.",
    description:
      "Billing and stock software for medical shops. Bill medicines quickly, keep stock options organised, and manage customers, suppliers and accounts without paperwork.",
    highlights: ["GST Ready", "Stock Options", "Customer Records"],
    image: "/products/pharmacy-billing.webp",
    unique: [
      { title: "Stock Options", text: "A dedicated section to keep medicine stock organised beyond basic products.", icon: "Pill" },
      { title: "Wholesale to Clinics", text: "Sell to clinics and other shops at wholesale rates.", icon: "Receipt" },
      { title: "Customer Purchase History", text: "Repeat bills are quick when regular customers' history is on screen.", icon: "Users" },
    ],
    seen: [
      { title: "Retail sales overview", text: "Bills, average bill, gross profit and items sold for the day." },
      { title: "Stock Options menu", text: "A dedicated section to manage stock beyond basic products." },
      { title: "Hourly sales", text: "Today's sales against yesterday to see your busy hours." },
      { title: "Categories & customers", text: "Product, category, customer and supplier counts in the menu." },
    ],
    modules: ["POS Counter", "Wholesale", "Products", "Categories", "Inventory Hub", "Stock Options", "Sales Analysis", "Customers", "Suppliers", "Accounts", "Subscriptions & Plans", "Settings"],
    features: [
      { title: "Quick Medicine Billing", text: "Search a medicine, add quantity, print the bill.", icon: "Zap" },
      { title: "Stock Options", text: "Keep stock organised and know what to reorder.", icon: "Package" },
      { title: "Wholesale Billing", text: "Bill other shops and clinics at wholesale rates.", icon: "Receipt" },
      { title: "Customer Records", text: "Keep regular customers' purchase history for repeat bills.", icon: "Users" },
      { title: "Supplier Management", text: "Record purchases from distributors and track payments.", icon: "Truck" },
      { title: "Accounts & Reports", text: "Sales, profit and accounts reports in one place.", icon: "BarChart3" },
    ],
    audience: ["Medical Shops", "Pharmacies", "Clinic Pharmacies", "Hospital Pharmacies", "Wholesale Distributors"],
    steps: [
      { title: "Add medicines & stock", text: "Import your product list with prices and stock." },
      { title: "Bill at the counter", text: "Retail and wholesale billing from one system." },
      { title: "Reorder & report", text: "Know what is selling and what to buy next." },
    ],
    faqs: [
      { q: "Can I bill wholesale and retail?", a: "Yes. Both are available in the same software." },
      { q: "Can I manage multiple suppliers?", a: "Yes. The Suppliers section keeps purchase history for each one." },
      { q: "Is there a subscription plan?", a: "Plans are available. Contact us for the plan that suits your shop." },
    ],
  },
  {
    slug: "hrms",
    name: "HRMS Software",
    short: "Employees, attendance, leave, payroll and biometric devices in one HR system.",
    category: "business",
    icon: "Users",
    accent: "#5b3df5",
    headline: ["HRMS", "Software"],
    tagline: "Empower Your Workforce.",
    description:
      "A complete HR management system for employees, attendance, leave and payroll. See who is present, approve leave in one click and run payroll without spreadsheets.",
    highlights: ["Payroll", "Biometric Support", "Leave Approvals"],
    image: "/products/hrms.webp",
    unique: [
      { title: "GPS & Biometric Attendance", text: "Check-in with location or fingerprint, with late and half-day marking.", icon: "MapPin" },
      { title: "Payroll & Payslips", text: "Salary run with deductions and payslips sent to employees.", icon: "Wallet" },
      { title: "Leave & Shift Roster", text: "Leave requests, approvals and shift planning in one calendar.", icon: "CalendarCheck" },
      { title: "Employee Self-Service", text: "Staff see payslips, attendance and leave balance on their phone.", icon: "Smartphone" },
    ],
    seen: [
      { title: "Today's workforce", text: "Active employees, present, absent, on leave and missing check-outs." },
      { title: "Needs attention", text: "Pending leave requests, payroll periods and overdue invoices in one list." },
      { title: "Leave inbox", text: "Review a leave request and approve or reject it right there." },
      { title: "Payroll & quick actions", text: "Payroll status, outstanding invoices, add employee and import employees." },
    ],
    modules: ["Employees", "Attendance", "Leave", "Payroll", "Billing", "Reports", "Departments", "Holidays & Policies", "Leave Types", "Users & Permissions", "Biometric Devices", "Audit Log"],
    features: [
      { title: "Employee Management", text: "Employee profiles, departments and bulk import.", icon: "Users" },
      { title: "Attendance & Check-outs", text: "Track presence and catch missing check-outs.", icon: "Clock" },
      { title: "Leave Management", text: "Leave types, policies and one-click approvals.", icon: "CalendarCheck" },
      { title: "Payroll", text: "Payroll periods, review and finalise with totals.", icon: "Banknote" },
      { title: "Biometric Devices", text: "Connect biometric devices to capture attendance.", icon: "Fingerprint" },
      { title: "Permissions & Audit", text: "Role-based access and an audit log of changes.", icon: "ShieldCheck" },
    ],
    audience: ["Small Businesses", "Factories", "Retail Chains", "Schools & Colleges", "Hospitals", "IT & Service Companies"],
    steps: [
      { title: "Add employees", text: "Import your team and set departments and policies." },
      { title: "Capture attendance", text: "Use biometric devices or manual entry." },
      { title: "Run payroll", text: "Review the period and finalise payroll." },
    ],
    faqs: [
      { q: "Does it support biometric devices?", a: "Yes. A Biometric Devices section is included for attendance capture." },
      { q: "Can managers approve leave?", a: "Yes. Leave requests appear in an inbox for approval or rejection." },
      { q: "Can I install it on my phone?", a: "Yes. It can be installed as an app from the browser." },
    ],
  },
  {
    slug: "hms",
    name: "HMS Software",
    short: "Hospital management for patients, doctors, billing, pharmacy, lab and inpatient care.",
    category: "healthcare",
    icon: "Stethoscope",
    accent: "#0f9b8e",
    headline: ["Hospital", "Management System"],
    tagline: "Better Care. Smoother Operations.",
    description:
      "One connected system for registration, appointments, OPD queue, inpatient care, lab, pharmacy and billing. Staff see the next task instead of digging through menus.",
    highlights: ["OPD & IPD", "Pharmacy & Lab", "DPDP Privacy"],
    image: "/products/hms.webp",
    seen: [
      { title: "Task-first dashboard", text: "Register Patient, Book Appointment, OPD Queue, Consult, Collect Payment and more as big buttons." },
      { title: "Filters", text: "Switch between Today, All Branches and All Departments." },
      { title: "Quick search", text: "Search records and modules with Ctrl K." },
      { title: "Privacy & Approvals", text: "DPDP consents and data requests, plus discounts and refunds waiting for approval." },
    ],
    modules: ["Clinical Services", "Inpatient Care", "Diagnostics", "Pharmacy & Supplies", "Billing", "Hospital Operations", "Workforce & Administration", "Privacy & DPDP", "Approvals", "Emergency Board", "Lab Worklist", "Reports"],
    features: [
      { title: "Registration & Appointments", text: "Register patients and book visits or follow-ups quickly.", icon: "UserPlus" },
      { title: "OPD Queue & Consultation", text: "Waiting list with tokens and a one-click consult.", icon: "Stethoscope" },
      { title: "IPD & Bed Management", text: "Admit patients and manage inpatient care.", icon: "BedDouble" },
      { title: "Pharmacy & Lab", text: "Dispense medicines and manage the lab worklist.", icon: "FlaskConical" },
      { title: "Billing & Payments", text: "Collect cash, UPI or card and finalise bills.", icon: "CreditCard" },
      { title: "Emergency & Privacy", text: "Emergency board for triage and DPDP-ready consent handling.", icon: "Siren" },
    ],
    audience: ["Hospitals", "Clinics", "Nursing Homes", "Diagnostic Centres", "Multi-Branch Hospital Groups"],
    steps: [
      { title: "Set up your hospital", text: "Departments, doctors, staff and branches." },
      { title: "Run daily operations", text: "Registration to consultation to billing in one flow." },
      { title: "Monitor & approve", text: "Reports and approvals keep management in control." },
    ],
    faqs: [
      { q: "Does it support multiple branches?", a: "Yes. Filter by branch and department on the dashboard." },
      { q: "Is patient data protected?", a: "Role-based access, consent handling and DPDP tools are included." },
      { q: "Can small clinics use it?", a: "Yes. Teams can use only the modules they need." },
    ],
  },
  {
    slug: "academy-management",
    name: "Academy Management",
    short: "Admissions, batches, attendance, exams, fees and payroll for academies and institutes.",
    category: "education",
    icon: "GraduationCap",
    accent: "#2563eb",
    headline: ["Academy", "Management Software"],
    tagline: "Teach More. Manage Less.",
    description:
      "Manage admissions, faculty, batches, exams and fees from one workspace. GPS check-ins track staff attendance, and multi-branch institutes get a single hub.",
    highlights: ["Fees & Finances", "GPS Staff Attendance", "Multi-Branch Hub"],
    image: "/products/academy-management.webp",
    seen: [
      { title: "Institute overview", text: "Active students, total staff, academic batches and alumni at a glance." },
      { title: "Admissions", text: "Admit students, assign roll numbers and organise class batches." },
      { title: "Staff attendance", text: "Monitor GPS-geofenced check-ins and the daily staff register." },
      { title: "Batches & curriculum", text: "Manage subjects, faculty and student rosters for each batch." },
    ],
    modules: ["Staff Management", "Staff Attendance", "Attendance Report", "Student Admissions", "Batches & Subjects", "Exams & Grading", "Progress & Reviews", "Messages", "Fees & Finances", "Staff Payroll", "Multi-Branch Hub"],
    features: [
      { title: "Student Admissions", text: "Admit students and generate roll numbers.", icon: "UserPlus" },
      { title: "Batches & Subjects", text: "Create batches, assign subjects and faculty.", icon: "Layers" },
      { title: "Exams & Grading", text: "Conduct exams, enter marks and track progress.", icon: "BookOpen" },
      { title: "Fees & Finances", text: "Collect fees and keep the institute's finances organised.", icon: "Wallet" },
      { title: "GPS Staff Attendance", text: "Geofenced check-ins for faculty and staff.", icon: "MapPin" },
      { title: "Messages & Payroll", text: "Communicate with parents and run staff payroll.", icon: "MessageCircle" },
    ],
    audience: ["Coaching Centres", "Tuition Centres", "Training Institutes", "Skill Academies", "Small Schools"],
    steps: [
      { title: "Set up batches", text: "Add courses, subjects, faculty and fee plans." },
      { title: "Admit students", text: "Capture student details and assign batches." },
      { title: "Run day to day", text: "Attendance, exams and fees in one place." },
    ],
    faqs: [
      { q: "Can it handle several branches?", a: "Yes. The Multi-Branch Hub brings all branches together." },
      { q: "How is staff attendance captured?", a: "Through GPS-geofenced check-ins, with a daily register and reports." },
      { q: "Can I send messages to parents?", a: "Yes. A Messages module is included." },
    ],
  },
  {
    slug: "franchise-management",
    name: "Franchise Management",
    short: "Franchise partners, campuses, course catalogue, student fees and monthly settlements in one console.",
    category: "education",
    icon: "Store",
    accent: "#1d6fe8",
    headline: ["Franchise", "Management Software"],
    tagline: "Scale Every Branch with Control.",
    description:
      "A super-admin console for franchise networks. Manage partners and campuses, publish courses centrally, collect student fees and run monthly settlements and payroll.",
    highlights: ["Royalty & Settlements", "Central Courses", "Online + Offline Fees"],
    image: "/products/franchise-management.webp",
    seen: [
      { title: "Franchise governance", text: "Total centres, active status and campuses with a link to the franchise console." },
      { title: "Course studio", text: "Total catalogue, published live and drafts for franchise offerings." },
      { title: "Student fee collections", text: "Total collected, online (Razorpay) payments, offline receipts and outstanding fees." },
      { title: "All branches view", text: "Consolidated view across every assigned branch." },
    ],
    modules: ["Franchise Management", "Course Management", "Student Fee Collections", "Monthly Settlements", "Payroll Management", "Trainer Directory", "Student Directory"],
    features: [
      { title: "Franchise Governance", text: "Partners, agreements, royalty revenue sharing and campuses.", icon: "Building2" },
      { title: "Course Studio", text: "Design master courses and control franchise permissions.", icon: "BookOpen" },
      { title: "Fee Collections", text: "Online Razorpay payments and offline receipts together.", icon: "Banknote" },
      { title: "Monthly Settlements", text: "Calculate and settle with franchise partners each month.", icon: "RefreshCw" },
      { title: "Trainer Directory", text: "See trainers and their franchise affiliations.", icon: "UserCheck" },
      { title: "Payroll & Students", text: "Payroll management and a directory of enrolled students.", icon: "Users" },
    ],
    audience: ["Education Franchises", "Coaching Chains", "Skill Training Brands", "Multi-Centre Institutes", "Franchise Head Offices"],
    steps: [
      { title: "Onboard franchise partners", text: "Add centres and campuses with their own logins." },
      { title: "Publish courses centrally", text: "Share the master catalogue with every branch." },
      { title: "Collect and settle", text: "Track fees and run monthly settlements." },
    ],
    faqs: [
      { q: "Can head office see all branches?", a: "Yes. A consolidated view covers all assigned branches." },
      { q: "Are online payments supported?", a: "Yes. Razorpay online payments and offline receipts are tracked together." },
      { q: "How are franchise settlements handled?", a: "Through the Monthly Settlements module based on collections." },
    ],
  },
  {
    slug: "temple-management",
    name: "Temple Management",
    short: "A multi-temple platform for registrations, verification, subscriptions, revenue and support.",
    category: "community",
    icon: "Landmark",
    accent: "#c2410c",
    headline: ["Temple", "Management Platform"],
    tagline: "Seva, Simplified.",
    description:
      "A platform that lets temples register, get verified and subscribe, while the head office tracks registrations, revenue, renewals and support tickets across countries.",
    highlights: ["Multi-Temple Platform", "Subscriptions", "Revenue Reports"],
    image: "/products/temple-management.webp",
    unique: [
      { title: "Donation & Hundi Receipts", text: "Issue donation receipts and keep daily collection records.", icon: "Banknote" },
      { title: "Pooja & Archana Booking", text: "Devotees book pooja and archana slots, and the temple sees the schedule.", icon: "Calendar" },
      { title: "Festival & Event Calendar", text: "Plan festivals with dates, volunteers and expected crowd.", icon: "CalendarCheck" },
      { title: "Prasadam & Annadhanam Stock", text: "Track prasadam and kitchen stock so nothing runs short on festival days.", icon: "Package" },
    ],
    seen: [
      { title: "Platform overview", text: "Registered temples, active temples, pending verification and subscription revenue." },
      { title: "Registrations trend", text: "Daily or monthly temple onboarding as a chart." },
      { title: "Country-wise registrations", text: "See where your temples are across countries." },
      { title: "Renewals & support", text: "Upcoming renewals and a support ticket queue by status." },
    ],
    modules: ["Temple Registrations", "Verification", "Subscription Plans", "Subscriptions", "Revenue Reports", "Users", "Support Tickets", "Settings", "Audit Logs"],
    features: [
      { title: "Temple Registrations", text: "Temples sign up and are tracked from one list.", icon: "Landmark" },
      { title: "Verification Workflow", text: "Review and verify temples before they go live.", icon: "ShieldCheck" },
      { title: "Subscription Plans", text: "Create plans, track subscriptions and renewals.", icon: "Tag" },
      { title: "Revenue Reports", text: "Monthly subscription collections at a glance.", icon: "TrendingUp" },
      { title: "Support Tickets", text: "Handle open and in-progress tickets from temples.", icon: "Headphones" },
      { title: "Audit & Users", text: "User management and an audit log for accountability.", icon: "Lock" },
    ],
    audience: ["Temple Trusts", "Temple Networks", "Religious Organisations", "Multi-Country Trust Groups"],
    steps: [
      { title: "Temples register", text: "Each temple signs up with its details." },
      { title: "Verify & subscribe", text: "Head office verifies and activates a plan." },
      { title: "Track and support", text: "Monitor revenue, renewals and tickets." },
    ],
    faqs: [
      { q: "Can many temples use one platform?", a: "Yes. It is a multi-tenant platform for many temples." },
      { q: "Does it support different countries?", a: "Yes. Country-wise registrations and a language selector are included." },
      { q: "Can I see renewals?", a: "Yes. Upcoming renewals are listed with plan and due date." },
    ],
  },
  {
    slug: "business-growth-association",
    name: "Business Growth Association",
    short: "Associate management, enquiry approvals, quotations, work orders and commission payouts.",
    category: "community",
    icon: "Handshake",
    accent: "#1e3a8a",
    headline: ["Business Growth", "Association Portal"],
    tagline: "Bring Clients. Earn Commissions. Grow Together.",
    description:
      "A portal for business growth associates and the company behind them. Associates bring enquiries, admins approve and quote, projects get delivered and commissions are paid transparently.",
    highlights: ["10-Stage Workflow", "Commission Payouts", "Audit Logs"],
    image: "/products/business-growth-association.webp",
    seen: [
      { title: "Executive dashboard", text: "Total associates, enquiries, registered clients and verified revenue." },
      { title: "10-stage pipeline", text: "From pending approvals to quotations, advances and active projects." },
      { title: "Click to filter", text: "Click any stage card to see only the tasks in that stage." },
      { title: "Commissions", text: "Total commissions, commissions disbursed and technical delivery." },
    ],
    modules: ["BGA Management", "Enquiry Approvals", "Clients & Ownership", "Company Resources", "Quotation Monitoring", "Work Orders & Accounts", "Technical Projects", "Commissions & Payouts", "Workflow & Audit Logs"],
    features: [
      { title: "Associate Management", text: "Onboard and manage business growth associates.", icon: "Users" },
      { title: "Enquiry Approvals", text: "Review enquiries submitted by associates.", icon: "ClipboardList" },
      { title: "Quotations & Work Orders", text: "Monitor quotations and convert them into work orders.", icon: "FileText" },
      { title: "Client Ownership", text: "Associates keep ownership of the clients they bring.", icon: "Handshake" },
      { title: "Commissions & Payouts", text: "Calculate commissions and track disbursements.", icon: "Banknote" },
      { title: "Workflow & Audit Logs", text: "Every step is recorded for transparency.", icon: "Workflow" },
    ],
    audience: ["Software Companies", "Service Companies", "Channel Partner Networks", "Referral Associates", "Agencies"],
    steps: [
      { title: "Associates submit enquiries", text: "Each enquiry is tied to the associate." },
      { title: "Approve, quote, confirm", text: "Admin approves, accounts quote and the client accepts." },
      { title: "Deliver and pay", text: "Projects start after advance and commissions are paid." },
    ],
    faqs: [
      { q: "How many stages does the workflow have?", a: "Ten stages, from pending approvals to active technical projects." },
      { q: "Do associates keep their clients?", a: "Yes. The portal is built around associate ownership of clients." },
      { q: "Can I see who changed what?", a: "Yes. Workflow and Audit Logs track activity." },
    ],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

// ---------- shared content (overview + detail pages) ----------

export const commonFeatures: { title: string; icon: IconName }[] = [
  { title: "GST Ready", icon: "Receipt" },
  { title: "Multi-Branch", icon: "Building2" },
  { title: "Role-Based Access", icon: "Lock" },
  { title: "Reports & Analytics", icon: "BarChart3" },
  { title: "Cloud Access", icon: "Cloud" },
  { title: "Secure Data", icon: "ShieldCheck" },
];

export const industries: { title: string; icon: IconName; slugs: string[] }[] = [
  { title: "Retail & Wholesale", icon: "Store", slugs: ["grocery-billing", "textile-billing"] },
  { title: "Restaurants & Hotels", icon: "UtensilsCrossed", slugs: ["hotel-billing"] },
  { title: "Healthcare", icon: "HeartPulse", slugs: ["pharmacy-billing", "hms"] },
  { title: "Education & Training", icon: "GraduationCap", slugs: ["academy-management", "franchise-management"] },
  { title: "Temples & Trusts", icon: "Landmark", slugs: ["temple-management"] },
  { title: "Partners & Associates", icon: "Handshake", slugs: ["business-growth-association"] },
  { title: "Any Company with Staff", icon: "Briefcase", slugs: ["hrms"] },
];

export const whyAtriowings: { title: string; text: string; icon: IconName }[] = [
  { title: "Built for Indian businesses", text: "GST, rupee billing and the way Indian shops, institutes and hospitals actually work.", icon: "Receipt" },
  { title: "Configurable to your needs", text: "Turn on the modules you need and tailor workflows, fields and reports.", icon: "Settings" },
  { title: "Cloud and multi-branch ready", text: "Work from any device and see all your branches in one place.", icon: "Cloud" },
  { title: "Training and support", text: "Our team helps you set up, train your staff and stay supported after launch.", icon: "Headphones" },
];

export const getStarted: { title: string; text: string }[] = [
  { title: "Book a free demo", text: "Tell us about your business and see the product with your own use case." },
  { title: "Setup and data import", text: "We configure the software and import your products, customers or employees." },
  { title: "Go live with support", text: "Your team is trained and we stay available while you start using it." },
];

export const generalFaqs: { q: string; a: string }[] = [
  { q: "Can I try the software before buying?", a: "Yes. Book a free demo and we will walk you through the product." },
  { q: "Can the software be customised?", a: "Yes. Modules, workflows and reports can be adjusted to your business." },
  { q: "Do you provide training and support?", a: "Yes. We help with setup, staff training and support after launch." },
  { q: "Can I use more than one product?", a: "Yes. Many customers combine billing with HRMS or other modules." },
];

// Hero banner order: these four come first, the rest follow.
const HERO_FIRST = ["hms", "academy-management", "franchise-management", "business-growth-association"];
export const heroProducts: Product[] = [
  ...HERO_FIRST.map((slug) => products.find((p) => p.slug === slug)!).filter(Boolean),
  ...products.filter((p) => !HERO_FIRST.includes(p.slug)),
];

// In every billing software (grocery, textile, hotel, pharmacy).
export const billingCore: { title: string; text: string; icon: IconName }[] = [
  { title: "Bulk Excel Import", text: "Shop with 1000+ products? Upload one Excel sheet and the whole catalogue is ready.", icon: "FileText" },
  { title: "Non-Inventory Sale", text: "Bill services and open-price items that need no stock entry.", icon: "Tag" },
  { title: "Late Entry Data Store", text: "Busy hour? Save bills now and enter the details later without losing data.", icon: "Clock" },
  { title: "Mobile Scanner", text: "Use your phone camera as a barcode scanner. No scanner gun needed.", icon: "Smartphone" },
  { title: "Auto GST Calculation", text: "CGST, SGST and IGST worked out on every bill automatically.", icon: "Percent" },
  { title: "Day Closing", text: "Close the day with cash, UPI and card totals that tally.", icon: "CalendarCheck" },
  { title: "Stock Management", text: "Live stock goes down with every bill and up with every purchase.", icon: "Package" },
  { title: "Inventory Management", text: "Categories, suppliers, purchase entries and low-stock alerts in one hub.", icon: "Boxes" },
  { title: "AI Alerts & Suggestions", text: "Smart reorder tips and alerts when something needs your attention.", icon: "Bell" },
  { title: "Fast-Moving Alerts", text: "Get notified when a product starts selling faster than usual.", icon: "TrendingUp" },
  { title: "Multiple Branches", text: "Run many shops and see each branch's sales separately.", icon: "Building2" },
  { title: "Counters & Cashiers", text: "Many billing counters with a separate login for every cashier.", icon: "Users" },
  { title: "Wholesale Billing", text: "Retail and wholesale rates and invoices in the same software.", icon: "Receipt" },
];
