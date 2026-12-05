"use server";

import bcrypt from "bcryptjs";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { adminLoginSchema } from "@/lib/validations";
import {
  createAdminSession,
  destroyAdminSession,
  getAdminSession,
} from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { logAdminAction } from "@/lib/audit";

export interface AuthActionResult {
  success: boolean;
  message: string;
}

export async function adminLoginAction(
  _prevState: AuthActionResult | null,
  formData: FormData
): Promise<AuthActionResult> {
  const hdrs = await headers();
  const ip =
    hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    hdrs.get("x-real-ip") ??
    "unknown";

  const rate = await checkRateLimit(`admin-login:${ip}`, 8, 15 * 60 * 1000, {
    failClosedOnRedisError: true,
  });
  if (!rate.allowed) {
    return {
      success: false,
      message: `Too many login attempts. Please try again in ${Math.ceil(rate.retryAfterSeconds / 60)} minute(s).`,
    };
  }

  const parsed = adminLoginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Invalid credentials format.",
    };
  }

  const email = parsed.data.email.toLowerCase();
  const admin = await prisma.adminUser.findUnique({
    where: { email },
  });

  if (!admin || !admin.isActive) {
    return { success: false, message: "Invalid email or password." };
  }

  const valid = await bcrypt.compare(parsed.data.password, admin.passwordHash);
  if (!valid) {
    await logAdminAction({
      adminId: admin.id,
      action: "ADMIN_LOGIN_FAILED",
      entityType: "AdminUser",
      entityId: admin.id,
      metadata: { ip },
    });
    return { success: false, message: "Invalid email or password." };
  }

  await createAdminSession(admin.id);
  await logAdminAction({
    adminId: admin.id,
    action: "ADMIN_LOGIN_SUCCESS",
    entityType: "AdminUser",
    entityId: admin.id,
    metadata: { ip },
  });

  redirect("/admin");
}

export async function adminLogoutAction() {
  const session = await getAdminSession();
  if (session) {
    await logAdminAction({
      adminId: session.admin.id,
      action: "ADMIN_LOGOUT",
      entityType: "AdminUser",
      entityId: session.admin.id,
    });
  }
  await destroyAdminSession();
  redirect("/admin/login");
}
