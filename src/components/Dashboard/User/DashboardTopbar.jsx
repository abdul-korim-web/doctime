"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus, Bell, Menu, CalendarClock, Search } from "lucide-react";
import DashboardSidebar from "./DashboardSidebar";
import DoctorDashboardSidebar from "@/components/Dashboard/Doctor/DoctorDashboardSidebar";
import AdminDashboardSidebar from "@/components/Dashboard/Admin/AdminDashboardSidebar";
import ThemeToggle from "@/components/theme/theme-toggle";

// Map dashboard pathname to a human-readable subtitle
function getPageSubtitle(pathname, isDoctor, isAdmin) {
  if (isAdmin) {
    return "Global network control, physician verification, and real-time infrastructure health";
  }
  if (pathname.startsWith("/dashboard/Patient-queue")) return "Patient Queue";
  if (pathname.startsWith("/dashboard/schedule")) return "Today's Schedule";
  if (pathname.startsWith("/dashboard/appointments")) return "My Appointments";
  if (pathname.startsWith("/dashboard/records")) return "Medical Records";
  if (pathname.startsWith("/dashboard/saved-doctors")) return "Saved Doctors";
  if (pathname.startsWith("/dashboard/profile")) return "Profile & Settings";
  return isDoctor ? "Doctor Overview" : "Overview";
}

// Build 1-2 character initials for avatar fallback
function getInitials(name) {
  if (!name) return "U";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

// Renders top dashboard header with quick action, theme toggle, and user avatar fallback
export default function DashboardTopbar({ user }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const isAdmin = user?.role === "admin" || user?.role === "root_admin";
  const isDoctor = user?.role === "doctor";
  const displayName =
    user?.name || (isAdmin ? "Root Administrator" : isDoctor ? "Doctor" : "General User");
  const displayEmail = user?.email || (isAdmin ? "root.admin@doctime.org" : "");
  const showImage = Boolean(user?.image) && !imgError;
  const subtitle = getPageSubtitle(pathname, isDoctor, isAdmin);

  return (
    <>
      <header
        id="dashboard-topbar"
        className="sticky top-0 z-30 min-h-[70px] border-b border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-4 sm:px-8 py-2.5 flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="lg:hidden rounded-xl border border-slate-200 dark:border-slate-700 p-2 text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <Menu className="h-4 w-4" />
          </button>

          <div className="leading-tight min-w-0">
            <h1 className="text-base sm:text-lg font-bold tracking-tight text-[#0B1F3A] dark:text-white truncate">
              {isAdmin
                ? "System Overview"
                : isDoctor
                ? "Doctor Dashboard"
                : "Patient Dashboard"}
            </h1>
            <p className="text-[11.5px] text-slate-500 dark:text-slate-400 truncate">
              {subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {isAdmin && (
            <div className="relative hidden xl:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search physicians, clinics, logs..."
                aria-label="Search physicians, clinics, or logs"
                className="w-56 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-800/70 py-1.5 pl-8 pr-3 text-xs text-[#0B1F3A] dark:text-slate-100 placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none"
              />
            </div>
          )}

          <ThemeToggle />

          {isAdmin ? (
            <Link
              href="/dashboard#quick-admin-actions"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
              <span className="hidden sm:inline">Add Admin / Role</span>
              <span className="sm:hidden">Add Role</span>
            </Link>
          ) : isDoctor ? (
            <Link
              href="/dashboard/Patient-queue"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors"
            >
              <CalendarClock className="h-3.5 w-3.5" strokeWidth={2.3} />
              <span className="hidden sm:inline">Patient Queue</span>
              <span className="sm:hidden">Queue</span>
            </Link>
          ) : (
            <Link
              href="/doctors"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
              <span className="hidden sm:inline">Book Appointment</span>
              <span className="sm:hidden">Book</span>
            </Link>
          )}

          <button
            type="button"
            aria-label="Notifications"
            className="relative rounded-xl border border-slate-200/80 dark:border-slate-700 bg-white dark:bg-slate-800/70 p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900" />
          </button>

          <div className="flex items-center gap-2.5 rounded-full border border-slate-200/80 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-800/80 py-1 pl-1.5 pr-3">
            {showImage ? (
              <img
                src={user.image}
                alt={displayName}
                onError={() => setImgError(true)}
                className="h-8 w-8 rounded-full object-cover ring-2 ring-sky-500/20"
              />
            ) : (
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#DCEAFB] dark:bg-sky-950 text-xs font-bold text-[#052946] dark:text-sky-300">
                {getInitials(displayName)}
              </span>
            )}

            <div className="hidden md:flex flex-col leading-tight max-w-[160px]">
              <span className="truncate text-xs font-bold text-[#0B1F3A] dark:text-white">
                {displayName}
              </span>
              <span className="truncate text-[10.5px] text-slate-500 dark:text-slate-400">
                {displayEmail}
              </span>
            </div>
          </div>
        </div>
      </header>

      {isAdmin ? (
        <AdminDashboardSidebar
          mobileOnly
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />
      ) : isDoctor ? (
        <DoctorDashboardSidebar
          user={user}
          mobileOnly
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />
      ) : (
        <DashboardSidebar
          mobileOnly
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
}