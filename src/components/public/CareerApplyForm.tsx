"use client";

import { useActionState } from "react";
import {
  submitCareerApplicationAction,
  type PublicFormResult,
} from "@/app/actions/public-forms";
import { CheckCircle2, AlertCircle, Loader2, Upload } from "lucide-react";

export default function CareerApplyForm({
  jobId,
  jobTitle,
}: {
  jobId: string;
  jobTitle: string;
}) {
  const [state, action, isPending] = useActionState<PublicFormResult | null, FormData>(
    submitCareerApplicationAction,
    null
  );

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
          <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
          <input name="fullName" required className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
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
          <label className="block text-xs font-semibold text-slate-700 mb-1">Years of Experience *</label>
          <input name="experience" placeholder="e.g. 2 Years" required className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">LinkedIn Profile URL</label>
          <input name="linkedinUrl" type="url" placeholder="https://linkedin.com/in/..." className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Portfolio / GitHub URL</label>
          <input name="portfolioUrl" type="url" placeholder="https://..." className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm" />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">Cover Letter *</label>
        <textarea
          name="coverLetter"
          rows={4}
          required
          placeholder="Tell us about your relevant experience and why you'd like to join Atriowings..."
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
          Resume Attachment (PDF, DOC, DOCX — Max 5 MB) *
        </label>
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4">
          <input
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
