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

  const title = "Lead Generation Services in Chennai";
  const slug = "lead-generation-services-in-chennai";
  const excerpt =
    "For most Chennai businesses, growth depends on a steady flow of genuine enquiries. Learn how lead generation services in Chennai attract interested people and turn them into customers.";
  const coverImage = "/img/blog/lead-generation-chennai.jpg";

  const content = `<p>For most Chennai businesses, growth depends on one simple thing: a steady flow of genuine enquiries. A clinic needs appointment requests, an institute needs course enquiries, and a service company needs people asking for quotations. Lead generation is the process of attracting interested people and collecting their contact details so your team can follow up and convert them into customers. Professional lead generation services in Chennai build this process properly, so enquiries come regularly instead of only when someone happens to notice your business.</p>

<h2>What Are Lead Generation Services?</h2>
<p>Lead generation services combine advertising, landing pages and follow-up systems to bring enquiries for your business. Campaigns are run on platforms like Google Ads, Facebook and Instagram, targeting people in your service areas who are likely to need what you offer. Interested visitors fill a short form, tap a call button or send a WhatsApp message, and their details reach your team for follow-up. The service also includes checking lead quality, removing spam entries, and improving campaigns based on which enquiries actually turn into customers.</p>

<h2>Why Does Your Chennai Business Need Lead Generation?</h2>
<p>Word of mouth and walk-ins alone are rarely enough in a competitive city. Customers in areas like Kolathur, Porur, Adyar or Ambattur search online and contact the businesses they find first. Lead generation puts your business in front of those searching and scrolling customers, in the exact localities you serve. Because every enquiry is recorded with a name and phone number, you can measure how many leads came, how many were genuine, and how many became sales — marketing becomes a system, not a guess.</p>

<h2>How Does Lead Generation Work?</h2>
<p>First, your ideal customer is defined: location, age group, need and budget range. Next, an attractive and honest offer is prepared, such as a free consultation, a demo class or a quotation. Ads are created with clear text and visuals, and a simple landing page or lead form is set up so people can enquire in seconds. Campaigns are launched with a controlled budget and monitored daily. Lead quality is reviewed with your team, audiences and messages are refined, and budget is shifted towards the campaigns bringing genuine enquiries.</p>

<h2>What Should You Check Before Starting Lead Generation?</h2>
<p>Check that your phone number, WhatsApp and enquiry forms work properly, and that someone responds to new leads within minutes, not days. Keep your offer clear and honest, with no exaggerated promises, because trust decides whether an enquiry becomes a customer. Prepare a simple follow-up process, such as a call, a WhatsApp message and a reminder, so no lead is forgotten. The cost of lead generation depends on factors like your industry, target areas, offer type, creative production and monthly ad budget, which is separate from service charges.</p>

<h2>How Atriowings Generates Leads for Your Business</h2>
<p>Atriowings provides lead generation services in chennai for clinics, institutes, shops and service businesses. The team plans your audience, builds your campaigns and landing pages, tracks every enquiry and shares simple reports you can understand. If you want a steadier flow of genuine enquiries, Atriowings can set up your lead generation step by step. Contact the team to discuss lead generation for your Chennai business. With the right offer, quick follow-up and honest communication, enquiries can become your most reliable source of new customers.</p>`;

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

