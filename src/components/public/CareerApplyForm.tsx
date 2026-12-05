"use client";

import { useActionState, useState } from "react";
import {
  submitCareerApplicationAction,
  type PublicFormResult,
} from "@/app/actions/public-forms";
import { CheckCircle2, AlertCircle, Loader2, Upload } from "lucide-react";

function sanitizeIndianPhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  // Strip any leading digits that are not 6, 7, 8, or 9
  const trimmedLeading = digits.replace(/^[0-5]+/, "");
  return trimmedLeading.slice(0, 10);
}

export default function CareerApplyForm({
  jobId,
  jobTitle,
}: {
  jobId: string;
  jobTitle: string;
}) {
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");

  const [state, action, isPending] = useActionState<PublicFormResult | null, FormData>(
    submitCareerApplicationAction,
    null
  );

  const phoneError =
    phone.length > 0 && !/^[6-9]\d{9}$/.test(phone)
      ? "Please enter a valid 10-digit mobile number."
      : null;

  const emailError =
    email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())
      ? "Enter a valid email address (e.g. name@domain.com)."
      : null;

  return (
    <form
      action={action}
      className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-md space-y-5"
    >
      <div>
        <h2 className="text-2xl font-extrabold text-[#091e3e]">Apply for {jobTitle}</h2>
        <p className="mt-1 text-sm text-slate-500">
          Submit your details and resume (PDF, DOC, or DOCX, max 5 MB).
        </p>
      </div>

      {state && (
        <div
          role="alert"
          className={`flex items-start gap-2.5 rounded-xl px-4 py-3 text-sm ${
            state.success
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : "bg-red-50 text-red-700 border border-red-200"
          }`}
        >
          {state.success ? (
            <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
          )}
          <span>{state.message}</span>
        </div>
      )}

      <input type="hidden" name="jobId" value={jobId} />
      <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold text-slate-700 mb-1">
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value.replace(/[^a-zA-Z\s.'-]/g, ""))}
            minLength={2}
            maxLength={120}
            required
            placeholder="Your full name"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold text-slate-700 mb-1">
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            pattern="^[^\s@]+@[^\s@]+\.[^\s@]{2,}$"
            required
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
          />
          {emailError && <p className="mt-1 text-[11px] text-red-600">{emailError}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-semibold text-slate-700 mb-1">
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            value={phone}
            onChange={(e) => setPhone(sanitizeIndianPhoneInput(e.target.value))}
            maxLength={10}
            pattern="^[6-9][0-9]{9}$"
            title="Please enter a valid 10-digit mobile number."
            required
            placeholder="9876543210"
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
          />
          {phoneError && <p className="mt-1 text-[11px] text-red-600">{phoneError}</p>}
        </div>

        <div>
          <label htmlFor="experience" className="block text-xs font-semibold text-slate-700 mb-1">
            Years of Experience *
          </label>
          <input
            id="experience"
            name="experience"
            placeholder="e.g. 2 Years"
            maxLength={80}
            required
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
          />
        </div>

        <div>
          <label htmlFor="linkedinUrl" className="block text-xs font-semibold text-slate-700 mb-1">
            LinkedIn Profile URL
          </label>
          <input
            id="linkedinUrl"
            name="linkedinUrl"
            type="url"
            placeholder="https://linkedin.com/in/..."
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
          />
        </div>

        <div>
          <label htmlFor="portfolioUrl" className="block text-xs font-semibold text-slate-700 mb-1">
            Portfolio / GitHub URL
          </label>
          <input
            id="portfolioUrl"
            name="portfolioUrl"
            type="url"
            placeholder="https://..."
            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
          />
        </div>
      </div>

      <div>
        <label htmlFor="coverLetter" className="block text-xs font-semibold text-slate-700 mb-1">
          Cover Letter * (min 20 characters)
        </label>
        <textarea
          id="coverLetter"
          name="coverLetter"
          rows={4}
          minLength={20}
          maxLength={5000}
          required
          placeholder="Tell us about your relevant experience and why you'd like to join Atriowings..."
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#06a3da] focus:outline-none focus:ring-2 focus:ring-[#06a3da]/15"
        />
      </div>

      <div>
        <label htmlFor="resume" className="block text-xs font-semibold text-slate-700 mb-1.5">
          Resume Attachment (PDF, DOC, DOCX — Max 5 MB) *
        </label>
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4">
          <input
            id="resume"
            type="file"
            name="resume"
            accept=".pdf,.doc,.docx"
            required
            className="w-full text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-[#06a3da] file:px-4 file:py-2 file:text-xs file:font-bold file:text-white hover:file:bg-[#0487b6]"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="inline-flex items-center gap-2 rounded-xl bg-[#06a3da] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#06a3da]/25 hover:bg-[#0487b6] disabled:opacity-60 cursor-pointer"
      >
        {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
        {isPending ? "Submitting Application..." : "Submit Application"}
      </button>
    </form>
  );
}
