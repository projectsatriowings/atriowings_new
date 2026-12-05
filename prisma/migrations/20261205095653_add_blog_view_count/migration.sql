-- AlterTable
ALTER TABLE "BlogPost" ADD COLUMN     "readTime" TEXT,
ADD COLUMN     "viewCount" INTEGER NOT NULL DEFAULT 0;
