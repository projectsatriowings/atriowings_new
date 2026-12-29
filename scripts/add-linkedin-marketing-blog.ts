import { PrismaClient, PublishStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const category = await prisma.blogCategory.upsert({
    where: { slug: "digital-marketing" },
    update: {},
    create: {
      name: "Digital Marketing",
      slug: "digital-marketing",
    },
  });

  const title = "LinkedIn Marketing Services in Chennai";
  const slug = "linkedin-marketing-services-in-chennai";
  const excerpt =
    "LinkedIn is where Chennai's professionals, business owners and decision-makers spend their working time online. Learn how professional LinkedIn marketing services build credibility and generate quality B2B enquiries.";
  const coverImage = "/img/blog/linkedin-marketing-chennai.jpg";

  const content = `<p>LinkedIn is where Chennai's professionals, business owners and decision-makers spend their working time online. If your customers are companies, managers, doctors, trainers or other professionals, LinkedIn reaches them in a business mindset that other platforms cannot match. Professional LinkedIn marketing services in Chennai help your business build credibility, share expertise and generate quality B2B enquiries through consistent content and targeted campaigns.</p>

<h2>What Are LinkedIn Marketing Services?</h2>
<p>LinkedIn marketing services cover everything needed to build a strong business presence on the platform. This includes optimising your company page and key team profiles, planning content around your expertise, writing posts and articles, designing creatives, engaging with comments and industry conversations, and running LinkedIn ads targeted by job title, industry and company size. It also includes tracking profile views, post engagement and enquiries, so effort focuses on what brings real business conversations.</p>

<h2>Why Does Your Chennai Business Need LinkedIn Marketing?</h2>
<p>For B2B services, training institutes, clinics targeting corporate tie-ups, and agencies, trust matters more than offers. Regular posts sharing practical knowledge position your business as an expert, so when a decision-maker needs your service, your name comes to mind first. LinkedIn also helps in hiring, partnerships and speaking opportunities. Because targeting can be based on job roles and industries, even a small budget can reach exactly the professionals you want, instead of a general audience.</p>

<h2>How Does LinkedIn Marketing Work?</h2>
<p>First, your target audience is defined — the industries, job titles and locations that matter to your business. Your company page and leadership profiles are polished with clear headlines, services and contact details. A content plan is created with useful posts, case insights, team stories and industry updates, published consistently through the month. Engagement is monitored, comments are answered professionally, and interested connections are followed up politely. Where faster reach is needed, LinkedIn ads promote your best content or lead forms to a precise professional audience.</p>

<h2>What Should You Check Before Starting LinkedIn Marketing?</h2>
<p>Check that your company page is complete with logo, banner, description, website and location. Make sure leadership profiles look professional, since people check the person behind the business. Keep content genuinely useful and honest, without exaggerated claims or copied posts. The cost of LinkedIn marketing depends on factors like posting frequency, content and design support, profile management, and whether you run LinkedIn ads, which are usually priced higher than other platforms because of precise B2B targeting.</p>

<h2>How Atriowings Builds Your LinkedIn Presence</h2>
<p>Atriowings provides linkedin marketing services in Chennai for B2B companies, institutes, clinics and growing brands. The team optimises your page, plans and writes your content, manages engagement and shares simple performance reports. If you want decision-makers to notice and trust your business, Atriowings can build your LinkedIn presence step by step. Contact the team to discuss LinkedIn marketing for your Chennai business. With consistent, useful content, your business can turn professional connections into real enquiries and partnerships. Over time, this steady presence also strengthens your overall brand in Chennai's business community.</p>`;

  const saved = await prisma.blogPost.upsert({
    where: { slug },
    update: {
      title,
      excerpt,
      content,
      coverImage,
      readTime: "4 min read",
      categoryId: category.id,
      status: PublishStatus.PUBLISHED,
      seoTitle: title,
      seoDescription: excerpt,
      ogImage: coverImage,
    },
    create: {
      title,
      slug,
      excerpt,
      content,
      coverImage,
      authorName: "Atriowings Editorial Team",
      categoryId: category.id,
      status: PublishStatus.PUBLISHED,
      isFeatured: true,
      readTime: "4 min read",
      publishedAt: new Date(),
      seoTitle: title,
      seoDescription: excerpt,
      ogImage: coverImage,
    },
  });

  console.log("Upserted:", saved.slug, "-> cover:", saved.coverImage);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
