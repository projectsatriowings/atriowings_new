import { z } from "zod";

export const contactEnquirySchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(180),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(30),
  companyName: z.string().trim().max(150).optional().or(z.literal("")),
  subject: z.string().trim().min(3, "Subject is required").max(200),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(4000),
});

export const quoteRequestSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(180),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  companyName: z.string().trim().max(150).optional().or(z.literal("")),
  service: z.string().trim().min(2, "Please select a service").max(150),
  budget: z.string().trim().max(100).optional().or(z.literal("")),
  timeline: z.string().trim().max(100).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please describe your project requirements").max(4000),
});

export const careerApplicationSchema = z.object({
  jobId: z.string().trim().min(1, "Please select a job opening"),
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Please enter a valid email address").max(180),
  phone: z.string().trim().min(7, "Phone number is required").max(30),
  experience: z.string().trim().min(1, "Experience is required").max(80),
  linkedinUrl: z
    .string()
    .trim()
    .url("Invalid LinkedIn URL")
    .optional()
    .or(z.literal("")),
  portfolioUrl: z
    .string()
    .trim()
    .url("Invalid Portfolio URL")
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
