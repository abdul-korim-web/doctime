import React from "react";
import Link from "next/link";
import { SquarePen } from "lucide-react";

// Server Component rendering authenticated user profile details
export default function AccountProfileCard({ user }) {
  return (
    <section
      id="profile"
      className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
    >
      <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 dark:border-slate-800">
        <h2 className="text-[15px] font-bold text-[#0B1F3A] dark:text-white">
          Account &amp; Profile
        </h2>
        <span className="rounded-lg bg-sky-50 dark:bg-sky-950/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#1D63B8] dark:text-sky-400">
          {user?.role || "user"}
        </span>
      </div>

      <div className="mt-4 space-y-3.5">
        <div>
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Full Name
          </p>
          <p className="mt-0.5 text-[13px] font-bold text-[#0B1F3A] dark:text-white">
            {user?.name || "N/A"}
          </p>
        </div>

        <div>
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Email Address
          </p>
          <p className="mt-0.5 text-[13px] font-medium text-slate-700 dark:text-slate-200 break-all">
            {user?.email || "N/A"}
          </p>
        </div>

        <div>
          <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Phone Number
          </p>
          <p className="mt-0.5 text-[13px] font-medium text-slate-700 dark:text-slate-200">
            {user?.phone || "Not provided"}
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/dashboard/profile"
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 hover:bg-slate-50 dark:hover:bg-slate-800 py-2.5 px-4 text-xs font-semibold text-[#0B1F3A] dark:text-slate-200 transition-colors"
          >
            <SquarePen className="h-3.5 w-3.5 text-slate-500 dark:text-slate-300" />
            <span>Edit Profile</span>
          </Link>
        </div>
      </div>
    </section>
  );
}