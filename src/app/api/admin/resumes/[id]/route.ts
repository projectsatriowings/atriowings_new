import { NextRequest, NextResponse } from "next/server";
import { verifyAdminApiAuth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { readPrivateFile } from "@/lib/storage";
import { logAdminAction } from "@/lib/audit";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await verifyAdminApiAuth();
    const { id } = await context.params;

    const application = await prisma.careerApplication.findUnique({
      where: { id },
      select: {
        id: true,
        fullName: true,
        resumeKey: true,
        resumeFilename: true,
        resumeMimeType: true,
      },
    });

    if (!application) {
      return NextResponse.json({ error: "Application not found" }, { status: 404 });
    }

    const buffer = await readPrivateFile(application.resumeKey);

    await logAdminAction({
      adminId: session.admin.id,
      action: "RESUME_DOWNLOADED",
      entityType: "CareerApplication",
      entityId: application.id,
      metadata: { filename: application.resumeFilename },
    });

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": application.resumeMimeType || "application/octet-stream",
        "Content-Disposition": `attachment; filename="${application.resumeFilename.replace(/"/g, "")}"`,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    if ((err as Error).message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.json({ error: "Resume file not found" }, { status: 404 });
  }
}
