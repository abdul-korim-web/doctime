"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BriefcaseMedical,
  LayoutGrid,
  CalendarClock,
  Users,
  ClipboardList,
  UserCog,
  LogOut,
  Stethoscope,
  ShieldCheck,
  Clock,
  X,
} from "lucide-react";
import { signOut } from "@/lib/auth-client";

const DOCTOR_NAV_ITEMS = [
  { id: 1, label: "Doctor Overview", href: "/dashboard", icon: LayoutGrid },
  { id: 2, label: "Patient Queue", href: "/dashboard/Patient-queue", icon: ClipboardList },
  { id: 3, label: "Today's Schedule", href: "/dashboard#doctor-schedule", icon: CalendarClock },
  { id: 4, label: "Find Specialists", href: "/doctors", icon: Users },
  { id: 5, label: "Profile & Settings", href: "/dashboard/profile", icon: UserCog },
];

// Renders the desktop sidebar or mobile drawer for Doctor accounts
export default function DoctorDashboardSidebar({
  user,
  mobileOnly = false,
  mobileOpen = false,
  onCloseMobile,
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const isApproved = Boolean(user?.isDoctorApproved);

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
        {/* Brand & Doctor Role Badge */}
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
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Physician Portal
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

          <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 dark:bg-sky-950/80 px-2.5 py-1 text-[11px] font-semibold text-[#1D63B8] dark:text-sky-400">
              <Stethoscope className="h-3 w-3" />
              <span>Doctor</span>
            </span>

            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10.5px] font-semibold ${
                isApproved
                  ? "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400"
                  : "bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300"
              }`}
            >
              {isApproved ? (
                <ShieldCheck className="h-3 w-3" />
              ) : (
                <Clock className="h-3 w-3" />
              )}
              <span>{isApproved ? "Verified" : "Pending"}</span>
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav aria-label="Doctor Dashboard Sidebar" className="p-3 space-y-1">
          {DOCTOR_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isExactOverview =
              item.href === "/dashboard" && pathname === "/dashboard";
            const isSubRoute =
              item.href !== "/dashboard" &&
              !item.href.includes("#") &&
              pathname.startsWith(item.href);
            const isActive = isExactOverview || isSubRoute;

            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={onCloseMobile}
                className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[12.5px] font-semibold transition-all ${
                  isActive
                    ? "bg-[#052946] text-white shadow-xs dark:bg-sky-600"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/70 hover:text-[#0B1F3A] dark:hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={2} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Logout Button */}
      <div className="p-3 border-t border-slate-100 dark:border-slate-800">
        <button
          type="button"
          id="doctor-sidebar-logout-button"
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
          id="doctor-desktop-sidebar"
          className="hidden lg:block w-[236px] shrink-0"
        >
          <div className="sticky top-0 h-screen">{SidebarBody}</div>
        </aside>
      )}

      {mobileOpen && (
        <div
          id="doctor-mobile-sidebar"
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
