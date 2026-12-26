import React from "react";
import { BellRing } from "lucide-react";

// Server Component displaying pre-visit reminders and pending confirmations
export default function UpcomingRemindersCard({ reminders = [] }) {
  return (
    <aside
      id="upcoming-reminders-card"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-3"
    >
      <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
        <BellRing className="h-4 w-4 text-[#1D63B8] dark:text-sky-400" />
        <h2 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
          Upcoming Reminders
        </h2>
      </div>

      <div className="space-y-2.5">
        {reminders.map((rem) => (
          <div
            key={rem.id}
            className="rounded-xl bg-sky-50/70 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900/60 p-3"
          >
            <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
              {rem.title}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              {rem.detail}
            </p>
          </div>
        ))}
      </div>
    </aside>
  );
}