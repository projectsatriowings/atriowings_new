"use client";

import { useActionState, useState } from "react";
import {
  submitContactAction,
  submitQuoteAction,
  type PublicFormResult,
} from "@/app/actions/public-forms";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";

export default function ContactFormsClient({
  initialTab = "contact",
  initialService = "",
  services,
}: {
  initialTab?: string;
  initialService?: string;
  services: string[];
}) {
  const [tab, setTab] = useState<"contact" | "quote">(
    initialTab === "quote" ? "quote" : "contact"
  );

  const [contactState, contactAction, contactPending] = useActionState<
    PublicFormResult | null,
    FormData
  >(submitContactAction, null);

  const [quoteState, quoteAction, quotePending] = useActionState<
    PublicFormResult | null,
    FormData
  >(submitQuoteAction, null);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-md space-y-6">
      <div className="inline-flex rounded-xl bg-slate-100 p-1">
        <button
          type="button"
          onClick={() => setTab("contact")}
          className={`rounded-lg px-5 py-2 text-sm font-bold transition cursor-pointer ${
            tab === "contact"
              ? "bg-white text-[#091e3e] shadow-sm"
              : "text-slate-600 hover:text-[#091e3e]"
          }`}
        >
          General Enquiry
        </button>
        <button
          type="button"
          onClick={() => setTab("quote")}
          className={`rounded-lg px-5 py-2 text-sm font-bold transition cursor-pointer ${
            tab === "quote"
              ? "bg-white text-[#091e3e] shadow-sm"
              : "text-slate-600 hover:text-[#091e3e]"
          }`}
        >
          Request a Quote
        </button>
      </div>

      {tab === "contact" ? (
        <form action={contactAction} className="space-y-4">
          {contactState && (
            <div
              role="alert"
              className={`flex items-start gap-2.5 rounded-xl px-4 py-3 text-sm ${
                contactState.success
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}
            >
              {contactState.success ? (
                <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
              )}
              <span>{contactState.message}</span>
            </div>
          )}

          <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
              <input name="name" required className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
              <input name="email" type="email" required className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
              <input name="phone" required className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Company Name</label>
              <input name="companyName" className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Subject *</label>
            <input name="subject" required className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Message *</label>
            <textarea name="message" rows={4} required className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
          </div>

          <button
            type="submit"
            disabled={contactPending}
            className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-6 py-3 text-sm font-bold text-white hover:bg-[#0487b6] disabled:opacity-60 cursor-pointer"
          >
            {contactPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {contactPending ? "Sending..." : "Send Message"}
          </button>
        </form>
      ) : (
        <form action={quoteAction} className="space-y-4">
          {quoteState && (
            <div
              role="alert"
              className={`flex items-start gap-2.5 rounded-xl px-4 py-3 text-sm ${
                quoteState.success
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}
            >
              {quoteState.success ? (
                <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />
              ) : (
                <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
              )}
              <span>{quoteState.message}</span>
            </div>
          )}

          <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
              <input name="name" required className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
              <input name="email" type="email" required className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
              <input name="phone" className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Company Name</label>
              <input name="companyName" className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Service Needed *</label>
              <select
                name="service"
                defaultValue={initialService || services[0] || "Web Development"}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              >
                {services.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Estimated Timeline</label>
              <input name="timeline" placeholder="e.g. 4-6 Weeks" className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Project Requirements *</label>
            <textarea
              name="message"
              rows={4}
              required
              placeholder="Share your project goals, features, and any reference links..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={quotePending}
            className="inline-flex items-center gap-2 rounded-xl bg-[#091e3e] px-6 py-3 text-sm font-bold text-white hover:bg-[#06a3da] disabled:opacity-60 cursor-pointer"
          >
            {quotePending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            {quotePending ? "Submitting..." : "Submit Quote Request"}
          </button>
        </form>
      )}
    </div>
  );
}
