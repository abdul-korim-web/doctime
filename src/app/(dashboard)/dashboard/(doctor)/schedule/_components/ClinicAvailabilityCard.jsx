import React from "react";
import { Clock } from "lucide-react";

// Server Component showing today's clinic shift blocks
export default function ClinicAvailabilityCard({ campus, shifts = [] }) {
  return (
    <aside
      id="clinic-availability-card"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-3.5"
    >
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
        <h2 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
          Today&apos;s Clinic Availability
        </h2>
        <span className="text-xs font-semibold text-[#1D63B8] dark:text-sky-400">
          {campus}
        </span>
      </div>

      <div className="space-y-2.5">
        {shifts.map((shift) => (
          <div
            key={shift.id}
            className="rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 p-3 flex items-center justify-between gap-2"
          >
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-3.5 w-3.5 text-[#1D63B8] dark:text-sky-400 shrink-0" />
              <div className="leading-tight">
                <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
                  {shift.range}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {shift.label}
                </p>
              </div>
            </div>
            <span className="rounded-md bg-emerald-50 dark:bg-emerald-950/70 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-400">
              {shift.status}
            </span>
          </div>
        ))}
      </div>
    </aside>
  );
}