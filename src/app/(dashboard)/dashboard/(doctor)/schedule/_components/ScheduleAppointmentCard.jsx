"use client";

import React from "react";
import { Building2, Video, Clock, MapPin } from "lucide-react";

const STATUS_STYLES = {
  Confirmed:
    "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400",
  Pending:
    "bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300",
  Completed:
    "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300",
};

// Individual schedule consultation card with patient details and actions
export default function ScheduleAppointmentCard({
  item,
  onComplete,
  onNotice,
}) {
  const isVideo = item.visitType === "Video Telehealth";
  const statusClass = STATUS_STYLES[item.status] || STATUS_STYLES.Confirmed;

  return (
    <article
      id={`schedule-card-${item.id}`}
      className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 transition-colors hover:border-sky-200 dark:hover:border-slate-700"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3 min-w-0">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 dark:bg-sky-950/80 text-xs font-bold text-[#1D63B8] dark:text-sky-400">
            {item.initials}
          </span>

          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                {item.patient}
              </h3>
              <span className="inline-flex items-center gap-1 rounded-md bg-sky-50 dark:bg-sky-950/80 px-2 py-0.5 text-[10.5px] font-semibold text-[#1D63B8] dark:text-sky-300">
                {isVideo ? (
                  <Video className="h-3 w-3" />
                ) : (
                  <Building2 className="h-3 w-3" />
                )}
                <span>{item.visitType}</span>
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${statusClass}`}
              >
                {item.status}
              </span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300">
              {item.complaint}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px] text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                <span>{item.timeRange}</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                <span>{item.room}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0 self-end lg:self-center">
          <button
            type="button"
            onClick={() =>
              onNotice?.(`Opened EMR chart for ${item.patient}.`)
            }
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 cursor-pointer"
          >
            View EMR
          </button>

          {item.status !== "Completed" ? (
            <button
              type="button"
              onClick={() => onComplete?.(item.id, item.patient)}
              className="rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
            >
              {item.actionLabel}
            </button>
          ) : (
            <span className="rounded-xl bg-emerald-50 dark:bg-emerald-950/70 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              Completed
            </span>
          )}
        </div>
      </div>
    </article>
  );
}