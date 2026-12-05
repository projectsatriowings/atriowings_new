"use client";

import { useActionState, useState } from "react";
import { upsertClientAction, deleteClientAction, type ActionResponse } from "@/app/actions/admin-cms";
import { Plus, Trash2, CheckCircle2, AlertCircle, X } from "lucide-react";

interface ClientItem {
  id: string;
  name: string;
  logoUrl: string;
  websiteUrl: string | null;
  displayOrder: number;
  isPublished: boolean;
}

export default function ClientsManager({ clients }: { clients: ClientItem[] }) {
  const [creating, setCreating] = useState(false);
  const [state, action, isPending] = useActionState<ActionResponse | null, FormData>(
    upsertClientAction,
    null
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#091e3e]">Clients Management</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage client logos shown in the homepage and portfolio marquee.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreating(!creating)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#0487b6] cursor-pointer"
        >
          {creating ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          {creating ? "Close" : "Add Client"}
        </button>
      </div>

      {creating && (
        <form action={action} className="rounded-2xl border border-[#06a3da]/30 bg-white p-6 shadow-md space-y-4">
          {state && (
            <div className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm ${state.success ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
              {state.success ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
              <span>{state.message}</span>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input name="name" placeholder="Client Name" required className="rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            <input name="logoUrl" placeholder="/img/vendor/..." required className="rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            <input name="websiteUrl" placeholder="Website URL (optional)" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" />
            <input name="displayOrder" type="number" defaultValue={clients.length + 1} className="rounded-xl border border-slate-200 px-3 py-2 text-sm" />
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <input type="checkbox" name="isPublished" defaultChecked className="h-4 w-4" />
              Published
            </label>
            <button type="submit" disabled={isPending} className="rounded-xl bg-[#06a3da] px-5 py-2 text-sm font-bold text-white cursor-pointer">
              {isPending ? "Saving..." : "Add Client"}
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {clients.map((c) => (
          <div key={c.id} className="rounded-2xl border border-slate-200 bg-white p-4 flex flex-col items-center justify-between gap-3 shadow-sm">
            <img src={c.logoUrl} alt={c.name} className="h-14 w-auto object-contain" />
            <div className="text-center">
              <p className="text-xs font-bold text-[#091e3e]">{c.name}</p>
              <p className="text-[11px] text-slate-400">Order #{c.displayOrder}</p>
            </div>
            <form action={deleteClientAction}>
              <input type="hidden" name="id" value={c.id} />
              <button type="submit" className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer">
                <Trash2 className="h-3 w-3" /> Remove
              </button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
