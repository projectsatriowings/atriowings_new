import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const data = {
    exportedAt: new Date().toISOString(),
    adminUser: await prisma.adminUser.findMany(),
    adminSession: await prisma.adminSession.findMany(),
    auditLog: await prisma.auditLog.findMany(),
    siteSettings: await prisma.siteSettings.findMany(),
    pageContent: await prisma.pageContent.findMany(),
    service: await prisma.service.findMany(),
    serviceFeature: await prisma.serviceFeature.findMany(),
    portfolioCategory: await prisma.portfolioCategory.findMany(),
    portfolioProject: await prisma.portfolioProject.findMany(),
    client: await prisma.client.findMany(),
    blogCategory: await prisma.blogCategory.findMany(),
    blogTag: await prisma.blogTag.findMany(),
    blogPost: await prisma.blogPost.findMany(),
    jobOpening: await prisma.jobOpening.findMany(),
    careerApplication: await prisma.careerApplication.findMany(),
    applicationNote: await prisma.applicationNote.findMany(),
    contactEnquiry: await prisma.contactEnquiry.findMany(),
    quoteRequest: await prisma.quoteRequest.findMany(),
    mediaAsset: await prisma.mediaAsset.findMany(),
  };

  const outDir = path.join(process.cwd(), "backups");
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, "db-backup-2026-12-29.json");
  fs.writeFileSync(outFile, JSON.stringify(data, null, 2), "utf8");

  const counts = Object.entries(data)
    .filter(([k]) => k !== "exportedAt")
    .map(([k, v]) => `${k}: ${(v as unknown[]).length}`)
    .join(", ");

  console.log(`Backup saved to ${outFile}`);
  console.log(`Counts -> ${counts}`);
}

main()
  .catch((err) => {
    console.error("Backup failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
