"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, LayoutDashboard, LogIn, LogOut } from "lucide-react";

const links = [
  { label: "Find a Doctor", href: "/doctors" },
  { label: "Departments", href: "/departments" },
  { label: "Services", href: "/services" },
  { label: "Patient Portal", href: "/portals" },
  { label: "Doctor Portal", href: "/portals" },
];

// Return 1-2 character initials for mobile fallback avatar
function getInitials(name) {
  if (!name) return "U";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function MobileNavigation({
  user,
  dashboardHref = "/dashboard",
  onLogout,
  isLoggingOut = false,
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div id="mobile-nav-wrapper" className="lg:hidden">
      {/* Hamburger toggle button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-white cursor-pointer"
      >
        {isOpen ? <X size={21} /> : <Menu size={21} />}
      </button>

      {/* Mobile drawer menu */}
      {isOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="absolute left-0 top-full w-full border-b border-slate-200 bg-white p-4 shadow-lg dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {/* Authenticated user profile, dashboard link & logout button */}
            {user ? (
              <div className="mb-1 rounded-xl border border-sky-200 bg-sky-50/70 p-3 dark:border-sky-900 dark:bg-sky-950/50 space-y-2.5">
                <Link
                  href={dashboardHref}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {user.image ? (
                      <img
                        src={user.image}
                        alt={user.name || "User"}
                        className="h-9 w-9 rounded-full object-cover"
                      />
                    ) : (
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-600 text-xs font-bold text-white">
                        {getInitials(user.name)}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-sky-600 px-2.5 py-1.5 text-xs font-semibold text-white">
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    <span>Dashboard</span>
                  </span>
                </Link>

                {onLogout && (
                  <button
                    type="button"
                    id="mobile-logout-btn"
                    disabled={isLoggingOut}
                    onClick={async () => {
                      setIsOpen(false);
                      await onLogout();
                    }}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50 disabled:opacity-60 dark:border-rose-900 dark:bg-slate-900 dark:text-rose-300 dark:hover:bg-rose-950/50 cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>{isLoggingOut ? "Logging out..." : "Logout"}</span>
                  </button>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="mb-1 flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-900"
              >
                <LogIn className="h-4 w-4 text-sky-600" />
                <span>Sign In</span>
              </Link>
            )}

            {/* Navigation links */}
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-sky-50 hover:text-sky-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-sky-400"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
}