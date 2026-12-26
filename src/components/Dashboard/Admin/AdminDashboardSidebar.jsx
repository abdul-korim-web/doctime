"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BriefcaseMedical,
  LayoutGrid,
  BadgeCheck,
  Users,
  Building2,
  CalendarDays,
  FileClock,
  Settings,
  LogOut,
  X,
} from "lucide-react";
import { signOut } from "@/lib/auth-client";

const ADMIN_NAV_ITEMS = [
  { id: 1, label: "System Overview", href: "/dashboard", icon: LayoutGrid },
  {
    id: 2,
    label: "Doctor Approvals",
    href: "/dashboard#pending-approvals",
    icon: BadgeCheck,
    badge: 8,
  },
  { id: 3, label: "Users & Patients", href: "/dashboard#admin-stat-cards", icon: Users },
  {
    id: 4,
    label: "Departments & Clinics",
    href: "/dashboard#department-capacity",
    icon: Building2,
  },
  { id: 5, label: "Appointments", href: "/dashboard#admin-stat-cards", icon: CalendarDays },
  {
    id: 6,
    label: "System Logs & Audit",
    href: "/dashboard#audit-logs",
    icon: FileClock,
  },
  {
    id: 7,
    label: "Global Settings",
    href: "/dashboard#system-controls",
    icon: Settings,
  },
];

// Renders the Root Admin desktop sidebar or mobile drawer with sign-out
export default function AdminDashboardSidebar({
  mobileOnly = false,
  mobileOpen = false,
  onCloseMobile,
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await signOut({
        fetchOptions: {
          onSuccess: () => {
            router.replace("/login");
            router.refresh();
          },
        },
      });
    } catch (err) {
      console.error("Logout failed:", err);
      setLoggingOut(false);
    }
  };

  const SidebarBody = (
    <div className="flex h-full flex-col justify-between bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800">
      <div>
        {/* Brand & Root Admin Role Subtitle */}
        <div className="px-5 pt-6 pb-4 border-b border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center justify-between">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#052946] dark:bg-sky-600 text-white shadow-sm">
                <BriefcaseMedical className="h-4 w-4" strokeWidth={2.2} />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[15px] font-bold tracking-tight text-[#0B1F3A] dark:text-white">
                  DocTime
                </span>
                <span className="text-[10.5px] font-medium text-slate-500 dark:text-slate-400">
                  Root Admin · System Control
                </span>
              </span>
            </Link>

            {onCloseMobile && (
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close menu"
                className="lg:hidden rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Admin Dashboard Sidebar" className="p-3 space-y-1">
          {ADMIN_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = item.href === "/dashboard" && pathname === "/dashboard";

            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={onCloseMobile}
                className={`flex items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-[12.5px] font-semibold transition-all ${
                  isActive
                    ? "bg-[#EEF4FC] text-[#052946] dark:bg-sky-600 dark:text-white shadow-2xs"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 hover:text-[#0B1F3A] dark:hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
                  <span className="truncate">{item.label}</span>
                </span>

                {typeof item.badge === "number" && (
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-50 dark:bg-rose-950/70 px-1.5 text-[10.5px] font-bold text-rose-600 dark:text-rose-300">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Logout Button */}
      <div className="p-3 border-t border-slate-100 dark:border-slate-800">
        <button
          type="button"
          id="admin-sidebar-logout-button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="w-full flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[12.5px] font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer disabled:opacity-60"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span>{loggingOut ? "Logging out..." : "Logout"}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {!mobileOnly && (
        <aside
          id="admin-desktop-sidebar"
          className="hidden lg:block w-[236px] shrink-0"
        >
          <div className="sticky top-0 h-screen">{SidebarBody}</div>
        </aside>
      )}

      {mobileOpen && (
        <div
          id="admin-mobile-sidebar"
          className="fixed inset-0 z-50 lg:hidden flex"
        >
          <div
            className="fixed inset-0 bg-slate-950/45 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 w-[250px] max-w-[82vw] h-full">
            {SidebarBody}
          </div>
        </div>
      )}
    </>
  );
}
