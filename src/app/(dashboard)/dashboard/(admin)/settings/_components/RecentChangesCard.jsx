import React from "react";
import Link from "next/link";

// Server Component showing recent global configuration audit changes
export default function RecentChangesCard({ changes = [] }) {
  return (
    <aside
      id="recent-changes-card"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-3.5"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
          Recent Changes
        </h2>
        <Link
          href="/dashboard/admin/audit"
          className="text-xs font-semibold text-[#1D63B8] dark:text-sky-400 hover:underline"
        >
          View Audit
        </Link>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {changes.map((item) => (
          <div key={item.id} className="py-2.5 first:pt-0 last:pb-0">
            <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
              {item.title}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              {item.meta}
            </p>
          </div>
        ))}
      </div>
    </aside>
  );
}