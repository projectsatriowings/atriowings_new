import { prisma, withDbRetry } from "@/lib/prisma";
import HomeSections from "@/components/public/HomeSections";

export const revalidate = 60;

export default async function HomePage() {
  const [settings, pages, services, projects, clients, blogs] = await withDbRetry(() =>
    Promise.all([
      prisma.siteSettings.findUnique({ where: { id: "default" } }),
      prisma.pageContent.findMany({ where: { pageKey: "home", isPublished: true } }),
      prisma.service.findMany({
        where: { isPublished: true },
        orderBy: { displayOrder: "asc" },
        select: {
          id: true,
          slug: true,
          eyebrow: true,
          title: true,
          shortDesc: true,
          metricValue: true,
          imageUrl: true,
        },
      }),
      prisma.portfolioProject.findMany({
        where: { isPublished: true, isFeatured: true },
        orderBy: { displayOrder: "asc" },
        take: 4,
        include: { category: { select: { name: true } } },
      }),
      prisma.client.findMany({
        where: { isPublished: true },
        orderBy: { displayOrder: "asc" },
        select: { id: true, name: true, logoUrl: true },
      }),
      prisma.blogPost.findMany({
        where: { status: "PUBLISHED" },
        orderBy: { publishedAt: "desc" },
        take: 3,
        include: { category: { select: { name: true } } },
      }),
    ])
  );

  const hero = pages.find((p) => p.sectionKey === "hero") ?? {
    title: "Web Development, Digital Marketing & Product Services",
    subtitle:
      "Atriowings Technologies is a leading global IT Solutions company that offers web development, digital marketing, product design and multimedia services.",
    body: null,
    ctaLabel: "Let's Talk",
    ctaHref: "/contact",
    imageUrl: "/img/hero-slide-1.webp",
  };

  const intro = pages.find((p) => p.sectionKey === "intro") ?? {
    title: "The Best IT Solutions With Six Years of Experience",
    subtitle: "Who We Are",
    body: "Atriowings Technologies is a leading global IT Solutions company that offers web development, digital marketing, and multimedia services.",
    ctaLabel: "About Atriowings",
    ctaHref: "/about",
    imageUrl: "/img/about2.webp",
  };

  return (
    <HomeSections
      hero={hero}
      intro={intro}
      services={services}
      projects={projects}
      clients={clients}
      blogs={blogs.map((b) => ({
        ...b,
        publishedAt: b.publishedAt ? b.publishedAt.toISOString() : null,
      }))}
      phone={settings?.phone || "+91 8825948859"}
    />
  );
}
