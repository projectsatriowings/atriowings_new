import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import ServicesShowcaseClient from "@/components/public/ServicesShowcaseClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Services | Web Development, Digital Marketing & Design",
  description:
    "Explore Atriowings Technologies services: Web Development, Digital Marketing (SEO & Content Writing), Product Design, and Video Ads & Editing.",
};

export default async function ServicesPage() {
  const [services, settings] = await Promise.all([
    prisma.service.findMany({
      where: { isPublished: true },
      orderBy: { displayOrder: "asc" },
      select: {
        id: true,
        slug: true,
        eyebrow: true,
        title: true,
        shortDesc: true,
        imageUrl: true,
        metricValue: true,
        metricLabel: true,
        features: {
          orderBy: { displayOrder: "asc" },
          select: { id: true, title: true },
        },
      },
    }),
    prisma.siteSettings.findUnique({
      where: { id: "default" },
      select: { phone: true },
    }),
  ]);

  return (
    <ServicesShowcaseClient
      services={services}
      phone={settings?.phone || "+91 8825948859"}
    />
  );
}
