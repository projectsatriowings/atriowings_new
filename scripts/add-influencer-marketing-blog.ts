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

  const title = "Influencer Marketing Services in Chennai";
  const slug = "influencer-marketing-services-in-chennai";
  const excerpt =
    "People trust recommendations from creators they follow every day. Learn how influencer marketing services in Chennai help you find the right creators, plan honest content, and measure the response.";
  const coverImage = "/img/blog/influencer-marketing-chennai.jpg";

  const content = `<p>People trust recommendations from creators they follow every day. When a Chennai food blogger visits a restaurant or a lifestyle creator reviews a salon, their followers pay attention in a way advertisements often cannot match. Influencer marketing uses this trust to introduce your business to a ready audience. Professional influencer marketing services in Chennai help you find the right creators, plan honest content, and measure the response, instead of paying for random posts that bring no enquiries.</p>

<h2>What Are Influencer Marketing Services?</h2>
<p>Influencer marketing services cover everything needed to promote your business through social media creators. This includes identifying influencers whose followers match your customers, checking their engagement and content quality, negotiating deliverables, planning the content brief, and scheduling posts, reels or stories. It also includes tracking reach, saves, profile visits, messages and enquiries after the content goes live. Good influencer marketing focuses on relevance and trust, not just follower count, because a smaller local creator with loyal followers often brings better response than a big account with a distant audience.</p>

<h2>Why Does Your Chennai Business Need Influencer Marketing?</h2>
<p>Chennai customers discover new places and services through Instagram reels, YouTube videos and local creator pages every day. A cafe in Besant Nagar, a boutique in Anna Nagar or a clinic in Velachery can reach thousands of nearby people through one well-made reel. Influencer content also gives your business ready-made photos and videos that can be reused on your own pages and ads. When the creator genuinely fits your brand, the promotion feels like a recommendation, and that trust helps people enquire, visit or order.</p>

<h2>How Does Influencer Marketing Work?</h2>
<p>First, your goal is fixed: awareness, footfall, enquiries, orders or course admissions. Next, suitable creators are shortlisted by location, category, audience and engagement, and their previous brand work is reviewed. A clear brief is shared covering what to show, what to say, offers to mention and what to avoid, while leaving the creator free to speak in their natural style. Content is reviewed before posting, published at a good time, and supported with stories or pinned comments where needed. Results are then measured through reach, engagement, messages and enquiries, so the next collaboration is planned with real learning.</p>

<h2>What Should You Check Before Working With Influencers?</h2>
<p>Check whether the creator's followers are actually from Chennai and match your customer type, not just the total follower number. Look at comments and saves to judge real engagement, and make sure their content style suits your brand image. Agree deliverables, posting dates, content usage rights and payment terms clearly in writing before work begins. The cost of influencer marketing depends on factors like creator size, content format, number of posts, exclusivity, usage rights for ads and campaign duration, which vary from creator to creator.</p>

<h2>How Atriowings Runs Your Influencer Marketing</h2>
<p>Atriowings provides influencer marketing services in chennai for restaurants, clinics, institutes, shops and growing brands. The team shortlists suitable local creators, plans the content, coordinates posting and reports the response in simple terms. If you want trusted local voices to introduce your business, Atriowings can plan your influencer campaigns step by step. Contact the team to discuss influencer marketing for your Chennai business. With the right creators, honest content and clear tracking, influencer marketing can turn everyday scrolling into visits, enquiries and loyal customers.</p>`;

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

