import { PrismaClient, PublishStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const category = await prisma.blogCategory.upsert({
    where: { slug: "seo" },
    update: {},
    create: {
      name: "SEO",
      slug: "seo",
    },
  });

  const title =
    "Local SEO Services in Chennai — How Nearby Customers Find Your Business on Google";
  const slug = "local-seo-services-in-chennai";
  const excerpt =
    'When someone in Chennai searches "dentist near me" or "salon in Anna Nagar", Google shows nearby businesses first. Learn how local SEO services help nearby customers find, trust and contact you.';
  const coverImage = "/img/blog/local-seo-chennai.jpg";

  const content = `<p>When someone in Chennai searches "dentist near me", "salon in Anna Nagar" or "best institute near me", Google shows nearby businesses first, with a map, ratings and call buttons. If your business is not in those results, those ready customers call your competitors instead. Professional local SEO services in Chennai help your business appear in these nearby searches, so people close to you can find, trust and contact you easily.</p>

<h2>What Are Local SEO Services?</h2>
<p>Local SEO is the work of improving your visibility in location-based Google searches and Google Maps. A complete service includes optimising your Google Business Profile, choosing the right categories, adding correct address, phone number and working hours, posting regular updates, collecting genuine customer reviews, and improving your website pages with area-based keywords. Consistent business details across the internet also help Google trust and rank your listing.</p>

<h2>Why Does Your Chennai Business Need Local SEO?</h2>
<p>Most local customers search before they visit. A clinic, salon, institute, restaurant or shop that appears in the top map results with good reviews gets more calls, WhatsApp messages and walk-ins. Customers trust businesses they can see on the map with photos, ratings and directions. Without local SEO, even a good business stays invisible to the very people living and working nearby who need it most.</p>

<h2>How Does Google Decide Local Rankings?</h2>
<p>Google mainly looks at three things: relevance, distance and prominence. Relevance means your profile and website clearly match what the customer searched. Distance means how close your business is to the searcher. Prominence means how well known and trusted you are, shown through reviews, ratings, photos, website quality and mentions across the web. You cannot change distance, but relevance and prominence can be improved steadily with proper local SEO work.</p>

<h2>How Long Does Local SEO Take to Show Results?</h2>
<p>Some improvements, like correcting your profile details and adding photos, can help within weeks. Stronger rankings and a steady flow of calls usually build over a few months, as reviews grow and Google gains confidence in your listing. Local SEO is not a one-time task; regular posts, fresh photos, review replies and updated information keep your profile active and visible ahead of nearby competitors. Businesses that update their profile every week, answer questions promptly and keep holiday hours correct also give Google fresh signals that they are active and reliable, which supports both rankings and customer confidence over the long term.</p>

<h2>How Atriowings Helps You Rank Locally</h2>
<p>Atriowings provides digital marketing services in Chennai including complete local SEO for clinics, institutes, shops and service businesses. The team optimises your Google Business Profile, improves area-based website content, builds a simple review system and reports calls and direction requests in clear language. If nearby customers cannot find you on Google today, Atriowings can fix that step by step. Contact the team to discuss local SEO for your Chennai business.</p>`;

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

