"use client";

import React, { useState } from "react";
import { Building2, Clock } from "lucide-react";

// Clinic shift status card with interactive telehealth availability toggle
export default function ClinicStatusCard({ clinic }) {
  const [online, setOnline] = useState(clinic?.defaultOnline ?? true);

  return (
    <aside
      id="clinic-status-card"
      aria-label="Clinic Status and Availability"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-4"
    >
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
        <h2 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
          Clinic Status &amp; Availability
        </h2>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span>Active</span>
        </span>
      </div>

      <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 p-3.5 space-y-1.5 text-xs">
        <div className="flex items-center gap-2 font-bold text-[#0B1F3A] dark:text-white">
          <Building2 className="h-3.5 w-3.5 text-[#1D63B8] dark:text-sky-400" />
          <span>{clinic?.locationLabel}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
          <Clock className="h-3.5 w-3.5 text-slate-400" />
          <span>{clinic?.shiftHours}</span>
        </div>
      </div>

      <div className="pt-1 flex items-center justify-between gap-3">
        <div className="leading-tight">
          <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
            {clinic?.telehealthTitle}
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            {clinic?.telehealthSubtitle}
          </p>
        </div>

        <button
          type="button"
          role="switch"
          id="telehealth-availability-toggle"
          aria-checked={online}
          aria-label="Toggle Telehealth Availability"
          onClick={() => setOnline((prev) => !prev)}
          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
            online
              ? "bg-[#052946] dark:bg-sky-600"
              : "bg-slate-200 dark:bg-slate-700"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              online ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>
    </aside>
  );
}