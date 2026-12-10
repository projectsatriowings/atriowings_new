"use server";

import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import {
  careerApplicationSchema,
  contactEnquirySchema,
  quoteRequestSchema,
} from "@/lib/validations";
import { checkRateLimit } from "@/lib/rate-limit";
import { savePrivateResume } from "@/lib/storage";
import { getAdminNotificationRecipient, sendNotificationEmail } from "@/lib/mail";

export interface PublicFormResult {
  success: boolean;
  message: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function getClientIp() {
  const hdrs = await headers();
  return (
    hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    hdrs.get("x-real-ip") ??
    "unknown"
  );
}

export async function submitContactAction(
  _prev: PublicFormResult | null,
  formData: FormData
): Promise<PublicFormResult> {
  // Honeypot check
  if (String(formData.get("website") || "").trim() !== "") {
    return { success: true, message: "Thank you for reaching out." };
  }

  const ip = await getClientIp();
  const rate = await checkRateLimit(`contact:${ip}`, 5, 10 * 60 * 1000);
  if (!rate.allowed) {
    return {
      success: false,
      message: "Too many submissions. Please wait a few minutes and try again.",
    };
  }

  const parsed = contactEnquirySchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    companyName: formData.get("companyName") || "",
    subject: formData.get("subject"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Please check all required fields.",
    };
  }

  const enquiry = await prisma.contactEnquiry.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      companyName: parsed.data.companyName || null,
      subject: parsed.data.subject,
      message: parsed.data.message,
    },
  });

  await Promise.allSettled([
    sendNotificationEmail({
      to: getAdminNotificationRecipient(),
      replyTo: enquiry.email,
      subject: `New Contact Enquiry: ${enquiry.subject}`,
      text: [
        `From: ${enquiry.name} (${enquiry.email}, ${enquiry.phone})`,
        enquiry.companyName ? `Company: ${enquiry.companyName}` : null,
        `Subject: ${enquiry.subject}`,
        "",
        enquiry.message,
      ]
        .filter((line) => line !== null)
        .join("\n"),
      html: `<p><strong>From:</strong> ${escapeHtml(enquiry.name)} (${escapeHtml(enquiry.email)}, ${escapeHtml(enquiry.phone)})</p>${
        enquiry.companyName
          ? `<p><strong>Company:</strong> ${escapeHtml(enquiry.companyName)}</p>`
          : ""
      }<p><strong>Subject:</strong> ${escapeHtml(enquiry.subject)}</p><p>${escapeHtml(enquiry.message).replace(/\n/g, "<br/>")}</p>`,
    }),
    sendNotificationEmail({
      to: enquiry.email,
      subject: "We received your message — Atriowings Technologies",
      text: `Hi ${enquiry.name},\n\nThank you for contacting Atriowings Technologies regarding "${enquiry.subject}". Our team will review your message and get back to you shortly.\n\nBest regards,\nAtriowings Technologies\n+91 8825948859 | info@atriowings.in`,
      html: `<p>Hi ${escapeHtml(enquiry.name)},</p><p>Thank you for contacting <strong>Atriowings Technologies</strong> regarding <em>${escapeHtml(enquiry.subject)}</em>. Our team has received your message and will get back to you shortly.</p><p>Best regards,<br/>Atriowings Technologies<br/>+91 8825948859 | info@atriowings.in</p>`,
    }),
  ]);

  return {
    success: true,
    message: "Thank you! Your message has been received. Our team will contact you shortly.",
  };
}

export async function submitQuoteAction(
  _prev: PublicFormResult | null,
  formData: FormData
): Promise<PublicFormResult> {
  if (String(formData.get("website") || "").trim() !== "") {
    return { success: true, message: "Thank you for your request." };
  }

  const ip = await getClientIp();
  const rate = await checkRateLimit(`quote:${ip}`, 5, 10 * 60 * 1000);
  if (!rate.allowed) {
    return {
      success: false,
      message: "Too many submissions. Please wait a few minutes and try again.",
    };
  }

  const parsed = quoteRequestSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") || "",
    companyName: formData.get("companyName") || "",
    service: formData.get("service"),
    budget: formData.get("budget") || "",
    timeline: formData.get("timeline") || "",
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Please check all required fields.",
    };
  }

  const quote = await prisma.quoteRequest.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      companyName: parsed.data.companyName || null,
      service: parsed.data.service,
      budget: parsed.data.budget || null,
      timeline: parsed.data.timeline || null,
      message: parsed.data.message,
    },
  });

  await Promise.allSettled([
    sendNotificationEmail({
      to: getAdminNotificationRecipient(),
      replyTo: quote.email,
      subject: `New Quote Request: ${quote.service}`,
      text: [
        `From: ${quote.name} (${quote.email}${quote.phone ? `, ${quote.phone}` : ""})`,
        quote.companyName ? `Company: ${quote.companyName}` : null,
        `Service: ${quote.service}`,
        quote.timeline ? `Timeline: ${quote.timeline}` : null,
        quote.budget ? `Budget: ${quote.budget}` : null,
        "",
        quote.message,
      ]
        .filter((line) => line !== null)
        .join("\n"),
      html: `<p><strong>From:</strong> ${escapeHtml(quote.name)} (${escapeHtml(quote.email)}${
        quote.phone ? `, ${escapeHtml(quote.phone)}` : ""
      })</p>${
        quote.companyName
          ? `<p><strong>Company:</strong> ${escapeHtml(quote.companyName)}</p>`
          : ""
      }<p><strong>Service:</strong> ${escapeHtml(quote.service)}</p>${
        quote.timeline
          ? `<p><strong>Estimated Timeline:</strong> ${escapeHtml(quote.timeline)}</p>`
          : ""
      }${
        quote.budget
          ? `<p><strong>Budget:</strong> ${escapeHtml(quote.budget)}</p>`
          : ""
      }<p><strong>Requirements:</strong><br/>${escapeHtml(quote.message).replace(/\n/g, "<br/>")}</p>`,
    }),
    sendNotificationEmail({
      to: quote.email,
      subject: `Quote Request Received (${quote.service}) — Atriowings Technologies`,
      text: `Hi ${quote.name},\n\nThank you for requesting a quotation for ${quote.service} from Atriowings Technologies. Our team is reviewing your requirements and will reach out with next steps.\n\nBest regards,\nAtriowings Technologies\n+91 8825948859 | info@atriowings.in`,
      html: `<p>Hi ${escapeHtml(quote.name)},</p><p>Thank you for requesting a quotation for <strong>${escapeHtml(quote.service)}</strong> from <strong>Atriowings Technologies</strong>. Our team is reviewing your requirements and will reach out shortly.</p><p>Best regards,<br/>Atriowings Technologies<br/>+91 8825948859 | info@atriowings.in</p>`,
    }),
  ]);

  return {
    success: true,
    message: "Your quotation request has been submitted! We will prepare a tailored proposal.",
  };
}

export async function submitCareerApplicationAction(
  _prev: PublicFormResult | null,
  formData: FormData
): Promise<PublicFormResult> {
  if (String(formData.get("website") || "").trim() !== "") {
    return { success: true, message: "Application submitted." };
  }

  const ip = await getClientIp();
  const rate = await checkRateLimit(`career:${ip}`, 5, 15 * 60 * 1000);
  if (!rate.allowed) {
    return {
      success: false,
      message: "Too many application submissions. Please try again later.",
    };
  }

  const parsed = careerApplicationSchema.safeParse({
    jobId: formData.get("jobId"),
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    experience: formData.get("experience"),
    linkedinUrl: formData.get("linkedinUrl") || "",
    portfolioUrl: formData.get("portfolioUrl") || "",
    coverLetter: formData.get("coverLetter"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Please check all required fields.",
    };
  }

  const job = await prisma.jobOpening.findUnique({
    where: { id: parsed.data.jobId },
  });
  if (
    !job ||
    !job.isPublished ||
    (job.closingDate && job.closingDate < new Date())
  ) {
    return { success: false, message: "Selected job opening is no longer accepting applications." };
  }

  const resumeFile = formData.get("resume") as File | null;
  if (!resumeFile || resumeFile.size === 0) {
    return { success: false, message: "Please attach your resume (PDF, DOC, or DOCX)." };
  }

  let storedResume;
  try {
    storedResume = await savePrivateResume(resumeFile);
  } catch (err) {
    return { success: false, message: (err as Error).message };
  }

  await prisma.careerApplication.create({
    data: {
      jobId: job.id,
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      experience: parsed.data.experience,
      linkedinUrl: parsed.data.linkedinUrl || null,
      portfolioUrl: parsed.data.portfolioUrl || null,
      coverLetter: parsed.data.coverLetter,
      resumeKey: storedResume.storageKey,
      resumeFilename: storedResume.filename,
      resumeMimeType: storedResume.mimeType,
      resumeSize: storedResume.size,
    },
  });

  await Promise.allSettled([
    sendNotificationEmail({
      to: getAdminNotificationRecipient(),
      replyTo: parsed.data.email,
      subject: `New Career Application: ${job.title} — ${parsed.data.fullName}`,
      text: `Applicant: ${parsed.data.fullName} (${parsed.data.email}, ${parsed.data.phone})\nRole: ${job.title}\nExperience: ${parsed.data.experience}`,
      html: `<p><strong>Applicant:</strong> ${escapeHtml(parsed.data.fullName)} (${escapeHtml(parsed.data.email)}, ${escapeHtml(parsed.data.phone)})</p><p><strong>Role:</strong> ${escapeHtml(job.title)}</p><p><strong>Experience:</strong> ${escapeHtml(parsed.data.experience)}</p>`,
    }),
    sendNotificationEmail({
      to: parsed.data.email,
      subject: `Application Received: ${job.title} — Atriowings Technologies`,
      text: `Hi ${parsed.data.fullName},\n\nThank you for applying for the ${job.title} position at Atriowings Technologies. We have received your application and resume, and our hiring team will review your profile shortly.\n\nBest regards,\nAtriowings Technologies Careers`,
      html: `<p>Hi ${escapeHtml(parsed.data.fullName)},</p><p>Thank you for applying for the <strong>${escapeHtml(job.title)}</strong> position at <strong>Atriowings Technologies</strong>. We have received your application and resume, and our hiring team will review your profile shortly.</p><p>Best regards,<br/>Atriowings Technologies Careers</p>`,
    }),
  ]);

  return {
    success: true,
    message: `Thank you, ${parsed.data.fullName}! Your application for ${job.title} has been submitted.`,
  };
}
