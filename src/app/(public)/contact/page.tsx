import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import ContactFormsClient from "@/components/public/ContactFormsClient";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Let's Talk | Contact Atriowings Technologies",
  description:
    "Contact Atriowings Technologies in Chennai for web development, digital marketing, SEO, content writing, and product design.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; service?: string }>;
}) {
  const sp = await searchParams;
  const [settings, services] = await Promise.all([
    prisma.siteSettings.findUnique({ where: { id: "default" } }),
    prisma.service.findMany({
      where: { isPublished: true },
      orderBy: { displayOrder: "asc" },
      select: { eyebrow: true },
    }),
  ]);

  const email = settings?.email || "info@atriowings.in";
  const phone = settings?.phone || "+91 8825948859";
  const address =
    settings?.address ||
    "No. 1, Gurudev Complex, 57th St, Venkatraman Nagar, Korattur, Chennai, Tamil Nadu 600080.";
  const hours = settings?.workingHours || "Mon - Sat: 9:00 AM - 7:00 PM";

  return (
    <>
      <section className="bg-[#091e3e] text-white pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-flex rounded-full border border-[#06a3da]/30 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
            Let&apos;s Talk
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold">
            Start a Conversation With Atriowings
          </h1>
          <p className="mx-auto max-w-2xl text-slate-300">
            Have a project in mind or need a custom quotation? Reach out to our team directly.
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
              <h2 className="text-xl font-extrabold text-[#091e3e]">Contact Information</h2>

              <div className="flex items-start gap-3.5">
                <div className="h-10 w-10 rounded-xl bg-[#eef9ff] text-[#06a3da] flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Office Address</p>
                  <p className="text-sm font-medium text-slate-700 mt-0.5">{address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="h-10 w-10 rounded-xl bg-[#eef9ff] text-[#06a3da] flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Email</p>
                  <a href={`mailto:${email}`} className="text-sm font-bold text-[#06a3da] hover:underline">
                    {email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="h-10 w-10 rounded-xl bg-[#eef9ff] text-[#06a3da] flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Phone</p>
                  <a href={`tel:${phone.replace(/\s+/g, "")}`} className="text-sm font-bold text-[#091e3e] hover:text-[#06a3da]">
                    {phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="h-10 w-10 rounded-xl bg-[#eef9ff] text-[#06a3da] flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Business Hours</p>
                  <p className="text-sm font-medium text-slate-700 mt-0.5">{hours}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactFormsClient
              initialTab={sp.tab}
              initialService={sp.service}
              services={services.map((s) => s.eyebrow)}
            />
          </div>
        </div>
      </section>
    </>
  );
}
