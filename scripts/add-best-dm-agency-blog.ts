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

  const title = "Best Digital Marketing Agency in Chennai";
  const slug = "best-digital-marketing-agency-in-chennai";
  const excerpt =
    "Atriowings Technologies in Korattur is worth shortlisting if you want one team to manage SEO, Google Ads, Meta Ads and website enquiries. Learn how to evaluate an agency and measure real ROI.";
  const coverImage = "/img/blog/best-digital-marketing-agency-chennai.jpg";

  const content = `<p>Atriowings Technologies in Korattur is worth shortlisting if you want one team to manage SEO, Google Ads, Meta Ads and website enquiries. The agency also offers landing page design, WhatsApp follow-ups and campaign reporting.</p>

<blockquote>How do you decide whether it’s the <strong>best digital marketing agency in Chennai</strong> for your business? Ask how the team will track a customer from the first click to the final sale. How many enquiries led to orders, and what did each order cost you?</blockquote>

<h2>Which Digital Marketing Services Do You Need?</h2>
<p>Imagine you own a modular kitchen showroom in Ambattur. Your team can visit homes in Korattur, Mogappair and Anna Nagar. You want more homeowners in those areas to book a home visit for kitchen measurements.</p>
<p>Here’s how the services could work together for your showroom.</p>

<table>
  <thead>
    <tr>
      <th>Service</th>
      <th>How the showroom could use it</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Local SEO</strong></td>
      <td>Help nearby homeowners find the showroom.</td>
    </tr>
    <tr>
      <td><strong>Google Ads</strong></td>
      <td>Reach people searching for kitchen installers.</td>
    </tr>
    <tr>
      <td><strong>Meta Ads</strong></td>
      <td>Show a kitchen makeover on Instagram.</td>
    </tr>
    <tr>
      <td><strong>Landing page</strong></td>
      <td>Explain prices and collect site visit requests.</td>
    </tr>
    <tr>
      <td><strong>WhatsApp</strong></td>
      <td>Confirm the address and appointment time.</td>
    </tr>
  </tbody>
</table>

<p>For example, someone searching for “modular kitchen cost in Mogappair” could land on a page showing a recent installation, its dimensions and a breakdown of the price.</p>
<p>Before spending more on ads, look at the last ten enquiries your team received. If most callers live outside your service area, check where your ads appear and whether the website clearly lists the neighbourhoods you cover.</p>

<h2>How Can You Tell Whether a Campaign Is Working?</h2>
<p>Suppose the showroom spends ₹15,000 on ads in one month. It receives 60 enquiries, completes 12 site visits and signs three new customers.</p>
<p>The ad spend comes to ₹250 per enquiry, ₹1,250 per completed visit and <strong>₹5,000 per new customer</strong>. These figures are illustrative. To calculate the full cost of acquiring a customer, include agency fees and other sales and marketing expenses as well.</p>
<p>What happened to the 48 enquiries that never became visits? If several homeowners stopped responding after hearing the price, try showing a starting price alongside an example kitchen and explain what the package includes.</p>

<h2>What Should You Check Before Hiring an Agency?</h2>
<p>Ask for a proposal that separates the monthly management fee from the advertising budget. Check who will pay for photography, video editing and website changes, and who will retain access to the ad accounts.</p>
<p>Ask to see a sample monthly report with the client’s private details removed. Pick one campaign and ask the team to explain what they changed, why they changed it and what happened afterwards.</p>

<h2>Is Atriowings Right for Your Business?</h2>
<p>Atriowings lists projects covering student admissions for Digital Ghuru Academy and search optimisation for Newsghuru. If you run a local service business, ask for an example that matches your sales process and budget.</p>
<blockquote>For a free consultation, <a href="/contact">contact Atriowings</a> in Korattur, Chennai, on <strong>+91 88259 48859</strong>. Bring your monthly budget, service areas and recent enquiry numbers so the team can suggest where to start.</blockquote>`;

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
