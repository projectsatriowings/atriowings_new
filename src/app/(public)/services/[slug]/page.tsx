import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ServiceDetailClient from "@/components/public/ServiceDetailClient";
import { SERVICE_DETAILS_CONTENT } from "@/data/serviceShowcaseData";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await prisma.service.findUnique({ where: { slug } });
  if (!service || !service.isPublished) return {};

  return {
    title: service.seoTitle || service.eyebrow,
    description: service.seoDescription || service.shortDesc,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await prisma.service.findUnique({
    where: { slug },
    select: {
      id: true,
      slug: true,
      eyebrow: true,
      isPublished: true,
    },
  });

  const content = SERVICE_DETAILS_CONTENT[slug];

  if (!service || !service.isPublished || !content) {
    notFound();
  }

  const projects =
    slug === "web-developing"
      ? await prisma.portfolioProject.findMany({
          where: {
            isPublished: true,
            category: {
              slug: { in: ["web-corporate", "ecommerce-travel", "healthcare-education"] },
            },
          },
          orderBy: { displayOrder: "asc" },
          select: {
            id: true,
            title: true,
            slug: true,
            summary: true,
            imageUrl: true,
            projectUrl: true,
            clientName: true,
            category: { select: { name: true, slug: true } },
          },
        })
      : slug === "digital-marketing"
        ? await prisma.portfolioProject.findMany({
            where: {
              isPublished: true,
              category: { slug: "digital-marketing-seo" },
            },
            orderBy: { displayOrder: "asc" },
            select: {
              id: true,
              title: true,
              slug: true,
              summary: true,
              imageUrl: true,
              projectUrl: true,
              clientName: true,
              category: { select: { name: true, slug: true } },
            },
          })
        : [];

  return (
    <ServiceDetailClient
      content={content}
      serviceEyebrow={service.eyebrow}
      projects={projects}
    />
  );
}
