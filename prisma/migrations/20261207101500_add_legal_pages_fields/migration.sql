-- AlterTable
ALTER TABLE "SiteSettings"
ADD COLUMN "privacyPolicyTitle" TEXT NOT NULL DEFAULT 'Privacy Policy',
ADD COLUMN "privacyPolicySubtitle" TEXT NOT NULL DEFAULT 'How Atriowings Technologies collects, safeguards, and uses the personal and business information you share with us.',
ADD COLUMN "privacyPolicyUpdatedAt" TEXT NOT NULL DEFAULT 'December 2026',
ADD COLUMN "privacyPolicyContent" TEXT NOT NULL DEFAULT '',
ADD COLUMN "termsTitle" TEXT NOT NULL DEFAULT 'Terms & Conditions',
ADD COLUMN "termsSubtitle" TEXT NOT NULL DEFAULT 'Clear guidelines governing access to the Atriowings Technologies website, intellectual property, and client service engagements.',
ADD COLUMN "termsUpdatedAt" TEXT NOT NULL DEFAULT 'December 2026',
ADD COLUMN "termsContent" TEXT NOT NULL DEFAULT '';
