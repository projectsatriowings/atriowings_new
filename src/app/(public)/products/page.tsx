import type { Metadata } from "next";
import ServiceStory from "@/components/public/ServiceStory";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Products | Software That Keeps a City Running | Atriowings Technologies",
  description:
    "Explore Atriowings Technologies software products: Textile Billing, Retail POS, Pharmacy Billing, Restaurant Billing, Temple Management, HRMS, HMS, Business Growth, Franchise, and Academy Software.",
};

export default function ProductsPage() {
  return <ServiceStory />;
}
