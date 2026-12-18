import { PrismaClient, PublishStatus } from "@prisma/client";

const prisma = new PrismaClient();

const posts = [
  {
    title: "Digital Marketing Agency in Chennai — How to Choose the Right One for Your Business",
    slug: "digital-marketing-agency-in-chennai",
    excerpt:
      "Every business in Chennai wants more customers from Google, Instagram and WhatsApp — this guide explains, in simple words, what a good digital marketing agency does and what to check before you sign.",
    coverImage: "/img/blog/pdf-blog-1.png",
    readTime: "4 min read",
    categoryName: "Digital Marketing",
    categorySlug: "digital-marketing",
    content: `<p>Every business in Chennai wants more customers from Google, Instagram and WhatsApp — but doing digital marketing well takes time, skill and consistency. That is why many businesses work with a digital marketing agency in Chennai. With so many agencies to choose from, how do you pick the right one? This guide explains, in simple words, what a good agency does and what to check before you sign.</p>

<h2>What Does a Digital Marketing Agency Actually Do?</h2>
<p>A digital marketing agency plans and runs your online marketing so you can focus on your business. This usually includes SEO to help your website appear on Google, Google Ads and Meta Ads to bring enquiries, social media marketing to build trust and reach, content writing for blogs and captions, and regular reports that show what is working. A good agency connects all of these into one plan instead of doing random posts and ads.</p>

<h2>Why Do Chennai Businesses Need an Agency?</h2>
<p>Customers in Chennai search on Google before they visit a shop, clinic or institute, and they check Instagram pages before they trust a brand. If your business is not visible there, your competitor gets the enquiry. An agency brings a full team — SEO, ads, content and design — which is difficult and costly to hire one by one. For small and growing businesses, this is often the fastest way to build a strong online presence.</p>

<h2>How Do I Choose the Right Digital Marketing Agency in Chennai?</h2>
<p>Check five things. First, services: does the agency cover SEO, ads, social media and content, or only one piece? Second, understanding: do they ask about your business, customers and goals before quoting a price? Third, transparency: will they share monthly reports in simple language? Fourth, local knowledge: do they understand Chennai customers and areas like Anna Nagar, Kolathur and Avadi? Fifth, honesty: be careful with any agency that guarantees first rank on Google or fixed sales — no one can honestly promise that.</p>

<h2>What Should Digital Marketing Cost?</h2>
<p>There is no single fixed price, because cost depends on your goals, the services you need, ad budget and how competitive your market is. A local shop that needs Google visibility and Instagram content needs a different plan from a company running ads across India. Ask the agency to explain clearly what is included in the monthly fee and what the ad spend will be, separately, before you start.</p>

<h2>Why Businesses Choose Atriowings</h2>
<p>Atriowings is a Chennai-based team offering digital marketing services in Chennai along with website development, so your website and marketing work together. The approach is simple: understand the business first, plan the right mix of SEO, ads and content, execute consistently, and report results clearly every month. You can learn more about the team at Atriowings.</p>

<h2>Conclusion</h2>
<p>Choosing a digital marketing agency in Chennai is not about the cheapest quote — it is about clear planning, honest reporting and consistent work. Compare services, ask questions, and choose the agency that understands your business and your customers.</p>`,
  },
  {
    title: "Website Development Company in Chennai — What to Check Before You Build Your Website",
    slug: "website-development-company-in-chennai",
    excerpt:
      "When a customer in Chennai searches for your service, your website is often the first impression they get. This guide explains what to check before choosing a website development company.",
    coverImage: "/img/blog/pdf-blog-2.png",
    readTime: "4 min read",
    categoryName: "Web Development",
    categorySlug: "web-development",
    content: `<p>Your website is your business's home on the internet. When a customer in Chennai searches for your service, your website is often the first impression they get — before they call, visit or buy. Choosing the right website development company in Chennai decides whether that first impression builds trust or sends the customer to a competitor. This guide explains what to check before you build.</p>

<h2>Why Does Your Business Need a Professional Website?</h2>
<p>A social media page is useful, but it is not fully yours — rules and reach keep changing. A website is your own space where customers can see your services, prices, location, reviews and contact details anytime. A professional website also helps you appear on Google search, run ads effectively, and look trustworthy when customers compare you with other businesses in Chennai.</p>

<h2>What Makes a Good Business Website?</h2>
<p>A good website is fast, easy to use on mobile, and clear about what you offer. Most customers will visit from their phones, so pages must load quickly and buttons like Call and WhatsApp must be easy to tap. Each service should have its own clear page, contact details should be easy to find, and the design should match your brand. Behind the scenes, basic SEO setup — page titles, headings and a sitemap — helps Google understand and show your pages.</p>

<h2>How Do I Choose a Website Development Company in Chennai?</h2>
<p>Check five things. First, past work: ask to see live websites they have built, and open them on your phone. Second, understanding: do they ask about your business and customers, or only about colours and pages? Third, content support: will they help with text and images, or leave everything to you? Fourth, SEO basics: is the website built search-friendly from day one? Fifth, support after launch: who updates the website when you need changes, and how quickly?</p>

<h2>How Much Does a Business Website Cost?</h2>
<p>Website cost depends on the number of pages, design complexity, features like online booking or payments, and content work. A simple business website with service pages costs less than an e-commerce store with hundreds of products. Ask for a clear written quote that separates design, development, domain, hosting and maintenance, so you know exactly what you are paying for.</p>

<h2>Why Businesses Build with Atriowings</h2>
<p>Atriowings offers website development in Chennai together with digital marketing, so your website is built ready for Google search, ads and enquiries from day one — not just to look good. The team plans the structure around your services and customers, builds a fast mobile-friendly website, and supports you after launch. See more at Atriowings.</p>

<h2>Conclusion</h2>
<p>A website is a long-term investment in your business. Choose a website development company in Chennai that understands your business, builds for mobile customers and Google, and supports you after launch — and your website will keep bringing enquiries for years.</p>`,
  },
  {
    title: "SEO Services in Chennai — How SEO Helps Your Business Get More Customers from Google",
    slug: "seo-services-in-chennai",
    excerpt:
      "When someone in Chennai needs a service, the first thing they do is search on Google. Learn how professional SEO services help your business get steady enquiries without paying for every click.",
    coverImage: "/img/blog/pdf-blog-3.png",
    readTime: "4 min read",
    categoryName: "SEO",
    categorySlug: "seo",
    content: `<p>When someone in Chennai needs a dentist, a course, a salon or a service, the first thing they do is search on Google. The businesses that appear first get the calls. SEO — Search Engine Optimisation — is the work of helping your website appear in those results. Professional SEO services in Chennai do this work systematically, so your business gets steady enquiries without paying for every click.</p>

<h2>What Is SEO and Why Does It Matter?</h2>
<p>SEO means improving your website so Google shows it higher when people search for your services. Higher visibility means more visitors, and more visitors mean more calls, WhatsApp messages and walk-ins. Unlike ads, which stop when the budget stops, good SEO keeps bringing visitors month after month. For local businesses, appearing in searches like "near me" or with your area name is often the biggest source of new customers.</p>

<h2>What Do SEO Services Include?</h2>
<p>Complete SEO services cover four areas. Keyword research finds the exact words your customers type into Google. On-page SEO improves your page titles, headings and content so Google understands each service page. Technical SEO fixes speed, mobile view and errors that stop pages from ranking. Local SEO helps you appear in Google Maps and local searches, and off-page SEO builds trust through quality links from other websites. Monthly reporting shows rankings, traffic and enquiries clearly.</p>

<h2>How Long Does SEO Take to Show Results?</h2>
<p>SEO is not instant, and any company promising first rank in a few days is not being honest. Most businesses start seeing improvement in visibility within a few months of consistent work, depending on competition and the website's current condition. The good news is that SEO results build up — pages that rank well keep bringing enquiries, so the return grows over time compared to ads alone.</p>

<h2>SEO or Google Ads — Which Should You Choose?</h2>
<p>Both have a place. Google Ads bring enquiries immediately while your SEO is building up. SEO reduces your dependence on ad spend over time. Many Chennai businesses run both together: ads for quick leads, SEO for long-term growth. A good agency will explain this honestly instead of selling only one service. You can see how these work together in our digital marketing services in Chennai.</p>

<h2>Why Businesses Choose Atriowings for SEO</h2>
<p>Atriowings is a Chennai-based team that combines SEO with website development and content, so technical fixes, new pages and blogs all move together. The focus is practical: rank for the searches your customers actually make, in the areas you actually serve, and report progress in simple language every month. Learn more at Atriowings.</p>

<h2>Conclusion</h2>
<p>If your customers search on Google — and in Chennai, they do — SEO services are how your business gets found before your competitors. Start with a clear audit, consistent monthly work and honest reporting, and let Google become a steady source of customers for your business.</p>`,
  },
];

async function main() {
  for (const post of posts) {
    const category = await prisma.blogCategory.upsert({
      where: { slug: post.categorySlug },
      update: {},
      create: {
        name: post.categoryName,
        slug: post.categorySlug,
      },
    });

    const saved = await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        coverImage: post.coverImage,
        readTime: post.readTime,
        categoryId: category.id,
        status: PublishStatus.PUBLISHED,
        seoTitle: post.title,
        seoDescription: post.excerpt,
        ogImage: post.coverImage,
      },
      create: {
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        coverImage: post.coverImage,
        authorName: "Atriowings Editorial Team",
        categoryId: category.id,
        status: PublishStatus.PUBLISHED,
        isFeatured: true,
        readTime: post.readTime,
        publishedAt: new Date(),
        seoTitle: post.title,
        seoDescription: post.excerpt,
        ogImage: post.coverImage,
      },
    });

    console.log("Upserted:", saved.slug, "-> cover:", saved.coverImage);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

