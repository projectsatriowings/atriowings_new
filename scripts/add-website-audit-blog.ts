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

  const title = "Website Issues Overview Report — 22 December 2026";
  const slug = "website-issues-overview-report-22-dec-2026";
  const excerpt =
    "A simple-English summary of all 32 issues found in the latest website crawl (1 High, 6 Medium, 25 Low), what each issue means, and the priority order to fix them.";
  const coverImage = "/img/og-image.png";

  const content = `<p>A simple-English summary of every issue found in the latest website crawl, what each issue means, and how to fix it. <strong>Crawl size:</strong> 14 pages, 20 images and about 190 URLs were checked. <strong>Total issues:</strong> 32 (1 High priority, 6 Medium priority, 25 Low priority).</p>

<h2>Fix This First (High Priority)</h2>
<p><strong>A. Response Codes: Internal No Response (139 URLs · 73.16%)</strong></p>
<ul>
  <li><strong>Problem:</strong> 139 URLs do not open at all. The server gives no response, which points to a site-down or server problem.</li>
  <li><strong>Why it matters:</strong> Visitors and Google cannot see most pages, so the site will not appear properly in Google.</li>
  <li><strong>Solution:</strong> Ask the developer and hosting provider to fix the server urgently. This is the first fix, before every other item in this report.</li>
</ul>

<h2>Medium Priority Issues</h2>
<h3>B. Canonicals: Missing (14 pages · 100%)</h3>
<p>No page has a canonical tag. Without it, Google must guess the main version, which can make rankings unstable. <strong>Solution:</strong> Add a self-canonical tag to every page, pointing each page to its own clean URL.</p>

<h3>C. Content: Low Content Pages (2 pages · 14.29%)</h3>
<p>These pages have very little content, below the usual 200-word guide. <strong>Solution:</strong> Write more useful content for these pages, explaining the topic clearly for the visitor.</p>

<h3>D. Images: Over 100 kB (7 images · 35% of 20 images)</h3>
<p>7 images are heavy, each over 100 kB, making pages load slowly. <strong>Solution:</strong> Compress the images, resize them to the size shown on the page, and use a modern image format where possible.</p>

<h3>E. Page Titles: Duplicate (2 pages · 14.29%)</h3>
<p>The same page title is used on different pages. <strong>Solution:</strong> Write a unique, descriptive title for each page.</p>

<h3>F &amp; G. Page Titles: Over 561 Pixels &amp; Over 60 Characters (13 pages · 92.86%)</h3>
<p>Titles are longer than 60 characters / 561 pixels and get cut off in Google search results. <strong>Solution:</strong> Shorten each title to about 60 characters or less, keeping the main keyword near the start.</p>

<h2>Low Priority Issues</h2>
<ul>
  <li><strong>H. Content &amp; Headings (7 issues):</strong> Readability Difficult (3 pages), Readability Very Difficult (3 pages), H1 Duplicate (2 pages), H2 Duplicate (7 pages), H2 Multiple (11 pages), H2 Non-Sequential (5 pages), H2 Over 70 Characters (1 page).</li>
  <li><strong>I. Images (2 issues):</strong> Missing Image Title (19 images · 95%), Missing Size Attributes (19 images · 95%).</li>
  <li><strong>J. Links (3 issues):</strong> Internal Outlinks With No Anchor Text (1 page), Non-Descriptive Anchor Text (1 page), High External Outlinks (1 page).</li>
  <li><strong>K. Meta Descriptions (3 issues):</strong> Duplicate (2 pages), Over 155 Characters (4 pages), Over 985 Pixels (5 pages).</li>
  <li><strong>L. Response Codes (3 issues):</strong> External Client Error 4xx (1 URL), External No Response (3 URLs), Internal Redirection 3xx (1 URL).</li>
  <li><strong>M. Security Headers (2 issues):</strong> Missing Content-Security-Policy Header (14 URLs), Missing HSTS Header (39 URLs).</li>
  <li><strong>N. Social Tags (4 issues):</strong> Duplicate OG Description, Duplicate OG Title, Duplicate X Card Description, Duplicate X Card Title (14 pages each · 100%).</li>
  <li><strong>O. URL Parameters (1 issue):</strong> 1 URL contains parameters such as <code>?</code> or <code>&amp;</code>.</li>
</ul>

<h2>Priority Fix Order</h2>
<ol>
  <li><strong>Internal No Response — 139 URLs (73.16%):</strong> Urgent. Fix the server and hosting first; the site cannot be seen until this is done.</li>
  <li><strong>Canonicals Missing — 14 pages (100%):</strong> Add a self-canonical tag to every page.</li>
  <li><strong>Page titles too long — 13 pages (92.86%):</strong> Shorten every long title so it shows fully in Google.</li>
  <li><strong>Duplicate social tags — 14 pages (100%):</strong> Give each page its own OG and X title and description.</li>
  <li><strong>Images — Missing Title (19), Missing Size Attributes (19), Heavy images (7):</strong> Add titles and width/height, and compress the 7 heavy images.</li>
  <li><strong>Headings — H2 Multiple (11) &amp; H2 Duplicate (7):</strong> Clean up the heading structure and make each H2 unique.</li>
  <li><strong>Meta descriptions too long — 5 over 985px / 4 over 155 chars:</strong> Shorten the long meta descriptions.</li>
  <li><strong>Security headers — HSTS (39 URLs) &amp; CSP (14 URLs):</strong> Add both security headers.</li>
  <li><strong>Remaining small issues:</strong> Fix readability, duplicate H1/titles/meta descriptions, broken/redirected links, anchor text, and URL parameters.</li>
</ol>`;

  const saved = await prisma.blogPost.upsert({
    where: { slug },
    update: {
      title,
      excerpt,
      content,
      coverImage,
      readTime: "5 min read",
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
      isFeatured: false,
      readTime: "5 min read",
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

