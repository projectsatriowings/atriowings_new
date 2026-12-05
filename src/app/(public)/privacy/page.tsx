import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Atriowings Technologies.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 space-y-6">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#091e3e]">Privacy Policy</h1>
      <p className="text-sm text-slate-500">Atriowings Technologies • Chennai, India</p>
      <div className="space-y-4 text-slate-700 leading-relaxed text-sm sm:text-base">
        <p>
          Atriowings Technologies respects your privacy and is committed to protecting the personal
          information you share with us through our website, contact enquiries, quotation requests,
          and career applications.
        </p>
        <h2 className="text-xl font-bold text-[#091e3e] pt-2">Information We Collect</h2>
        <p>
          When you submit a contact enquiry, quote request, or job application, we collect the
          information you provide (such as your name, email address, phone number, company name,
          project requirements, and resume attachment).
        </p>
        <h2 className="text-xl font-bold text-[#091e3e] pt-2">How We Use Information</h2>
        <p>
          Submitted information is used solely to respond to your business enquiries, prepare
          project proposals, or evaluate career applications. Resumes are stored securely with
          restricted administrative access and are never exposed publicly.
        </p>
        <h2 className="text-xl font-bold text-[#091e3e] pt-2">Contact Us</h2>
        <p>
          For privacy-related questions, please contact us at{" "}
          <a href="mailto:info@atriowings.in" className="text-[#06a3da] font-semibold hover:underline">
            info@atriowings.in
          </a>
          .
        </p>
      </div>
    </div>
  );
}
