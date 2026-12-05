import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_INITIAL_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_INITIAL_PASSWORD;
  const name = process.env.ADMIN_INITIAL_NAME?.trim() || "Super Admin";
  const forceUpdate = process.argv.includes("--force");

  if (!email || !password) {
    console.error(
      "Error: ADMIN_INITIAL_EMAIL and ADMIN_INITIAL_PASSWORD must be set in the environment."
    );
    process.exit(1);
  }

  if (password.length < 10) {
    console.error("Error: ADMIN_INITIAL_PASSWORD must be at least 10 characters.");
    process.exit(1);
  }

  const existing = await prisma.adminUser.findUnique({ where: { email } });
  if (existing && !forceUpdate) {
    console.log(
      `Super Admin account already exists for ${email}. Pass --force to rotate credentials.`
    );
    return;
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const admin = existing
    ? await prisma.adminUser.update({
        where: { email },
        data: { name, passwordHash, isActive: true },
      })
    : await prisma.adminUser.create({
        data: { email, name, passwordHash, isActive: true },
      });

  await prisma.auditLog.create({
    data: {
      adminId: admin.id,
      action: existing ? "ADMIN_CREDENTIALS_ROTATED" : "ADMIN_PROVISIONED",
      entityType: "AdminUser",
      entityId: admin.id,
      metadata: { email: admin.email },
    },
  });

  console.log(`Super Admin provisioned successfully for ${admin.email}`);
}

main()
  .catch((err) => {
    console.error("Failed to provision Super Admin:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
