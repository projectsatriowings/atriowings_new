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

  const title = "Local SEO Services in Chennai";
  const slug = "local-seo-services-in-chennai";
  const excerpt =
    "Local SEO services in Chennai help nearby customers find your business on Google Search and Maps. Learn how Google Maps ranking works and how to measure real bookings.";
  const coverImage = "/img/blog/local-seo-services-chennai.jpg";

  const content = `<p>Your Google Business Profile shows 40 calls this month, but your receptionist remembers taking only 12 bookings from Google. Did you really lose 28 potential customers?</p>

<blockquote>Start by checking what Google counts. The Calls figure records taps on the call button. A tap doesn’t tell you whether anyone answered, what the caller needed or whether they booked a visit.</blockquote>

<p><strong>Local SEO services in Chennai</strong> help nearby customers find your business on Google Search and Maps. To see whether that visibility brings in business, compare what people do on your profile with the enquiries and bookings your team records.</p>

<h2>Why Do Google Maps Results Vary Across Chennai?</h2>
<p>Imagine someone in Korattur searching for “scooter service near me”. A friend in Ambattur could type the same words and see a different set of workshops.</p>
<p>Google explains that three main factors influence local results.</p>

<table>
  <thead>
    <tr>
      <th>Ranking factor</th>
      <th>What it means for the workshop</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Relevance</strong></td>
      <td>Does the workshop offer the service being searched for?</td>
    </tr>
    <tr>
      <td><strong>Distance</strong></td>
      <td>How far is it from the person searching?</td>
    </tr>
    <tr>
      <td><strong>Prominence</strong></td>
      <td>How well known is the business?</td>
    </tr>
  </tbody>
</table>

<p>That’s why checking your ranking from the workshop counter gives you only one view. Ask your SEO team which searches bring people to your profile and which neighbourhoods your paying customers come from.</p>

<h2>What Should You Update First?</h2>
<p>Check your business name, category, phone number, address and opening hours. Use the name customers see on your signboard. Add a clear photo of the entrance, especially if your workshop sits behind another building.</p>

<h2>How Can Your Website Help Customers Book?</h2>
<p>Suppose the workshop closes at 7 pm but accepts scooters for same-day servicing only until 3 pm. A customer arriving at 6 pm may have made an unnecessary trip, even though the opening hours on Google were correct.</p>
<p>Put the last drop-off time on your scooter service page. Explain which models you service, what a basic service includes and whether customers need an appointment. Place the phone number beside those details so someone reading on a mobile can call easily.</p>

<h2>How Should You Ask for Google Reviews?</h2>
<p>After returning a scooter, invite the customer to share an honest review. You can print a Google review QR code on the invoice. Google prohibits offering discounts, free services or other rewards in exchange for reviews.</p>

<h2>How Do You Measure Local SEO Results?</h2>
<p>For one month, ask each new caller how they found you. Record the service requested, their area and whether they booked. At the end of the month, compare your records with Google’s call clicks, website clicks and direction requests.</p>
<blockquote>Suppose 20 callers say they found you on Google and 12 book a service. That’s a <strong>60% booking rate</strong> among those callers. Use confirmed enquiries to calculate booking rates.</blockquote>

<h2>Local SEO Support from Atriowings</h2>
<p>Atriowings Technologies in Korattur offers Google Business Profile optimisation, local website content, review support and performance reporting. To discuss local SEO for your business, <a href="/contact">contact Atriowings</a> on <strong>+91 88259 48859</strong> and share your profile link and service areas.</p>`;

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
