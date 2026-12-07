"use client";

import React from "react";
import { HeartPulse, CheckCircle2 } from "lucide-react";

// Renders a two-column checklist of treated medical conditions
export default function ViewDoctorConditions({ doctorData }) {
  const conditions = doctorData?.conditionsTreated || [];
  if (conditions.length === 0) return null;

  return (
    <article
      id="conditions-treated"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-[0_2px_14px_rgba(15,23,42,0.03)] dark:shadow-none transition-colors"
    >
      {/* Section heading */}
      <div className="flex items-center gap-2.5">
        <HeartPulse
          className="h-4 w-4 text-[#0284C7] dark:text-sky-400"
          strokeWidth={2.2}
        />
        <h2 className="text-[16px] font-bold text-[#0B1F3A] dark:text-slate-100">
          Clinical Specialties &amp; Conditions Treated
        </h2>
      </div>

      {/* Treated conditions grid */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {conditions.map((condition, index) => (
          <div
            key={index}
            id={`condition-${index + 1}`}
            className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/60 px-3.5 py-2.5 text-[12.5px] font-semibold text-[#1E293B] dark:text-slate-200"
          >
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-[#0284C7] dark:text-sky-400"
              strokeWidth={2.2}
            />
            <span>{condition}</span>
          </div>
        ))}
      </div>
    </article>
  );
}