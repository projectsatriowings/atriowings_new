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

  const title = "YouTube Marketing Services in Chennai";
  const slug = "youtube-marketing-services-in-chennai";
  const excerpt =
    "When people in Chennai want to learn something, compare products or understand a service, they search on YouTube. Learn how professional YouTube marketing services build trust, views and enquiries.";
  const coverImage = "/img/blog/youtube-marketing-chennai.jpg";

  const content = `<p>When people in Chennai want to learn something, compare products or understand a service, they search on YouTube and watch videos before deciding. A clinic explaining a treatment, an institute showing student experiences, or a shop demonstrating a product builds trust much faster through video than through text alone. Professional YouTube marketing services in Chennai help your business plan, publish and promote videos that bring viewers, enquiries and long-term brand recognition.</p>

<h2>What Are YouTube Marketing Services?</h2>
<p>YouTube marketing services cover everything needed to grow a business channel properly. This includes channel setup and branding, keyword research for video topics, title and description writing, thumbnail design, upload optimisation with tags and chapters, playlists, community posts, and promotion through YouTube ads when needed. It also includes checking watch time, audience retention and subscriber growth, so future videos are planned based on what viewers actually enjoy.</p>

<h2>Why Does Your Chennai Business Need YouTube Marketing?</h2>
<p>Video answers customer doubts before they even call you. A patient who watches a dentist explain a treatment feels more confident booking an appointment, and a student who sees classroom videos trusts an institute more. YouTube videos also appear in Google search results, giving your business extra visibility beyond your website. Unlike a social media post that fades in a day, a useful video keeps bringing views and enquiries for months, making it a long-term asset for your business.</p>

<h2>How Does YouTube Marketing Work?</h2>
<p>First, your business, customers and common questions are understood, and video topics are planned around what people search for. Videos are recorded in simple, clear language — Tamil, English or a mix your audience prefers — with good lighting and clear audio. Each upload is optimised with a searchable title, helpful description, attractive thumbnail and relevant tags. Videos are shared on your website and social media, comments are answered, and performance is reviewed regularly. Topics that perform well are expanded into a series, building a loyal audience over time.</p>

<h2>What Should You Check Before Starting YouTube Marketing?</h2>
<p>Check that your channel name, logo, banner and about section clearly explain your business and location. Plan for consistency, because one video rarely builds a channel; regular uploads matter more than expensive production. Keep videos helpful and honest, without exaggerated claims. The cost of YouTube marketing depends on factors like video frequency, shooting and editing needs, thumbnail and script support, and whether you also run YouTube ads to promote important videos.</p>

<h2>How Atriowings Grows Your YouTube Channel</h2>
<p>Atriowings provides youtube marketing services in Chennai for clinics, institutes, shops and service businesses. The team plans your topics, optimises every upload, designs thumbnails, manages your channel and shares simple performance reports. If you want customers to discover and trust your business through video, Atriowings can build your YouTube presence step by step. Contact the team to discuss YouTube marketing for your Chennai business. With helpful videos and consistent uploads, your channel can become a steady source of enquiries and brand trust.</p>`;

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
