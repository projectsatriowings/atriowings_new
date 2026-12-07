"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminLogoutAction } from "@/app/actions/admin-auth";
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  FolderKanban,
  Building2,
  Newspaper,
  Tags,
  Users,
  MessageSquare,
  FileSpreadsheet,
  Image as ImageIcon,
  Settings,
  Globe,
  UserCog,
  History,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Scale,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Website Content", href: "/admin/content", icon: FileText },
  { label: "Services", href: "/admin/services", icon: Briefcase },
  { label: "Portfolio", href: "/admin/portfolio", icon: FolderKanban },
  { label: "Clients", href: "/admin/clients", icon: Building2 },
  { label: "Blogs", href: "/admin/blogs", icon: Newspaper },
  { label: "Blog Categories", href: "/admin/blog-categories", icon: Tags },
  { label: "Careers / Jobs", href: "/admin/careers", icon: Users },
  { label: "Job Applications", href: "/admin/applications", icon: FileSpreadsheet },
  { label: "Contact Enquiries", href: "/admin/enquiries", icon: MessageSquare },
  { label: "Quote Requests", href: "/admin/quotes", icon: FileText },
  { label: "Media Library", href: "/admin/media", icon: ImageIcon },
  { label: "Website Settings", href: "/admin/settings", icon: Settings },
  { label: "SEO Settings", href: "/admin/seo", icon: Globe },
  { label: "Legal Pages", href: "/admin/legal", icon: Scale },
  { label: "Admin Profile", href: "/admin/profile", icon: UserCog },
  { label: "Audit Logs", href: "/admin/audit-logs", icon: History },
];

export default function AdminShell({
  adminName,
  adminEmail,
  children,
}: {
  adminName: string;
  adminEmail: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  const SidebarContent = ({ isMobile = false }: { isMobile?: boolean }) => (
    <div className="flex h-full flex-col bg-[#091e3e] text-white">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
        <Link href="/admin" className="flex items-center gap-2.5 overflow-hidden">
          {collapsed && !isMobile ? (
            <img
              src="/favicon.png"
              alt="Atriowings Technologies"
              className="h-8 w-8 object-contain"
            />
          ) : (
            <img
              src="/img/brand-logo-white.png"
              alt="Atriowings Technologies"
              className="h-9 w-auto object-contain"
            />
          )}
        </Link>
        {!isMobile && (
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
            aria-label="Toggle sidebar"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        )}
        {isMobile && (
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => isMobile && setMobileOpen(false)}
              title={collapsed && !isMobile ? item.label : undefined}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                active
                  ? "bg-[#06a3da] text-white shadow-md shadow-[#06a3da]/25"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-3">
        <form action={adminLogoutAction}>
          <button
            type="submit"
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-300 transition hover:bg-red-500/15 hover:text-red-200 cursor-pointer"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {(!collapsed || isMobile) && <span>Logout</span>}
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 transition-all duration-200 ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="sticky top-0 h-screen">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[80vw] h-full">
            <SidebarContent isMobile />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/90 backdrop-blur-md px-4 sm:px-6 py-3.5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#06a3da]">
                Atriowings Super Admin
              </p>
              <p className="text-sm font-bold text-[#091e3e] truncate">
                {adminName} <span className="font-normal text-slate-400">({adminEmail})</span>
              </p>
            </div>
          </div>

          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#06a3da] hover:text-[#06a3da] transition"
          >
            View Live Site
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
