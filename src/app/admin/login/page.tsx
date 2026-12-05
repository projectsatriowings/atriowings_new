import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import AdminLoginForm from "@/components/admin/AdminLoginForm";

export const metadata = {
  title: "Super Admin Login | Atriowings Technologies",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect("/admin");
  }

  return (
    <div className="min-h-screen bg-[#091e3e] relative flex items-center justify-center p-4 overflow-hidden">
      {/* Ambient subtle gradient lighting */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-[#06a3da]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#34ad54]/15 blur-3xl" />

      <div className="relative z-10 w-full max-w-md rounded-2xl border border-white/15 bg-white/95 backdrop-blur-xl p-8 shadow-2xl">
        <div className="mb-8 flex flex-col items-center text-center">
          <img
            src="/img/brand-logo.png"
            alt="Atriowings Technologies"
            className="h-12 w-auto object-contain mb-4"
          />
          <span className="inline-flex items-center rounded-full bg-[#eef9ff] px-3 py-1 text-xs font-semibold text-[#06a3da] border border-[#06a3da]/20 mb-2">
            Super Admin Portal
          </span>
          <h1 className="text-2xl font-bold text-[#091e3e]">
            Sign in to Management Console
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Authorized Atriowings Technologies administrators only.
          </p>
        </div>

        <AdminLoginForm />
      </div>
    </div>
  );
}
