"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/auth";
import { logAdminAction } from "@/lib/audit";
import {
  blogPostSchema,
  jobOpeningSchema,
  legalPagesSchema,
  serviceSchema,
  siteSettingsSchema,
} from "@/lib/validations";
import { deleteStoredFile, saveMediaAssetFile } from "@/lib/storage";
import { checkRateLimit } from "@/lib/rate-limit";
import { isHtmlContent, sanitizeBlogHtml } from "@/lib/sanitize-html";
import { ApplicationStatus, EnquiryStatus, PublishStatus } from "@prisma/client";

export interface ActionResponse {
  success: boolean;
  message: string;
}

export async function updateAdminProfileAction(
  _prev: ActionResponse | null,
  formData: FormData
): Promise<ActionResponse> {
  const session = await requireAdminSession();
  const name = String(formData.get("name") || "").trim();
  const currentPassword = String(formData.get("currentPassword") || "");
  const newPassword = String(formData.get("newPassword") || "");

  if (name.length < 2) {
    return { success: false, message: "Display name must be at least 2 characters." };
  }

  const updateData: { name: string; passwordHash?: string } = { name };

  if (newPassword) {
    if (newPassword.length < 10) {
      return { success: false, message: "New password must be at least 10 characters." };
    }
    const admin = await prisma.adminUser.findUnique({
      where: { id: session.admin.id },
    });
    if (!admin) return { success: false, message: "Admin account not found." };

    const valid = await bcrypt.compare(currentPassword, admin.passwordHash);
    if (!valid) {
      return { success: false, message: "Current password is incorrect." };
    }
    updateData.passwordHash = await bcrypt.hash(newPassword, 12);
  }

  await prisma.adminUser.update({
    where: { id: session.admin.id },
    data: updateData,
  });

  if (newPassword) {
    await prisma.adminSession.deleteMany({
      where: {
        adminId: session.admin.id,
        id: { not: session.id },
      },
    });
  }

  await logAdminAction({
    adminId: session.admin.id,
    action: "ADMIN_PROFILE_UPDATED",
    entityType: "AdminUser",
    entityId: session.admin.id,
    metadata: { passwordChanged: Boolean(newPassword) },
  });

  revalidatePath("/admin/profile");
  return { success: true, message: "Profile updated successfully." };
}

export async function updateSiteSettingsAction(
  _prev: ActionResponse | null,
  formData: FormData
): Promise<ActionResponse> {
  const session = await requireAdminSession();

  const parsed = siteSettingsSchema.safeParse({
    companyName: formData.get("companyName"),
    tagline: formData.get("tagline"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    address: formData.get("address"),
    workingHours: formData.get("workingHours"),
    twitterUrl: formData.get("twitterUrl") || "",
    facebookUrl: formData.get("facebookUrl") || "",
    linkedinUrl: formData.get("linkedinUrl") || "",
    instagramUrl: formData.get("instagramUrl") || "",
    footerDescription: formData.get("footerDescription"),
    defaultSeoTitle: formData.get("defaultSeoTitle"),
    defaultSeoDescription: formData.get("defaultSeoDescription"),
    defaultOgImage: formData.get("defaultOgImage") || "",
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid settings input.",
    };
  }

  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: parsed.data,
    create: { id: "default", ...parsed.data },
  });

  await logAdminAction({
    adminId: session.admin.id,
    action: "SITE_SETTINGS_UPDATED",
    entityType: "SiteSettings",
    entityId: "default",
  });

  revalidatePath("/", "layout");
  revalidatePath("/admin/settings");
  revalidatePath("/admin/seo");
  return { success: true, message: "Settings saved and published." };
}

export async function updateLegalPagesAction(
  _prev: ActionResponse | null,
  formData: FormData
): Promise<ActionResponse> {
  const session = await requireAdminSession();

  const parsed = legalPagesSchema.safeParse({
    privacyPolicyTitle: formData.get("privacyPolicyTitle"),
    privacyPolicySubtitle: formData.get("privacyPolicySubtitle"),
    privacyPolicyUpdatedAt: formData.get("privacyPolicyUpdatedAt"),
    privacyPolicyContent: formData.get("privacyPolicyContent"),
    termsTitle: formData.get("termsTitle"),
    termsSubtitle: formData.get("termsSubtitle"),
    termsUpdatedAt: formData.get("termsUpdatedAt"),
    termsContent: formData.get("termsContent"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid legal page input.",
    };
  }

  const sanitizedData = {
    ...parsed.data,
    privacyPolicyContent: sanitizeBlogHtml(parsed.data.privacyPolicyContent),
    termsContent: sanitizeBlogHtml(parsed.data.termsContent),
  };

  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: sanitizedData,
    create: { id: "default", ...sanitizedData },
  });

  await logAdminAction({
    adminId: session.admin.id,
    action: "LEGAL_PAGES_UPDATED",
    entityType: "SiteSettings",
    entityId: "default",
  });

  revalidatePath("/privacy");
  revalidatePath("/terms");
  revalidatePath("/admin/legal");
  revalidatePath("/admin/settings");
  return { success: true, message: "Privacy Policy & Terms saved and published." };
}

export async function upsertPageContentAction(
  _prev: ActionResponse | null,
  formData: FormData
): Promise<ActionResponse> {
  const session = await requireAdminSession();
  const id = String(formData.get("id") || "");
  const title = String(formData.get("title") || "").trim();
  const subtitle = String(formData.get("subtitle") || "").trim() || null;
  const body = String(formData.get("body") || "").trim() || null;
  const ctaLabel = String(formData.get("ctaLabel") || "").trim() || null;
  const ctaHref = String(formData.get("ctaHref") || "").trim() || null;
  const imageUrl = String(formData.get("imageUrl") || "").trim() || null;
  const isPublished = formData.get("isPublished") === "on";

  if (!id || title.length < 2) {
    return { success: false, message: "Title is required." };
  }

  await prisma.pageContent.update({
    where: { id },
    data: { title, subtitle, body, ctaLabel, ctaHref, imageUrl, isPublished },
  });

  await logAdminAction({
    adminId: session.admin.id,
    action: "PAGE_CONTENT_UPDATED",
    entityType: "PageContent",
    entityId: id,
    metadata: { title },
  });

  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/admin/content");
  return { success: true, message: "Page section updated." };
}

export async function upsertServiceAction(
  _prev: ActionResponse | null,
  formData: FormData
): Promise<ActionResponse> {
  const session = await requireAdminSession();
  const id = String(formData.get("id") || "").trim();
  const toolsRaw = String(formData.get("tools") || "");
  const tools = toolsRaw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const parsed = serviceSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    eyebrow: formData.get("eyebrow"),
    shortDesc: formData.get("shortDesc"),
    detailedDesc: formData.get("detailedDesc"),
    imageUrl: formData.get("imageUrl") || "",
    metricValue: formData.get("metricValue") || "",
    metricLabel: formData.get("metricLabel") || "",
    ctaLabel: formData.get("ctaLabel") || "Request a Quote",
    ctaHref: formData.get("ctaHref") || "/contact?tab=quote",
    displayOrder: formData.get("displayOrder") || 0,
    isPublished: formData.get("isPublished") === "on",
    isFeatured: formData.get("isFeatured") === "on",
    seoTitle: formData.get("seoTitle") || "",
    seoDescription: formData.get("seoDescription") || "",
    tools,
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid service data.",
    };
  }

  const saved = id
    ? await prisma.service.update({ where: { id }, data: parsed.data })
    : await prisma.service.create({ data: parsed.data });

  await logAdminAction({
    adminId: session.admin.id,
    action: id ? "SERVICE_UPDATED" : "SERVICE_CREATED",
    entityType: "Service",
    entityId: saved.id,
    metadata: { slug: saved.slug },
  });

  revalidatePath("/services");
  revalidatePath(`/services/${saved.slug}`);
  revalidatePath("/");
  revalidatePath("/admin/services");
  return { success: true, message: "Service saved successfully." };
}

export async function deleteServiceAction(formData: FormData): Promise<void> {
  const session = await requireAdminSession();
  const id = String(formData.get("id") || "");
  if (!id) return;

  await prisma.service.delete({ where: { id } });
  await logAdminAction({
    adminId: session.admin.id,
    action: "SERVICE_DELETED",
    entityType: "Service",
    entityId: id,
  });
  revalidatePath("/services");
  revalidatePath("/");
  revalidatePath("/admin/services");
}

export async function upsertPortfolioProjectAction(
  _prev: ActionResponse | null,
  formData: FormData
): Promise<ActionResponse> {
  const session = await requireAdminSession();
  const id = String(formData.get("id") || "").trim();
  const title = String(formData.get("title") || "").trim();
  const slug = String(formData.get("slug") || "").trim();
  const summary = String(formData.get("summary") || "").trim();
  const categoryId = String(formData.get("categoryId") || "").trim();
  const imageUrl = String(formData.get("imageUrl") || "").trim();
  const projectUrl = String(formData.get("projectUrl") || "").trim() || null;
  const clientName = String(formData.get("clientName") || "").trim() || null;
  const displayOrder = Number(formData.get("displayOrder") || 0);
  const isPublished = formData.get("isPublished") === "on";
  const isFeatured = formData.get("isFeatured") === "on";

  if (!title || !slug || !summary || !categoryId || !imageUrl) {
    return { success: false, message: "Title, slug, summary, category, and image URL are required." };
  }

  const saved = id
    ? await prisma.portfolioProject.update({
        where: { id },
        data: { title, slug, summary, categoryId, imageUrl, projectUrl, clientName, displayOrder, isPublished, isFeatured },
      })
    : await prisma.portfolioProject.create({
        data: { title, slug, summary, categoryId, imageUrl, projectUrl, clientName, displayOrder, isPublished, isFeatured },
      });

  await logAdminAction({
    adminId: session.admin.id,
    action: id ? "PORTFOLIO_UPDATED" : "PORTFOLIO_CREATED",
    entityType: "PortfolioProject",
    entityId: saved.id,
  });

  revalidatePath("/portfolio");
  revalidatePath("/");
  revalidatePath("/admin/portfolio");
  return { success: true, message: "Portfolio project saved." };
}

export async function deletePortfolioProjectAction(formData: FormData): Promise<void> {
  const session = await requireAdminSession();
  const id = String(formData.get("id") || "");
  if (!id) return;
  await prisma.portfolioProject.delete({ where: { id } });
  await logAdminAction({
    adminId: session.admin.id,
    action: "PORTFOLIO_DELETED",
    entityType: "PortfolioProject",
    entityId: id,
  });
  revalidatePath("/portfolio");
  revalidatePath("/");
  revalidatePath("/admin/portfolio");
}

export async function upsertClientAction(
  _prev: ActionResponse | null,
  formData: FormData
): Promise<ActionResponse> {
  const session = await requireAdminSession();
  const id = String(formData.get("id") || "").trim();
  const name = String(formData.get("name") || "").trim();
  const logoUrl = String(formData.get("logoUrl") || "").trim();
  const websiteUrl = String(formData.get("websiteUrl") || "").trim() || null;
  const displayOrder = Number(formData.get("displayOrder") || 0);
  const isPublished = formData.get("isPublished") === "on";

  if (!name || !logoUrl) {
    return { success: false, message: "Client name and logo URL are required." };
  }

  const saved = id
    ? await prisma.client.update({
        where: { id },
        data: { name, logoUrl, websiteUrl, displayOrder, isPublished },
      })
    : await prisma.client.create({
        data: { name, logoUrl, websiteUrl, displayOrder, isPublished },
      });

  await logAdminAction({
    adminId: session.admin.id,
    action: id ? "CLIENT_UPDATED" : "CLIENT_CREATED",
    entityType: "Client",
    entityId: saved.id,
  });

  revalidatePath("/");
  revalidatePath("/admin/clients");
  return { success: true, message: "Client saved." };
}

export async function deleteClientAction(formData: FormData): Promise<void> {
  const session = await requireAdminSession();
  const id = String(formData.get("id") || "");
  if (!id) return;
  await prisma.client.delete({ where: { id } });
  await logAdminAction({
    adminId: session.admin.id,
    action: "CLIENT_DELETED",
    entityType: "Client",
    entityId: id,
  });
  revalidatePath("/");
  revalidatePath("/admin/clients");
}

export async function upsertBlogPostAction(
  _prev: ActionResponse | null,
  formData: FormData
): Promise<ActionResponse> {
  const session = await requireAdminSession();
  const id = String(formData.get("id") || "").trim();

  const parsed = blogPostSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    excerpt: formData.get("excerpt"),
    content: formData.get("content"),
    coverImage: formData.get("coverImage") || "",
    authorName: formData.get("authorName") || "Atriowings Editorial Team",
    categoryId: formData.get("categoryId") || "",
    status: formData.get("status") || "DRAFT",
    isFeatured: formData.get("isFeatured") === "on",
    readTime: formData.get("readTime") || "",
    publishedAt: formData.get("publishedAt") || "",
    seoTitle: formData.get("seoTitle") || "",
    seoDescription: formData.get("seoDescription") || "",
    ogImage: formData.get("ogImage") || "",
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid blog post data.",
    };
  }

  const sanitizedContent = isHtmlContent(parsed.data.content)
    ? sanitizeBlogHtml(parsed.data.content)
    : parsed.data.content;

  const data = {
    title: parsed.data.title,
    slug: parsed.data.slug,
    excerpt: parsed.data.excerpt,
    content: sanitizedContent,
    coverImage: parsed.data.coverImage || null,
    authorName: parsed.data.authorName,
    categoryId: parsed.data.categoryId || null,
    status: parsed.data.status as PublishStatus,
    isFeatured: parsed.data.isFeatured,
    readTime: parsed.data.readTime || null,
    publishedAt:
      parsed.data.status === "PUBLISHED"
        ? parsed.data.publishedAt
          ? new Date(parsed.data.publishedAt)
          : new Date()
        : null,
    seoTitle: parsed.data.seoTitle || null,
    seoDescription: parsed.data.seoDescription || null,
    ogImage: parsed.data.ogImage || null,
  };

  let saved;
  try {
    saved = id
      ? await prisma.blogPost.update({ where: { id }, data })
      : await prisma.blogPost.create({ data });
  } catch (err) {
    const msg = (err as Error).message || "";
    if (msg.includes("Unique constraint") || msg.includes("P2002")) {
      return {
        success: false,
        message: "A blog post with this URL slug already exists. Please use a unique slug.",
      };
    }
    return {
      success: false,
      message: "Failed to save blog post. Please check your inputs and try again.",
    };
  }

  await logAdminAction({
    adminId: session.admin.id,
    action: id ? "BLOG_UPDATED" : "BLOG_CREATED",
    entityType: "BlogPost",
    entityId: saved.id,
    metadata: { status: saved.status, slug: saved.slug },
  });

  revalidatePath("/blogs");
  revalidatePath(`/blogs/${saved.slug}`);
  revalidatePath("/");
  revalidatePath("/admin/blogs");
  return { success: true, message: "Blog post saved." };
}

export async function deleteBlogPostAction(formData: FormData): Promise<void> {
  const session = await requireAdminSession();
  const id = String(formData.get("id") || "");
  if (!id) return;
  await prisma.blogPost.delete({ where: { id } });
  await logAdminAction({
    adminId: session.admin.id,
    action: "BLOG_DELETED",
    entityType: "BlogPost",
    entityId: id,
  });
  revalidatePath("/blogs");
  revalidatePath("/");
  revalidatePath("/admin/blogs");
}

export async function upsertBlogCategoryAction(
  _prev: ActionResponse | null,
  formData: FormData
): Promise<ActionResponse> {
  const session = await requireAdminSession();
  const name = String(formData.get("name") || "").trim();
  const slug = String(formData.get("slug") || "").trim();
  const description = String(formData.get("description") || "").trim() || null;

  if (!name || !slug) {
    return { success: false, message: "Category name and slug are required." };
  }

  const saved = await prisma.blogCategory.upsert({
    where: { slug },
    update: { name, description },
    create: { name, slug, description },
  });

  await logAdminAction({
    adminId: session.admin.id,
    action: "BLOG_CATEGORY_SAVED",
    entityType: "BlogCategory",
    entityId: saved.id,
  });

  revalidatePath("/blogs");
  revalidatePath("/admin/blog-categories");
  return { success: true, message: "Blog category saved." };
}

export async function deleteBlogCategoryAction(formData: FormData): Promise<void> {
  const session = await requireAdminSession();
  const id = String(formData.get("id") || "");
  if (!id) return;
  await prisma.blogCategory.delete({ where: { id } });
  await logAdminAction({
    adminId: session.admin.id,
    action: "BLOG_CATEGORY_DELETED",
    entityType: "BlogCategory",
    entityId: id,
  });
  revalidatePath("/admin/blog-categories");
}

export async function upsertJobOpeningAction(
  _prev: ActionResponse | null,
  formData: FormData
): Promise<ActionResponse> {
  const session = await requireAdminSession();
  const id = String(formData.get("id") || "").trim();

  const splitLines = (val: FormDataEntryValue | null) =>
    String(val || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

  const parsed = jobOpeningSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    department: formData.get("department"),
    location: formData.get("location"),
    employmentType: formData.get("employmentType"),
    experience: formData.get("experience"),
    summary: formData.get("summary"),
    description: formData.get("description"),
    responsibilities: splitLines(formData.get("responsibilities")),
    requirements: splitLines(formData.get("requirements")),
    benefits: splitLines(formData.get("benefits")),
    skills: String(formData.get("skills") || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    closingDate: formData.get("closingDate") || "",
    isPublished: formData.get("isPublished") === "on",
    displayOrder: formData.get("displayOrder") || 0,
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid job opening data.",
    };
  }

  const data = {
    ...parsed.data,
    closingDate: parsed.data.closingDate ? new Date(parsed.data.closingDate) : null,
  };

  const saved = id
    ? await prisma.jobOpening.update({ where: { id }, data })
    : await prisma.jobOpening.create({ data });

  await logAdminAction({
    adminId: session.admin.id,
    action: id ? "JOB_UPDATED" : "JOB_CREATED",
    entityType: "JobOpening",
    entityId: saved.id,
    metadata: { title: saved.title },
  });

  revalidatePath("/careers");
  revalidatePath(`/careers/${saved.slug}`);
  revalidatePath("/admin/careers");
  return { success: true, message: "Job opening saved." };
}

export async function deleteJobOpeningAction(formData: FormData): Promise<void> {
  const session = await requireAdminSession();
  const id = String(formData.get("id") || "");
  if (!id) return;
  await prisma.jobOpening.delete({ where: { id } });
  await logAdminAction({
    adminId: session.admin.id,
    action: "JOB_DELETED",
    entityType: "JobOpening",
    entityId: id,
  });
  revalidatePath("/careers");
  revalidatePath("/admin/careers");
}

export async function updateApplicationStatusAction(formData: FormData): Promise<void> {
  const session = await requireAdminSession();
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "") as ApplicationStatus;
  if (!id || !status) return;

  await prisma.careerApplication.update({
    where: { id },
    data: { status },
  });

  await logAdminAction({
    adminId: session.admin.id,
    action: "APPLICATION_STATUS_UPDATED",
    entityType: "CareerApplication",
    entityId: id,
    metadata: { status },
  });

  revalidatePath("/admin/applications");
  revalidatePath("/admin");
}

export async function addApplicationNoteAction(formData: FormData): Promise<void> {
  const session = await requireAdminSession();
  const applicationId = String(formData.get("applicationId") || "");
  const note = String(formData.get("note") || "").trim();
  if (!applicationId || !note) return;

  await prisma.applicationNote.create({
    data: {
      applicationId,
      adminId: session.admin.id,
      note,
    },
  });

  await logAdminAction({
    adminId: session.admin.id,
    action: "APPLICATION_NOTE_ADDED",
    entityType: "CareerApplication",
    entityId: applicationId,
  });

  revalidatePath("/admin/applications");
}

export async function updateEnquiryStatusAction(formData: FormData): Promise<void> {
  const session = await requireAdminSession();
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "") as EnquiryStatus;
  const internalNotes = String(formData.get("internalNotes") || "").trim() || null;
  if (!id || !status) return;

  await prisma.contactEnquiry.update({
    where: { id },
    data: { status, isRead: true, internalNotes },
  });

  await logAdminAction({
    adminId: session.admin.id,
    action: "ENQUIRY_UPDATED",
    entityType: "ContactEnquiry",
    entityId: id,
    metadata: { status },
  });

  revalidatePath("/admin/enquiries");
  revalidatePath("/admin");
}

export async function updateQuoteStatusAction(formData: FormData): Promise<void> {
  const session = await requireAdminSession();
  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "") as EnquiryStatus;
  const internalNotes = String(formData.get("internalNotes") || "").trim() || null;
  if (!id || !status) return;

  await prisma.quoteRequest.update({
    where: { id },
    data: { status, isRead: true, internalNotes },
  });

  await logAdminAction({
    adminId: session.admin.id,
    action: "QUOTE_UPDATED",
    entityType: "QuoteRequest",
    entityId: id,
    metadata: { status },
  });

  revalidatePath("/admin/quotes");
  revalidatePath("/admin");
}

export async function uploadMediaAssetAction(
  _prev: ActionResponse | null,
  formData: FormData
): Promise<ActionResponse> {
  const session = await requireAdminSession();
  const rate = await checkRateLimit(`media-upload:${session.admin.id}`, 30, 10 * 60 * 1000);
  if (!rate.allowed) {
    return { success: false, message: "Upload rate limit reached. Please wait a few minutes." };
  }
  const file = formData.get("file") as File | null;
  const category = String(formData.get("category") || "general");
  const altText = String(formData.get("altText") || "").trim() || null;

  if (!file || file.size === 0) {
    return { success: false, message: "Please select an image file to upload." };
  }

  try {
    const stored = await saveMediaAssetFile(file, category);
    const asset = await prisma.mediaAsset.create({
      data: {
        filename: stored.filename,
        storageKey: stored.storageKey,
        url: stored.url,
        mimeType: stored.mimeType,
        size: stored.size,
        category,
        altText,
      },
    });

    await logAdminAction({
      adminId: session.admin.id,
      action: "MEDIA_UPLOADED",
      entityType: "MediaAsset",
      entityId: asset.id,
      metadata: { filename: asset.filename, category },
    });

    revalidatePath("/admin/media");
    return { success: true, message: `Uploaded ${asset.filename} successfully.` };
  } catch (err) {
    return { success: false, message: (err as Error).message };
  }
}

export async function deleteMediaAssetAction(formData: FormData): Promise<void> {
  const session = await requireAdminSession();
  const id = String(formData.get("id") || "");
  if (!id) return;

  const asset = await prisma.mediaAsset.findUnique({ where: { id } });
  if (!asset) return;

  await deleteStoredFile(asset.storageKey);
  await prisma.mediaAsset.delete({ where: { id } });

  await logAdminAction({
    adminId: session.admin.id,
    action: "MEDIA_DELETED",
    entityType: "MediaAsset",
    entityId: id,
    metadata: { filename: asset.filename },
  });

  revalidatePath("/admin/media");
}

export async function uploadBlogCoverImageAction(
  formData: FormData
): Promise<{ success: boolean; message: string; url?: string }> {
  const session = await requireAdminSession();
  const rate = await checkRateLimit(`media-upload:${session.admin.id}`, 30, 10 * 60 * 1000);
  if (!rate.allowed) {
    return { success: false, message: "Upload rate limit reached. Please wait a few minutes." };
  }
  const file = formData.get("file") as File | null;
  if (!file || file.size === 0) {
    return { success: false, message: "Please select an image file." };
  }

  try {
    const stored = await saveMediaAssetFile(file, "blogs");
    const asset = await prisma.mediaAsset.create({
      data: {
        filename: stored.filename,
        storageKey: stored.storageKey,
        url: stored.url,
        mimeType: stored.mimeType,
        size: stored.size,
        category: "blogs",
        altText: stored.filename,
      },
    });

    await logAdminAction({
      adminId: session.admin.id,
      action: "MEDIA_UPLOADED",
      entityType: "MediaAsset",
      entityId: asset.id,
      metadata: { filename: asset.filename, category: "blogs" },
    });

    revalidatePath("/admin/media");
    return { success: true, message: "Image uploaded.", url: asset.url };
  } catch (err) {
    return { success: false, message: (err as Error).message };
  }
}
