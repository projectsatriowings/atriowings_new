"use client";

import { useActionState } from "react";
import { updateSiteSettingsAction, type ActionResponse } from "@/app/actions/admin-cms";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface SettingsData {
  companyName: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  workingHours: string;
  twitterUrl: string | null;
  facebookUrl: string | null;
  linkedinUrl: string | null;
  instagramUrl: string | null;
  footerDescription: string;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
  defaultOgImage: string | null;
}

export default function SiteSettingsForm({
  settings,
  mode = "general",
}: {
  settings: SettingsData;
  mode?: "general" | "seo";
}) {
  const [state, action, isPending] = useActionState<ActionResponse | null, FormData>(
    updateSiteSettingsAction,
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
          {state.success ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
          <span>{state.message}</span>
        </div>
      )}

      {/* Keep hidden fields for the other tab so one form saves cleanly */}
      {mode === "seo" ? (
        <>
          <input type="hidden" name="companyName" value={settings.companyName} />
          <input type="hidden" name="tagline" value={settings.tagline} />
          <input type="hidden" name="email" value={settings.email} />
          <input type="hidden" name="phone" value={settings.phone} />
          <input type="hidden" name="address" value={settings.address} />
          <input type="hidden" name="workingHours" value={settings.workingHours} />
          <input type="hidden" name="twitterUrl" value={settings.twitterUrl || ""} />
          <input type="hidden" name="facebookUrl" value={settings.facebookUrl || ""} />
          <input type="hidden" name="linkedinUrl" value={settings.linkedinUrl || ""} />
          <input type="hidden" name="instagramUrl" value={settings.instagramUrl || ""} />
          <input type="hidden" name="footerDescription" value={settings.footerDescription} />

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Default SEO Title
            </label>
            <input
              name="defaultSeoTitle"
              defaultValue={settings.defaultSeoTitle}
              required
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Default Meta Description
            </label>
            <textarea
              name="defaultSeoDescription"
              rows={3}
              defaultValue={settings.defaultSeoDescription}
              required
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Default Open Graph Image URL
            </label>
            <input
              name="defaultOgImage"
              defaultValue={settings.defaultOgImage || "/img/og-image.png"}
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none"
            />
          </div>
        </>
      ) : (
        <>
          <input type="hidden" name="defaultSeoTitle" value={settings.defaultSeoTitle} />
          <input type="hidden" name="defaultSeoDescription" value={settings.defaultSeoDescription} />
          <input type="hidden" name="defaultOgImage" value={settings.defaultOgImage || ""} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Company Name
              </label>
              <input
                name="companyName"
                defaultValue={settings.companyName}
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Tagline
              </label>
              <input
                name="tagline"
                defaultValue={settings.tagline}
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Contact Email
              </label>
              <input
                name="email"
                type="email"
                defaultValue={settings.email}
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">
                Phone Number
              </label>
              <input
                name="phone"
                defaultValue={settings.phone}
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Office Address
            </label>
            <textarea
              name="address"
              rows={2}
              defaultValue={settings.address}
              required
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Working Hours
            </label>
            <input
              name="workingHours"
              defaultValue={settings.workingHours}
              required
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Footer Description
            </label>
            <textarea
              name="footerDescription"
              rows={3}
              defaultValue={settings.footerDescription}
              required
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">X / Twitter URL</label>
              <input
                name="twitterUrl"
                defaultValue={settings.twitterUrl || ""}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Facebook URL</label>
              <input
                name="facebookUrl"
                defaultValue={settings.facebookUrl || ""}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">LinkedIn URL</label>
              <input
                name="linkedinUrl"
                defaultValue={settings.linkedinUrl || ""}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Instagram URL</label>
              <input
                name="instagramUrl"
                defaultValue={settings.instagramUrl || ""}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
          </div>
        </>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0487b6] disabled:opacity-60 cursor-pointer"
      >
        {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
        Save Changes
      </button>
    </form>
  );
}
