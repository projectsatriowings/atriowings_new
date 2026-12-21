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

  const title =
    "Social Media Marketing Services in Chennai — How Social Media Brings Customers to Your Business";
  const slug = "social-media-marketing-services-in-chennai";
  const excerpt =
    "Your customers in Chennai spend hours every day on Instagram, Facebook and YouTube. Learn how professional social media marketing services turn daily attention into enquiries, store visits and sales.";
  const coverImage = "/img/blog/social-media-marketing-chennai.jpg";

  const content = `<p>Your customers in Chennai spend hours every day on Instagram, Facebook and YouTube. When they see your business regularly with useful, attractive content, they remember you when they need your service. Professional social media marketing services in Chennai turn this daily attention into enquiries, store visits and sales, with a clear plan instead of random posting.</p>

<h2>What Are Social Media Marketing Services?</h2>
<p>Social media marketing means planning, creating and publishing content on platforms like Instagram, Facebook, LinkedIn and YouTube to grow your brand and bring customers. A complete service includes content planning, poster and reel creation, caption writing with the right keywords, posting on schedule, replying to comments and messages, and monthly reporting. Paid social media ads can be added when you want faster reach to a targeted Chennai audience.</p>

<h2>Why Does Your Chennai Business Need Social Media?</h2>
<p>People check a business on Instagram before calling it. A clinic, salon, institute, restaurant or shop with active pages, recent posts and customer reviews looks trustworthy, while a silent page makes customers hesitate. Regular content also keeps your business in mind, so when a follower needs your service weeks later, your name comes first. For local businesses, mentioning your area naturally helps nearby customers find and choose you.</p>

<h2>What Content Works Best on Social Media?</h2>
<p>Useful content works better than only offers. Short reels that teach something simple, answer common customer questions, or show your work behind the scenes get watched and shared. Posters with clear offers, customer testimonials and festival greetings keep the page lively. A good mix is educational posts, trust-building posts and promotional posts, all in simple language your customers understand, with a clear next step like calling or sending a WhatsApp message.</p>

<h2>How Long Does Social Media Take to Show Results?</h2>
<p>Social media builds trust gradually. In the first weeks, you see better reach, profile visits and engagement. Enquiries usually grow as content becomes consistent and your audience starts recognising your brand. Paid ads can bring enquiries faster, while organic content builds long-term value. Checking which posts bring saves, shares and messages every month helps improve the plan steadily instead of guessing.</p>

<h2>How Atriowings Helps Your Business on Social Media</h2>
<p>Atriowings provides digital marketing services in Chennai including complete social media management for local businesses. The team plans monthly content, designs posters and reels, writes keyword-rich captions, posts consistently and reports results in simple language. Whether you run a clinic, institute, shop or service business, Atriowings builds a social media presence that customers trust and contact. Contact the team to discuss a social media plan for your Chennai business.</p>`;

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

