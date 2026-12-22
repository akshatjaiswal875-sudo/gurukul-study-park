"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CalendarCheck,
  Clock,
  ExternalLink,
  FileEdit,
  Images,
  LayoutDashboard,
  LogOut,
  Menu,
  X,
} from "lucide-react";

interface AdminSidebarProps {
  adminName: string;
  adminEmail: string;
}

const ADMIN_NAV = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Visit Bookings", href: "/admin/bookings", icon: CalendarCheck },
  { label: "Visit Time Slots", href: "/admin/slots", icon: Clock },
  { label: "Photo Gallery", href: "/admin/gallery", icon: Images },
  { label: "Website Content", href: "/admin/content", icon: FileEdit },
] as const;

export function AdminSidebar({ adminName, adminEmail }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.replace("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between bg-[#102A43] p-5 text-white">
      <div>
        <div className="flex items-center justify-between gap-2 pb-6 border-b border-white/10">
          <div>
            <p className="font-display text-lg font-extrabold tracking-tight text-white">
              Gurukul Admin
            </p>
            <p className="text-xs text-[#F5D98A]">Hostel Management</p>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-white/70 hover:bg-white/10 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Admin Navigation" className="mt-6 space-y-1.5">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#226B50] text-white shadow-sm"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 border-t border-white/10 pt-5">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between rounded-2xl bg-white/8 px-4 py-2.5 text-xs font-semibold text-[#F5D98A] transition hover:bg-white/15"
          >
            <span>View Public Website</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="mt-8 border-t border-white/10 pt-5">
        <div className="mb-3 rounded-2xl bg-white/5 p-3">
          <p className="truncate text-sm font-bold text-white">{adminName}</p>
          <p className="truncate text-xs text-white/65">{adminEmail}</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/10 disabled:opacity-60"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          {loggingOut ? "Signing Out..." : "Sign Out"}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-[#102A43]/10 bg-[#102A43] px-4 py-3 text-white lg:hidden">
        <div>
          <p className="font-display text-base font-bold">Gurukul Admin</p>
          <p className="text-[11px] text-[#F5D98A]">Hostel Management</p>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open admin menu"
          className="rounded-xl bg-white/10 p-2 text-white"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-68 shrink-0 lg:block">{navContent}</aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-72 max-w-[85vw]">{navContent}</div>
          <div
            className="flex-1 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}
    </>
  );
}
