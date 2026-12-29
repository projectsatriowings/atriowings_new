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

  const title = "Facebook Ads Services in Chennai";
  const slug = "facebook-ads-services-in-chennai";
  const excerpt =
    "Facebook is still one of the best places to reach customers in Chennai. Learn how professional Facebook ads services help your business run targeted campaigns with the right audience, budget and follow-up.";
  const coverImage = "/img/blog/facebook-ads-chennai.jpg";

  const content = `<p>Facebook is still one of the best places to reach customers in Chennai, because people of every age group scroll through it daily for news, videos, offers and local updates. A well-planned Facebook ad can put your shop, clinic, institute or service in front of exactly the people most likely to enquire. Professional Facebook ads services in Chennai help your business run these campaigns with the right audience, budget and follow-up, instead of boosting posts randomly and hoping for results.</p>

<h2>What Are Facebook Ads Services?</h2>
<p>Facebook ads services cover everything needed to advertise on Facebook and Instagram through Meta Ads Manager. This includes understanding your business goal, selecting the right audience by location, age and interests, writing ad copy, designing creatives, setting up lead forms or WhatsApp buttons, fixing a daily budget, and tracking enquiries. It also includes testing different ads, stopping weak ones, and improving the campaigns that bring genuine enquiries.</p>

<h2>Why Does Your Chennai Business Need Facebook Ads?</h2>
<p>Organic posts reach only a small part of your followers, but ads can reach new customers in specific areas like Anna Nagar, Kolathur, Velachery or Tambaram. A dental clinic can promote checkups to nearby families, an institute can collect course enquiries from students, and a shop can announce offers to people within a few kilometres. Because you can start with a modest budget and see how many people clicked, messaged or submitted a form, Facebook ads make marketing measurable instead of guesswork.</p>

<h2>How Do Facebook Ads Work?</h2>
<p>First, the campaign goal is fixed — enquiries, calls, WhatsApp messages, website visits or sales. Next, the audience is defined by location, age group, interests and behaviour, so your ad reaches relevant people instead of everyone. Attractive images or short videos with clear offer text are prepared, and the campaign is launched with a controlled daily budget. Enquiries are collected through lead forms, calls or messages, and performance is checked regularly. Ads that bring quality enquiries are scaled carefully, while poor performers are changed or stopped.</p>

<h2>What Should You Check Before Running Facebook Ads?</h2>
<p>Check that your Facebook Page is complete with correct name, photo, address, phone number and timings, because customers check the Page before enquiring. Make sure someone in your team responds to leads and messages quickly, since delayed replies waste ad money. Keep your offer clear and honest, with no exaggerated claims. The cost of Facebook advertising depends on factors like your industry, target area, campaign goal, creative production and monthly ad budget, which is separate from service charges.</p>

<h2>How Atriowings Runs Your Facebook Ads</h2>
<p>Atriowings provides facebook ads services in Chennai for clinics, institutes, shops and growing businesses. The team plans your audience, designs your creatives, sets up lead collection, monitors performance and shares simple reports you can understand. If you want steady enquiries from Facebook and Instagram, Atriowings can plan your campaigns step by step. Contact the team to discuss Facebook ads for your Chennai business. With the right audience, honest offers and quick follow-up, your ads can turn daily scrolling into real customer conversations.</p>`;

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
