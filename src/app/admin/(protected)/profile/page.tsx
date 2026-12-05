import { requireAdminSession } from "@/lib/auth";
import AdminProfileForm from "@/components/admin/AdminProfileForm";

export const dynamic = "force-dynamic";

export default async function AdminProfilePage() {
  const session = await requireAdminSession();

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-[#091e3e]">Admin Profile</h1>
        <p className="mt-1 text-sm text-slate-500">
          Update your Super Admin display name or rotate your password.
        </p>
      </div>

      <AdminProfileForm
        initialName={session.admin.name}
        email={session.admin.email}
        lastLoginAt={session.admin.lastLoginAt?.toISOString() ?? null}
      />
    </div>
  );
}
