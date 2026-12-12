import React from "react";
import Link from "next/link";
import { FileText, CalendarPlus, ArrowRight } from "lucide-react";

// Server Component rendering completed past visits and follow-up actions
export default function RecentPastVisitsSection({
  visits = [],
  totalPastCount = 14,
}) {
  return (
    <section
      id="recent-past-visits"
      aria-label="Recent Past Visits"
      className="space-y-3 pt-1"
    >
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-[15px] font-bold tracking-tight text-[#0B1F3A] dark:text-white">
            Recent Past Visits
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Review visit summaries and schedule follow-up care
          </p>
        </div>

        <Link
          href="/dashboard/appointments?tab=past"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D63B8] dark:text-sky-400 hover:underline"
        >
          <span>View All ({totalPastCount})</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 divide-y divide-slate-100 dark:divide-slate-800 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
        {visits.map((item) => (
          <div
            key={item.id}
            className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 dark:bg-sky-950/80 text-xs font-bold text-[#1D63B8] dark:text-sky-400">
                {item.initials}
              </span>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xs sm:text-sm font-bold text-[#0B1F3A] dark:text-white">
                    {item.doctor}
                  </h3>
                  <span className="rounded-md bg-emerald-50 dark:bg-emerald-950/70 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-400">
                    {item.status}
                  </span>
                </div>
                <p className="truncate text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {item.specialty}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-end sm:self-center shrink-0">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 transition-colors cursor-pointer"
              >
                <FileText className="h-3.5 w-3.5 text-slate-500 dark:text-slate-300" />
                <span>View Visit Summary</span>
              </button>

              <Link
                href="/doctors"
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/60 hover:bg-sky-100/80 dark:hover:bg-sky-950 px-3 py-1.5 text-xs font-semibold text-[#1D63B8] dark:text-sky-300 transition-colors"
              >
                <CalendarPlus className="h-3.5 w-3.5" />
                <span>Book Follow-Up</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}