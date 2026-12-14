"use client";

import { useActionState, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  submitContactAction,
  submitQuoteAction,
  type PublicFormResult,
} from "@/app/actions/public-forms";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";

function sanitizeIndianPhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  return digits.replace(/^[0-5]+/, "").slice(0, 10);
}

export default function ContactFormsClient({
  initialTab,
  initialService,
  services,
}: {
  initialTab?: string;
  initialService?: string;
  services: string[];
}) {
  const searchParams = useSearchParams();
  const resolvedTab = initialTab ?? searchParams.get("tab") ?? "contact";
  const resolvedService = initialService ?? searchParams.get("service") ?? "";

  const [tab, setTab] = useState<"contact" | "quote">(
    resolvedTab === "quote" ? "quote" : "contact"
  );

  // Contact controlled fields
  const [cName, setCName] = useState("");
  const [cEmail, setCEmail] = useState("");
  const [cPhone, setCPhone] = useState("");

  // Quote controlled fields
  const [qName, setQName] = useState("");
  const [qEmail, setQEmail] = useState("");
  const [qPhone, setQPhone] = useState("");

  const [contactState, contactAction, contactPending] = useActionState<
    PublicFormResult | null,
    FormData
  >(submitContactAction, null);

  const [quoteState, quoteAction, quotePending] = useActionState<
    PublicFormResult | null,
    FormData
  >(submitQuoteAction, null);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const phoneRegex = /^[6-9]\d{9}$/;

  const cPhoneErr =
    cPhone.length > 0 && !phoneRegex.test(cPhone)
      ? "Please enter a valid 10-digit mobile number."
      : null;
  const cEmailErr =
    cEmail.length > 0 && !emailRegex.test(cEmail.trim())
      ? "Enter a valid email address (e.g. name@domain.com)."
      : null;

  const qPhoneErr =
    qPhone.length > 0 && !phoneRegex.test(qPhone)
      ? "Please enter a valid 10-digit mobile number."
      : null;
  const qEmailErr =
    qEmail.length > 0 && !emailRegex.test(qEmail.trim())
      ? "Enter a valid email address (e.g. name@domain.com)."
      : null;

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
              <label htmlFor="c-name" className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name *
              </label>
              <input
                id="c-name"
                name="name"
                value={cName}
                onChange={(e) => setCName(e.target.value.replace(/[^a-zA-Z\s.'-]/g, ""))}
                minLength={2}
                maxLength={120}
                required
                placeholder="Your full name"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
              />
            </div>

            <div>
              <label htmlFor="c-email" className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address *
              </label>
              <input
                id="c-email"
                name="email"
                type="email"
                value={cEmail}
                onChange={(e) => setCEmail(e.target.value)}
                pattern="^[^\s@]+@[^\s@]+\.[^\s@]{2,}$"
                required
                placeholder="you@company.com"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
              />
              {cEmailErr && <p className="mt-1 text-[11px] text-red-600">{cEmailErr}</p>}
            </div>

            <div>
              <label htmlFor="c-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                Phone Number *
              </label>
              <input
                id="c-phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                value={cPhone}
                onChange={(e) => setCPhone(sanitizeIndianPhoneInput(e.target.value))}
                maxLength={10}
                pattern="^[6-9][0-9]{9}$"
                title="Please enter a valid 10-digit mobile number."
                required
                placeholder="9876543210"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
              />
              {cPhoneErr && <p className="mt-1 text-[11px] text-red-600">{cPhoneErr}</p>}
            </div>

            <div>
              <label htmlFor="c-company" className="block text-xs font-semibold text-slate-700 mb-1">
                Company Name
              </label>
              <input
                id="c-company"
                name="companyName"
                maxLength={150}
                placeholder="Optional"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
              />
            </div>
          </div>

          <div>
            <label htmlFor="c-subject" className="block text-xs font-semibold text-slate-700 mb-1">
              Subject *
            </label>
            <input
              id="c-subject"
              name="subject"
              minLength={3}
              maxLength={200}
              required
              placeholder="How can we help?"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
            />
          </div>

          <div>
            <label htmlFor="c-message" className="block text-xs font-semibold text-slate-700 mb-1">
              Message * (min 10 characters)
            </label>
            <textarea
              id="c-message"
              name="message"
              rows={4}
              minLength={10}
              maxLength={4000}
              required
              placeholder="Tell us about your enquiry..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
            />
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
              <label htmlFor="q-name" className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name *
              </label>
              <input
                id="q-name"
                name="name"
                value={qName}
                onChange={(e) => setQName(e.target.value.replace(/[^a-zA-Z\s.'-]/g, ""))}
                minLength={2}
                maxLength={120}
                required
                placeholder="Your full name"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
              />
            </div>

            <div>
              <label htmlFor="q-email" className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address *
              </label>
              <input
                id="q-email"
                name="email"
                type="email"
                value={qEmail}
                onChange={(e) => setQEmail(e.target.value)}
                pattern="^[^\s@]+@[^\s@]+\.[^\s@]{2,}$"
                required
                placeholder="you@company.com"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
              />
              {qEmailErr && <p className="mt-1 text-[11px] text-red-600">{qEmailErr}</p>}
            </div>

            <div>
              <label htmlFor="q-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                Phone Number
              </label>
              <input
                id="q-phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                value={qPhone}
                onChange={(e) => setQPhone(sanitizeIndianPhoneInput(e.target.value))}
                maxLength={10}
                pattern="^$|^[6-9][0-9]{9}$"
                title="Please enter a valid 10-digit mobile number."
                placeholder="9876543210"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
              />
              {qPhoneErr && <p className="mt-1 text-[11px] text-red-600">{qPhoneErr}</p>}
            </div>

            <div>
              <label htmlFor="q-company" className="block text-xs font-semibold text-slate-700 mb-1">
                Company Name
              </label>
              <input
                id="q-company"
                name="companyName"
                maxLength={150}
                placeholder="Optional"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
              />
            </div>

            <div>
              <label htmlFor="q-service" className="block text-xs font-semibold text-slate-700 mb-1">
                Service Needed *
              </label>
              <select
                id="q-service"
                name="service"
                defaultValue={resolvedService || services[0] || "Web Development"}
                required
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
              >
                {Array.from(
                  new Set([
                    ...services,
                    "Product Development",
                    ...(resolvedService ? [resolvedService] : []),
                  ])
                ).map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="q-timeline" className="block text-xs font-semibold text-slate-700 mb-1">
                Estimated Timeline
              </label>
              <input
                id="q-timeline"
                name="timeline"
                maxLength={100}
                placeholder="e.g. 4-6 Weeks"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
              />
            </div>
          </div>

          <div>
            <label htmlFor="q-message" className="block text-xs font-semibold text-slate-700 mb-1">
              Project Requirements * (min 10 characters)
            </label>
            <textarea
              id="q-message"
              name="message"
              rows={4}
              minLength={10}
              maxLength={4000}
              required
              placeholder="Share your project goals, features, and any reference links..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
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
