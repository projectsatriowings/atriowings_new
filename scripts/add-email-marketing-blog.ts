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
    "Email Marketing Services in Chennai — How Email Keeps Customers Coming Back";
  const slug = "email-marketing-services-in-chennai";
  const excerpt =
    "Getting a new customer is costly, but keeping an existing customer is profitable. Learn how email marketing services help Chennai businesses stay in touch and bring customers back.";
  const coverImage = "/img/blog/email-marketing-chennai.jpg";

  const content = `<p>Getting a new customer is costly, but keeping an existing customer is profitable. Email marketing helps Chennai businesses stay in touch with past customers and interested enquiries through useful updates, offers and reminders. Professional email marketing services in Chennai plan and send these campaigns properly, so your messages get opened, read and acted upon instead of ignored or marked as spam.</p>

<h2>What Are Email Marketing Services?</h2>
<p>Email marketing means sending planned emails to people who have given permission, such as past customers, enquiries and subscribers. A complete service includes building and organising your email list, designing clean email templates, writing clear subject lines and content, sending campaigns on schedule, and reporting opens, clicks and enquiries. Welcome emails, offer announcements, newsletters and follow-up reminders are common campaign types for local businesses.</p>

<h2>Why Does Your Chennai Business Need Email Marketing?</h2>
<p>Social media reach depends on platform algorithms, but your email list belongs to you. A clinic can remind patients about checkups, an institute can inform enquiries about new batches, and a shop can announce festival offers directly to people who already know them. Regular, useful emails keep your business in mind, so when customers need your service again, they return to you instead of searching for alternatives.</p>

<h2>What Makes an Email Campaign Work?</h2>
<p>Good campaigns start with permission and relevance. Emails should go only to people who agreed to receive them, with content matched to their interest. A clear subject line earns the open, simple design and short paragraphs earn the read, and one clear call to action — call, WhatsApp or book — earns the response. Sending too often irritates readers, so a sensible schedule with genuinely useful content performs best.</p>

<h2>How Do You Build an Email List the Right Way?</h2>
<p>Collect emails with permission at every customer touchpoint: enquiry forms, billing counters, website sign-ups and event registrations. Offer something useful in return, like tips, offers or updates, and clearly explain what subscribers will receive. Never buy email lists, because those people never asked for your messages and complaints can damage your sender reputation. A small, genuine list of interested customers always outperforms a large, purchased one. Keeping the list clean by removing inactive or wrong addresses, grouping customers by interest or past purchases, and always including an easy unsubscribe option protects your reputation and ensures your campaigns reach the inbox of people who genuinely want to hear from your business.</p>

<h2>How Atriowings Manages Your Email Marketing</h2>
<p>Atriowings provides digital marketing services in Chennai including complete email marketing for local businesses. The team organises your customer list, designs professional templates, writes clear campaign content, sends on schedule and reports opens, clicks and enquiries in simple language. Whether you want repeat customers, offer announcements or enquiry follow-ups, Atriowings helps email work as a steady growth channel. Contact the team to discuss email marketing for your Chennai business.</p>`;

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

