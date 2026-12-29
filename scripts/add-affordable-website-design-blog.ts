import { PrismaClient, PublishStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const category = await prisma.blogCategory.upsert({
    where: { slug: "website-design" },
    update: {},
    create: {
      name: "Website Design",
      slug: "website-design",
    },
  });

  const title = "Affordable Website Design Services in Chennai";
  const slug = "affordable-website-design-services-in-chennai";
  const excerpt =
    "Planning a small business website in Chennai? Learn what type of website your business needs, how to compare design quotes, and what every package should include.";
  const coverImage = "/img/blog/affordable-website-design-chennai.jpg";

  const content = `<p>A customer in Velachery needs an eggless birthday cake delivered to Adambakkam by Saturday. She finds your bakery online. Can she check your delivery area, see designs within her budget and send you an enquiry from her phone?</p>

<blockquote>If you’re looking for <strong>affordable website design services in Chennai</strong>, use a question like this to plan your website. Start with what your customers need to know before they call, visit or place an order. That will help you decide which features are worth paying for.</blockquote>

<h2>What Type of Website Does Your Business Need?</h2>

<h3>A one-page website for a single service</h3>
<p>An AC technician in Ambattur could start with one page listing the types of repairs offered, service areas, visiting charges and working hours. A tap-to-call button makes it easy for someone with a broken AC to book a visit.</p>

<h3>A business website for several services</h3>
<p>A salon in Anna Nagar might need separate pages for bridal makeup, hair treatments and skincare. Each page can show actual work, explain what a package includes and give customers a way to book an appointment.</p>

<h3>An online store for standard products</h3>
<p>If your bakery sells fixed boxes of brownies, customers could choose a quantity, select a delivery date and pay online. For custom wedding cakes, a gallery and a short enquiry form may be enough. You can discuss the design and confirm the price before taking payment.</p>

<h2>How Much Should You Budget for Website Design?</h2>
<p>Ask each designer to separate the one-time design fee from recurring costs such as domain renewal, hosting and maintenance. Here’s how two sample quotes for the same website could compare.</p>

<table>
  <thead>
    <tr>
      <th>Quote</th>
      <th>Design fee</th>
      <th>Annual cost</th>
      <th>Two-year total</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>A</strong></td>
      <td>₹8,000</td>
      <td>₹5,000</td>
      <td><strong>₹18,000</strong></td>
    </tr>
    <tr>
      <td><strong>B</strong></td>
      <td>₹12,000</td>
      <td>₹2,000</td>
      <td><strong>₹16,000</strong></td>
    </tr>
  </tbody>
</table>

<p>These figures are examples only. Both quotes include two annual payments in the total. Quote B costs ₹4,000 more to design but saves ₹2,000 over two years, assuming both designers provide the same support.</p>

<h2>What Should You Website Package Include?</h2>
<ul>
  <li>A mobile layout with readable text and easy-to-tap buttons</li>
  <li>Clear service descriptions, original photos and contact details</li>
  <li>Page titles and headings that describe your services and location</li>
  <li>A working enquiry form, WhatsApp link or booking option</li>
  <li>Access to your domain account and website dashboard</li>
</ul>
<p>Ask who will write the content, how many revisions the price covers and what you’ll pay for updates after launch. If you change your menu or prices frequently, ask the designer to show you how to make those edits yourself.</p>

<h2>Try One Customer Task Before You Launch</h2>
<p>Open the website on your phone and try ordering that birthday cake. Choose a design, check delivery to Adambakkam and send a test enquiry. Confirm that the bakery receives the design reference, delivery date and customer’s phone number.</p>
<p>Before requesting a quote, write down three questions your customers ask most often. Send them to each designer along with your budget. Their proposed solutions will tell you far more than a list of features alone.</p>`;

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
