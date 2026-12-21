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
    "Content Marketing Services in Chennai — How Useful Content Brings Customers";
  const slug = "content-marketing-services-in-chennai";
  const excerpt =
    "Customers in Chennai research before they buy. Learn how professional content marketing services answer their questions, build trust and turn readers into genuine enquiries.";
  const coverImage = "/img/blog/content-marketing-chennai.jpg";

  const content = `<p>Customers in Chennai research before they buy. They read blogs, watch videos, compare options and check reviews before calling any business. Content marketing answers their questions at every step, so your business becomes the helpful expert they trust. Professional content marketing services in Chennai plan and create this content systematically, turning readers and viewers into genuine enquiries over time.</p>

<h2>What Are Content Marketing Services?</h2>
<p>Content marketing means creating useful blogs, videos, social media posts, guides and emails that attract and educate your ideal customers instead of only advertising to them. A complete service includes audience research, keyword-based topic planning, blog writing, social media content, video ideas, a monthly content calendar and performance reporting. Every piece is written in simple language, targets real searches, and guides readers towards contacting your business.</p>

<h2>Why Does Your Chennai Business Need Content Marketing?</h2>
<p>Ads stop bringing visitors when the budget stops, but good content keeps working. A helpful blog can bring Google visitors for months, and a useful reel can be shared again and again. Content also builds trust: when a clinic explains treatments clearly, an institute guides students honestly, or a shop shares practical tips, customers feel confident choosing that business over competitors who only post offers.</p>

<h2>What Types of Content Work Best?</h2>
<p>The best content answers real customer questions. Blogs targeting searches like costs, comparisons and "how to choose" bring ready readers from Google. Short videos and reels explain one idea quickly and build familiarity on Instagram and YouTube. Customer stories, frequently asked questions and simple guides support every stage of decision-making. One strong idea can be reused as a blog, captions, a reel script and a WhatsApp broadcast.</p>

<h2>How Long Does Content Marketing Take to Show Results?</h2>
<p>Content marketing is a long-term growth method. In the first weeks, you see better engagement and returning visitors. Google traffic and enquiries usually grow steadily over a few months as more articles rank and your audience starts recognising your brand. Consistency matters more than volume: publishing useful content on a fixed schedule builds trust with both customers and search engines, while random posting rarely creates lasting results. Updating older blogs with fresh information, adding internal links between related articles and sharing each new post with existing customers also helps every piece reach more people, attract better enquiries and perform better month after month for your business.</p>

<h2>How Atriowings Creates Content That Brings Customers</h2>
<p>Atriowings provides digital marketing services in Chennai including complete content marketing for local businesses. The team researches what your customers search, plans monthly topics, writes keyword-rich blogs and captions, and reports traffic and enquiries in simple language. Whether you run a clinic, institute, shop or service business, Atriowings builds content that educates customers and brings them to you. Contact the team to discuss a content plan for your Chennai business.</p>`;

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

