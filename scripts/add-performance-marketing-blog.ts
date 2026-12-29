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

  const title = "Performance Marketing Services in Chennai";
  const slug = "performance-marketing-services-in-chennai";
  const excerpt =
    "Performance marketing links every rupee to a measurable action — a call, WhatsApp message, form enquiry, website order or store visit. Learn how performance marketing services in Chennai help your business grow.";
  const coverImage = "/img/blog/performance-marketing-chennai.jpg";

  const content = `<p>Many Chennai businesses spend money on ads every month but still cannot say clearly what they got back. Posts are boosted, budgets are spent, yet enquiries stay uncertain. Performance marketing changes this by linking every rupee to a measurable action — a call, a WhatsApp message, a form enquiry, a website order or a store visit. Professional performance marketing services in Chennai help your business plan campaigns around these actions, track them properly, and keep improving what works instead of repeating what does not.</p>

<h2>What Are Performance Marketing Services?</h2>
<p>Performance marketing services cover paid campaigns on platforms like Google Ads, Meta Ads and YouTube, planned around a clear business goal. The work includes understanding your product or service, selecting the right audience, writing ad copy, designing creatives, setting budgets, and connecting tracking tools so enquiries and sales can be counted. Campaigns are then tested in small steps: different audiences, messages and offers are compared, weak ads are stopped, and stronger ones receive more budget. Regular reporting shows what was spent and what actions came from that spend.</p>

<h2>Why Does Your Chennai Business Need Performance Marketing?</h2>
<p>Chennai customers search, scroll and compare options on their phones before they call or visit. A clinic in Anna Nagar, an institute in Tambaram or a shop in Velachery is competing with many similar businesses showing ads to the same people. Performance marketing helps you reach those customers at the right moment and measure whether they actually enquired. Because budgets can start small and grow only when results are visible, it suits both new businesses testing demand and established brands that want steady, trackable growth.</p>

<h2>How Does Performance Marketing Work?</h2>
<p>First, one main goal is fixed, such as calls, leads, bookings or online sales. Next, the best platforms and audiences are chosen based on where your customers spend time and what they search for. Landing pages, lead forms or WhatsApp buttons are prepared so interested people can respond in one tap. Campaigns are launched with controlled budgets and tracked daily. Ads bringing genuine enquiries at a reasonable cost are improved and scaled carefully, while poor performers are changed or paused. This testing cycle continues every month, so performance keeps getting sharper over time.</p>

<h2>What Should You Check Before Starting Performance Marketing?</h2>
<p>Check that your website or landing page loads fast, explains your offer clearly and makes calling or enquiring easy. Make sure someone in your team responds to leads quickly, because even good campaigns fail when follow-up is slow. Keep your offer honest and your pricing information clear where possible. The cost of performance marketing depends on factors like your industry, competition in your area, campaign goals, creative production, number of platforms and monthly ad budget, which is separate from service charges.</p>

<h2>How Atriowings Runs Your Performance Marketing</h2>
<p>Atriowings provides performance marketing services in chennai for clinics, institutes, shops and growing businesses. The team sets clear goals, builds tracked campaigns, tests audiences and creatives, and shares simple reports showing spend and enquiries. If you want your ad budget to work with clear measurement, Atriowings can plan your campaigns step by step. Contact the team to discuss performance marketing for your Chennai business. With the right goal, honest offers and quick follow-up, every campaign can teach you what brings real customers.</p>`;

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

