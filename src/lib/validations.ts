import { z } from "zod";

const INDIAN_PHONE_REGEX = /^[6-9]\d{9}$/;
const STRICT_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PERSON_NAME_REGEX = /^[a-zA-Z\s.'-]+$/;

const requiredPhoneSchema = z
  .string()
  .trim()
  .regex(
    INDIAN_PHONE_REGEX,
    "Please enter a valid 10-digit mobile number."
  );

const optionalPhoneSchema = z
  .string()
  .trim()
  .refine(
    (val) => val === "" || INDIAN_PHONE_REGEX.test(val),
    "Please enter a valid 10-digit mobile number."
  )
  .optional()
  .or(z.literal(""));

const strictEmailSchema = z
  .string()
  .trim()
  .email("Please enter a valid email address")
  .regex(STRICT_EMAIL_REGEX, "Please enter a valid email address with domain")
  .max(180);

const personNameSchema = z
  .string()
  .trim()
  .min(2, "Name must be at least 2 characters")
  .max(120)
  .regex(PERSON_NAME_REGEX, "Name can only contain letters, spaces, dots, and hyphens");

export const contactEnquirySchema = z.object({
  name: personNameSchema,
  email: strictEmailSchema,
  phone: requiredPhoneSchema,
  companyName: z.string().trim().max(150).optional().or(z.literal("")),
  subject: z.string().trim().min(3, "Subject must be at least 3 characters").max(200),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(4000),
});

export const quoteRequestSchema = z.object({
  name: personNameSchema,
  email: strictEmailSchema,
  phone: optionalPhoneSchema,
  companyName: z.string().trim().max(150).optional().or(z.literal("")),
  service: z.string().trim().min(2, "Please select a service").max(150),
  budget: z.string().trim().max(100).optional().or(z.literal("")),
  timeline: z.string().trim().max(100).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please describe your project requirements (min 10 chars)").max(4000),
});

export const careerApplicationSchema = z.object({
  jobId: z.string().trim().min(1, "Please select a job opening"),
  fullName: personNameSchema,
  email: strictEmailSchema,
  phone: requiredPhoneSchema,
  experience: z.string().trim().min(1, "Experience is required").max(80),
  linkedinUrl: z
    .string()
    .trim()
    .url("Invalid LinkedIn URL (include https://)")
    .optional()
    .or(z.literal("")),
  portfolioUrl: z
    .string()
    .trim()
    .url("Invalid Portfolio URL (include https://)")
    .optional()
    .or(z.literal("")),
  coverLetter: z
    .string()
    .trim()
    .min(20, "Cover letter must be at least 20 characters")
    .max(5000),
});

export const adminLoginSchema = z.object({
  email: z.string().trim().email("Valid email is required"),
  password: z.string().min(6, "Password is required"),
});

export const siteSettingsSchema = z.object({
  companyName: z.string().trim().min(2).max(120),
  tagline: z.string().trim().min(2).max(250),
  email: z.string().trim().email().max(180),
  phone: z.string().trim().min(6).max(40),
  address: z.string().trim().min(5).max(400),
  workingHours: z.string().trim().min(2).max(120),
  twitterUrl: z.string().trim().optional().or(z.literal("")),
  facebookUrl: z.string().trim().optional().or(z.literal("")),
  linkedinUrl: z.string().trim().optional().or(z.literal("")),
  instagramUrl: z.string().trim().optional().or(z.literal("")),
  footerDescription: z.string().trim().min(10).max(500),
  defaultSeoTitle: z.string().trim().min(5).max(160),
  defaultSeoDescription: z.string().trim().min(10).max(320),
  defaultOgImage: z.string().trim().optional().or(z.literal("")),
});

export const serviceSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens"),
  eyebrow: z.string().trim().min(2).max(80),
  shortDesc: z.string().trim().min(10).max(400),
  detailedDesc: z.string().trim().min(20).max(8000),
  imageUrl: z.string().trim().optional().or(z.literal("")),
  metricValue: z.string().trim().max(80).optional().or(z.literal("")),
  metricLabel: z.string().trim().max(200).optional().or(z.literal("")),
  ctaLabel: z.string().trim().min(2).max(60),
  ctaHref: z.string().trim().min(1).max(200),
  displayOrder: z.coerce.number().int().min(0).default(0),
  isPublished: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  seoTitle: z.string().trim().max(160).optional().or(z.literal("")),
  seoDescription: z.string().trim().max(320).optional().or(z.literal("")),
  tools: z.array(z.string().trim().min(1)).default([]),
});

export const blogPostSchema = z.object({
  title: z.string().trim().min(3).max(200),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(160)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens"),
  excerpt: z.string().trim().min(10).max(500),
  content: z.string().trim().min(20),
  coverImage: z.string().trim().optional().or(z.literal("")),
  authorName: z.string().trim().min(2).max(120),
  categoryId: z.string().trim().optional().or(z.literal("")),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]),
  isFeatured: z.boolean().default(false),
  readTime: z.string().trim().max(40).optional().or(z.literal("")),
  publishedAt: z.string().optional().or(z.literal("")),
  seoTitle: z.string().trim().max(160).optional().or(z.literal("")),
  seoDescription: z.string().trim().max(320).optional().or(z.literal("")),
  ogImage: z.string().trim().optional().or(z.literal("")),
});

export const jobOpeningSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(160)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens"),
  department: z.string().trim().min(2).max(100),
  location: z.string().trim().min(2).max(120),
  employmentType: z.string().trim().min(2).max(80),
  experience: z.string().trim().min(1).max(80),
  summary: z.string().trim().min(10).max(500),
  description: z.string().trim().min(20).max(8000),
  responsibilities: z.array(z.string().trim().min(1)).default([]),
  requirements: z.array(z.string().trim().min(1)).default([]),
  benefits: z.array(z.string().trim().min(1)).default([]),
  skills: z.array(z.string().trim().min(1)).default([]),
  closingDate: z.string().optional().or(z.literal("")),
  isPublished: z.boolean().default(true),
  displayOrder: z.coerce.number().int().min(0).default(0),
});

export const legalPagesSchema = z.object({
  privacyPolicyTitle: z.string().trim().min(2, "Privacy Policy title is required").max(160),
  privacyPolicySubtitle: z.string().trim().min(5, "Privacy Policy subtitle is required").max(400),
  privacyPolicyUpdatedAt: z.string().trim().min(2, "Updated date label is required").max(80),
  privacyPolicyContent: z.string().trim().min(20, "Privacy Policy content is required").max(40000),
  termsTitle: z.string().trim().min(2, "Terms & Conditions title is required").max(160),
  termsSubtitle: z.string().trim().min(5, "Terms & Conditions subtitle is required").max(400),
  termsUpdatedAt: z.string().trim().min(2, "Terms updated date label is required").max(80),
  termsContent: z.string().trim().min(20, "Terms & Conditions content is required").max(40000),
});
