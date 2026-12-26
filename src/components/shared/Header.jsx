"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CalendarDays,
  PhoneCall,
  Stethoscope,
  Hospital,
  Siren,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

import NavigationLink from "./navigation-link";
import MobileNavigation from "./mobile-navigation";
import ThemeToggle from "../theme/theme-toggle";
import { useSession, signOut } from "@/lib/auth-client";

const navigation = [
  { label: "Find a Doctor", href: "/doctors", active: true },
  { label: "Departments", href: "/departments" },
  { label: "Services", href: "/services" },
  { label: "Patient Portal", href: "/portals" },
  { label: "Doctor Portal", href: "/portals" },
];

// Return role-specific dashboard route
function getDashboardHref(role) {
  if (role === "root_admin" || role === "admin") return "/dashboard";
  if (role === "doctor") return "/dashboard";
  return "/dashboard";
}

// Generate 1-2 character initials for fallback avatar
function getUserInitials(name) {
  if (!name) return "U";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function Header() {
  const router = useRouter();
  const { data, isPending } = useSession();
  const user = data?.user;

  const [imgError, setImgError] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const dashboardHref = getDashboardHref(user?.role);
  const hasValidAvatar = Boolean(user?.image) && !imgError;

  // Sign out current user via Better Auth and redirect to login
  const handleLogout = async () => {
    setIsLoggingOut(true);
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
      console.error("Logout error:", err);
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <header
      id="main-header"
      className="fixed left-0 top-0 z-50 w-full border-b border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950 transition-colors"
    >
      {/* Emergency Bar */}
      <div
        id="emergency-top-bar"
        className="bg-slate-900 px-4 py-2 text-white dark:bg-black"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 text-xs font-medium md:text-sm">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-1.5 font-bold tracking-wide text-red-400">
              <Siren size={16} className="animate-pulse" />
              <span>Emergency: Dial 911</span>
            </div>

            <span className="hidden text-slate-600 sm:inline">|</span>

            <div className="flex items-center gap-1.5 text-sky-300">
              <PhoneCall size={15} />
              <span>24/7 Helpline: 1-800-DOCTIME (362-8463)</span>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-slate-800 px-2.5 py-1 text-xs">
            <span className="h-2 w-2 animate-ping rounded-full bg-emerald-400" />
            <span className="text-slate-300">Hospital Status:</span>
            <span className="font-semibold text-emerald-400">
              Normal Capacity (ER Wait &lt; 15m)
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-4">
        {/* Brand Logo */}
        <Link href="/" className="group flex shrink-0 items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-600 text-white shadow-md shadow-sky-600/20 transition-colors group-hover:bg-sky-700">
            <Hospital size={25} strokeWidth={2.5} />
          </div>

          <div className="flex flex-col">
            <span className="text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
              DocTime
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
              Health Network
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navigation.map((item) => (
            <NavigationLink
              key={item.label}
              href={item.href}
              active={item.active}
            >
              {item.label}
            </NavigationLink>
          ))}
        </nav>

        {/* Action Buttons & User Profile */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          {/* Session loading skeleton */}
          {isPending ? (
            <div className="h-9 w-24 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
          ) : user ? (
            /* Authenticated User Avatar, Dashboard Link & Logout Button */
            <div className="flex items-center gap-1.5">
              <Link
                id="header-user-dashboard-link"
                href={dashboardHref}
                title={`Open ${user.name || "User"} Dashboard`}
                className="group inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-slate-50 py-1 pl-1.5 pr-3 text-left transition-all hover:border-sky-400 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-sky-500 dark:hover:bg-slate-800"
              >
                {hasValidAvatar ? (
                  <img
                    src={user.image}
                    alt={user.name || "User Avatar"}
                    onError={() => setImgError(true)}
                    className="h-8 w-8 rounded-full object-cover ring-2 ring-sky-500/30"
                  />
                ) : (
                  /* Fallback Avatar when user.image is missing or fails to load */
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-600 text-xs font-bold text-white ring-2 ring-sky-500/20">
                    {getUserInitials(user.name)}
                  </span>
                )}

                <div className="hidden sm:flex flex-col leading-tight">
                  <span className="max-w-[120px] truncate text-xs font-bold text-slate-800 group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-sky-400">
                    {user.name || "Account"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-sky-700 dark:text-sky-400">
                    <LayoutDashboard className="h-3 w-3" />
                    <span>Dashboard</span>
                  </span>
                </div>
              </Link>

              {/* Desktop / Tablet Logout Action */}
              <button
                type="button"
                id="header-logout-btn"
                onClick={handleLogout}
                disabled={isLoggingOut}
                title="Logout"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100 disabled:opacity-60 dark:border-rose-900/70 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-950 cursor-pointer"
              >
                <LogOut size={15} />
                <span>{isLoggingOut ? "Logging out..." : "Logout"}</span>
              </button>
            </div>
          ) : (
            /* Guest Login Button */
            <Link
              href="/login"
              className="hidden items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 sm:inline-flex"
            >
              <Stethoscope size={16} className="text-teal-600" />
              <span>Doctor Staff Login</span>
            </Link>
          )}

          {/* Book Appointment CTA */}
          <Link
            href="/#booking-console"
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-2 text-xs font-semibold text-white shadow-sm shadow-sky-600/20 transition-all hover:bg-sky-700 md:px-4 md:text-sm"
          >
            <CalendarDays size={17} />
            <span className="hidden sm:inline">Book Appointment</span>
            <span className="sm:hidden">Book</span>
          </Link>

          <MobileNavigation
            user={user}
            dashboardHref={dashboardHref}
            onLogout={handleLogout}
            isLoggingOut={isLoggingOut}
          />
        </div>
      </div>
    </header>
  );
}