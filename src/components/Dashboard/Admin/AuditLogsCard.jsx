import React from "react";
import Link from "next/link";

const ACTOR_STYLES = {
  "Root Admin":
    "bg-sky-50 dark:bg-sky-950/70 text-[#1D63B8] dark:text-sky-300",
  "System Cron":
    "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300",
  "Auto-Scaler":
    "bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300",
};

// Server Component displaying recent security and infrastructure audit entries
export default function AuditLogsCard({ logs = [] }) {
  return (
    <section
      id="audit-logs"
      aria-label="Recent System and Audit Logs"
      className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
    >
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
        <h2 className="text-[15px] font-bold text-[#0B1F3A] dark:text-white">
          Recent System &amp; Audit Logs
        </h2>
        <Link
          href="/dashboard#audit-logs"
          className="text-xs font-semibold text-[#1D63B8] dark:text-sky-400 hover:underline"
        >
          Full Audit Trail
        </Link>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {logs.map((entry) => {
          const badgeStyle =
            ACTOR_STYLES[entry.actor] || ACTOR_STYLES["System Cron"];

          return (
            <div
              key={entry.id}
              className="py-3.5 flex items-start justify-between gap-4"
            >
              <div className="flex items-start gap-3 min-w-0">
                <span
                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                    entry.tone === "emerald"
                      ? "bg-emerald-500"
                      : entry.tone === "sky"
                      ? "bg-sky-500"
                      : "bg-[#052946] dark:bg-sky-400"
                  }`}
                />
                <div className="min-w-0">
                  <p className="text-xs sm:text-[13px] font-bold text-[#0B1F3A] dark:text-white">
                    {entry.title}
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-slate-500 dark:text-slate-400">
                    {entry.description}
                  </p>
                </div>
              </div>

              <div className="shrink-0 text-right">
                <span
                  className={`inline-flex rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${badgeStyle}`}
                >
                  {entry.actor}
                </span>
                <p className="mt-1 text-[10.5px] text-slate-400 dark:text-slate-500">
                  {entry.timeAgo}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
