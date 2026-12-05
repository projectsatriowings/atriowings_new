import Link from "next/link";
import { prisma } from "@/lib/prisma";
import {
  Newspaper,
  Briefcase,
  Users,
  FileSpreadsheet,
  MessageSquare,
  FileText,
  ArrowRight,
  Clock,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [
    publishedBlogs,
    blogViewsAgg,
    totalServices,
    activeJobs,
    totalApplications,
    newApplications,
    totalEnquiries,
    newEnquiries,
    totalQuotes,
    recentApplications,
    recentEnquiries,
    recentAuditLogs,
  ] = await Promise.all([
    prisma.blogPost.count({ where: { status: "PUBLISHED" } }),
    prisma.blogPost.aggregate({ _sum: { viewCount: true } }),
    prisma.service.count(),
    prisma.jobOpening.count({ where: { isPublished: true } }),
    prisma.careerApplication.count(),
    prisma.careerApplication.count({ where: { status: "NEW" } }),
    prisma.contactEnquiry.count(),
    prisma.contactEnquiry.count({ where: { status: "NEW" } }),
    prisma.quoteRequest.count(),
    prisma.careerApplication.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { job: { select: { title: true } } },
    }),
    prisma.contactEnquiry.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
    }),
    prisma.auditLog.findMany({
      take: 8,
      orderBy: { createdAt: "desc" },
      include: { admin: { select: { name: true, email: true } } },
    }),
  ]);

  const stats = [
    {
      label: "Published Blogs",
      value: publishedBlogs,
      sub: `${(blogViewsAgg._sum.viewCount ?? 0).toLocaleString()} Total Views`,
      href: "/admin/blogs",
      icon: Newspaper,
      accent: "bg-sky-50 text-[#06a3da]",
    },
    {
      label: "Total Services",
      value: totalServices,
      href: "/admin/services",
      icon: Briefcase,
      accent: "bg-emerald-50 text-[#34ad54]",
    },
    {
      label: "Active Job Openings",
      value: activeJobs,
      href: "/admin/careers",
      icon: Users,
      accent: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Career Applications",
      value: totalApplications,
      sub: `${newApplications} New`,
      href: "/admin/applications",
      icon: FileSpreadsheet,
      accent: "bg-amber-50 text-amber-600",
    },
    {
      label: "Contact Enquiries",
      value: totalEnquiries,
      sub: `${newEnquiries} New`,
      href: "/admin/enquiries",
      icon: MessageSquare,
      accent: "bg-cyan-50 text-cyan-700",
    },
    {
      label: "Quote Requests",
      value: totalQuotes,
      href: "/admin/quotes",
      icon: FileText,
      accent: "bg-violet-50 text-violet-600",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#091e3e]">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-slate-500">
          Live metrics and recent activity from Atriowings Technologies PostgreSQL database.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#06a3da]/50 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-3xl font-extrabold text-[#091e3e]">
                    {stat.value}
                  </p>
                  {stat.sub && (
                    <span className="mt-1.5 inline-flex items-center rounded-full bg-[#eef9ff] px-2.5 py-0.5 text-xs font-semibold text-[#06a3da]">
                      {stat.sub}
                    </span>
                  )}
                </div>
                <div className={`rounded-xl p-3 ${stat.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-4 flex items-center text-xs font-semibold text-[#06a3da] opacity-80 group-hover:opacity-100">
                Manage <ArrowRight className="ml-1 h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Applications & Enquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-[#091e3e]">Recent Applications</h2>
            <Link href="/admin/applications" className="text-xs font-semibold text-[#06a3da] hover:underline">
              View All
            </Link>
          </div>
          {recentApplications.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">No career applications submitted yet.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentApplications.map((app) => (
                <div key={app.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#091e3e] truncate">{app.fullName}</p>
                    <p className="text-xs text-slate-500 truncate">{app.job.title} • {app.email}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-[#091e3e]">Recent Contact Enquiries</h2>
            <Link href="/admin/enquiries" className="text-xs font-semibold text-[#06a3da] hover:underline">
              View All
            </Link>
          </div>
          {recentEnquiries.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">No contact enquiries received yet.</p>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentEnquiries.map((enq) => (
                <div key={enq.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#091e3e] truncate">{enq.name}</p>
                    <p className="text-xs text-slate-500 truncate">{enq.subject} • {enq.email}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#eef9ff] px-2.5 py-1 text-xs font-semibold text-[#06a3da]">
                    {enq.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Admin Audit Logs */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[#091e3e]">Recent Admin Activity</h2>
          <Link href="/admin/audit-logs" className="text-xs font-semibold text-[#06a3da] hover:underline">
            Full Audit Log
          </Link>
        </div>
        {recentAuditLogs.length === 0 ? (
          <p className="text-sm text-slate-500 py-4 text-center">No audit events recorded yet.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentAuditLogs.map((log) => (
              <div key={log.id} className="py-2.5 flex items-center justify-between gap-4 text-sm">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Clock className="h-4 w-4 text-slate-400 shrink-0" />
                  <span className="font-semibold text-[#091e3e]">{log.action}</span>
                  <span className="text-slate-500 truncate">
                    ({log.entityType}{log.entityId ? ` #${log.entityId.slice(0, 8)}` : ""})
                  </span>
                </div>
                <span className="text-xs text-slate-400 shrink-0">
                  {new Date(log.createdAt).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
