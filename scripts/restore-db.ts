import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const backupFile =
    process.argv[2] ||
    path.join(process.cwd(), "backups", "db-backup-2026-12-29.json");

  if (!fs.existsSync(backupFile)) {
    throw new Error(`Backup file not found: ${backupFile}`);
  }

  const data = JSON.parse(fs.readFileSync(backupFile, "utf8"));

  // Insert in parent-before-child dependency order
  if (data.adminUser?.length)
    await prisma.adminUser.createMany({ data: data.adminUser, skipDuplicates: true });
  if (data.adminSession?.length)
    await prisma.adminSession.createMany({ data: data.adminSession, skipDuplicates: true });
  if (data.auditLog?.length)
    await prisma.auditLog.createMany({ data: data.auditLog, skipDuplicates: true });
  if (data.siteSettings?.length)
    await prisma.siteSettings.createMany({ data: data.siteSettings, skipDuplicates: true });
  if (data.pageContent?.length)
    await prisma.pageContent.createMany({ data: data.pageContent, skipDuplicates: true });
  if (data.service?.length)
    await prisma.service.createMany({ data: data.service, skipDuplicates: true });
  if (data.serviceFeature?.length)
    await prisma.serviceFeature.createMany({ data: data.serviceFeature, skipDuplicates: true });
  if (data.portfolioCategory?.length)
    await prisma.portfolioCategory.createMany({ data: data.portfolioCategory, skipDuplicates: true });
  if (data.portfolioProject?.length)
    await prisma.portfolioProject.createMany({ data: data.portfolioProject, skipDuplicates: true });
  if (data.client?.length)
    await prisma.client.createMany({ data: data.client, skipDuplicates: true });
  if (data.blogCategory?.length)
    await prisma.blogCategory.createMany({ data: data.blogCategory, skipDuplicates: true });
  if (data.blogTag?.length)
    await prisma.blogTag.createMany({ data: data.blogTag, skipDuplicates: true });
  if (data.blogPost?.length)
    await prisma.blogPost.createMany({ data: data.blogPost, skipDuplicates: true });
  if (data.jobOpening?.length)
    await prisma.jobOpening.createMany({ data: data.jobOpening, skipDuplicates: true });
  if (data.careerApplication?.length)
    await prisma.careerApplication.createMany({ data: data.careerApplication, skipDuplicates: true });
  if (data.applicationNote?.length)
    await prisma.applicationNote.createMany({ data: data.applicationNote, skipDuplicates: true });
  if (data.contactEnquiry?.length)
    await prisma.contactEnquiry.createMany({ data: data.contactEnquiry, skipDuplicates: true });
  if (data.quoteRequest?.length)
    await prisma.quoteRequest.createMany({ data: data.quoteRequest, skipDuplicates: true });
  if (data.mediaAsset?.length)
    await prisma.mediaAsset.createMany({ data: data.mediaAsset, skipDuplicates: true });

  console.log(`Restore completed from ${backupFile}`);
}

main()
  .catch((err) => {
    console.error("Restore failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
