"use client";

import { useActionState } from "react";
import { updateAdminProfileAction, type ActionResponse } from "@/app/actions/admin-cms";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export default function AdminProfileForm({
  initialName,
  email,
  lastLoginAt,
}: {
  initialName: string;
  email: string;
  lastLoginAt: string | null;
}) {
  const [state, action, isPending] = useActionState<ActionResponse | null, FormData>(
    updateAdminProfileAction,
    null
  );

  return (
    <form
      action={action}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5"
    >
      {state && (
        <div
          className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm ${
            state.success
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : "bg-red-50 text-red-700 border border-red-200"
          }`}
        >
          {state.success ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{state.message}</span>
        </div>
      )}

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-1">
          Email Address
        </label>
        <input
          type="email"
          value={email}
          disabled
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-500"
        />
        {lastLoginAt && (
          <p className="mt-1 text-xs text-slate-400" suppressHydrationWarning>
            Last login: {new Date(lastLoginAt).toLocaleString("en-IN", { timeZone: "UTC" })}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-1">
          Display Name
        </label>
        <input
          id="name"
          name="name"
          defaultValue={initialName}
          required
          className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/20"
        />
      </div>

      <div className="border-t border-slate-100 pt-5 space-y-4">
        <h2 className="text-sm font-bold text-[#091e3e]">Change Password (Optional)</h2>
        <div>
          <label htmlFor="currentPassword" className="block text-xs font-semibold text-slate-600 mb-1">
            Current Password
          </label>
          <input
            id="currentPassword"
            name="currentPassword"
            type="password"
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/20"
          />
        </div>
        <div>
          <label htmlFor="newPassword" className="block text-xs font-semibold text-slate-600 mb-1">
            New Password (min 10 characters)
          </label>
          <input
            id="newPassword"
            name="newPassword"
            type="password"
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/20"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0487b6] disabled:opacity-60 cursor-pointer"
      >
        {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
        Save Profile
      </button>
    </form>
  );
}
