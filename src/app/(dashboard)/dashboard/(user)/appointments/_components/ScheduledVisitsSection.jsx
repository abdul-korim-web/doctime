"use client";

import React from "react";
import AppointmentVisitCard from "./AppointmentVisitCard";

// Section container for scheduled, pending, or filtered appointment cards
export default function ScheduledVisitsSection({
  visits = [],
  onCancelVisit,
  onActionNotice,
}) {
  return (
    <section
      id="scheduled-pending-visits"
      aria-label="Scheduled and Pending Visits"
      className="space-y-3.5"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[15px] font-bold tracking-tight text-[#0B1F3A] dark:text-white">
          Scheduled &amp; Pending Visits
        </h2>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Showing {visits.length} {visits.length === 1 ? "appointment" : "appointments"}
        </span>
      </div>

      {visits.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-xs text-slate-500 dark:text-slate-400">
          No matching visits found for the selected filter.
        </div>
      ) : (
        <div className="space-y-3.5">
          {visits.map((visit) => (
            <AppointmentVisitCard
              key={visit.id}
              visit={visit}
              onCancel={onCancelVisit}
              onNotice={onActionNotice}
            />
          ))}
        </div>
      )}
    </section>
  );
}