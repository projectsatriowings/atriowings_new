import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for Atriowings Technologies.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 space-y-6">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#091e3e]">Terms &amp; Conditions</h1>
      <p className="text-sm text-slate-500">Atriowings Technologies • Chennai, India</p>
      <div className="space-y-4 text-slate-700 leading-relaxed text-sm sm:text-base">
        <p>
          By accessing and using the Atriowings Technologies website, you agree to comply with
          these Terms &amp; Conditions and all applicable laws.
        </p>
        <h2 className="text-xl font-bold text-[#091e3e] pt-2">Intellectual Property</h2>
        <p>
          All content, brand assets, logos, articles, and visual materials published on this
          website belong to Atriowings Technologies or its respective clients and partners.
        </p>
        <h2 className="text-xl font-bold text-[#091e3e] pt-2">Service Engagements</h2>
        <p>
          All web development, digital marketing, product design, multimedia, and consultation
          engagements are governed by mutually agreed project scopes and service agreements.
        </p>
      </div>
    </div>
  );
}
