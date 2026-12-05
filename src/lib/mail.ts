import nodemailer from "nodemailer";

interface EmailPayload {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}

function getTransporter() {
  const host = process.env.EMAIL_HOST;
  const port = Number(process.env.EMAIL_PORT || "587");
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASSWORD;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

export async function sendNotificationEmail(payload: EmailPayload): Promise<boolean> {
  const transporter = getTransporter();
  if (!transporter) {
    console.info("[Email] SMTP not configured; skipping notification:", payload.subject);
    return false;
  }

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || "Atriowings Technologies <info@atriowings.in>",
      to: payload.to,
      replyTo: payload.replyTo,
      subject: payload.subject,
      html: payload.html,
      text: payload.text,
    });
    return true;
  } catch (err) {
    console.error("[Email] Failed to send notification:", (err as Error).message);
    return false;
  }
}

export function getAdminNotificationRecipient(): string {
  return process.env.ADMIN_NOTIFICATION_EMAIL || "info@atriowings.in";
}
