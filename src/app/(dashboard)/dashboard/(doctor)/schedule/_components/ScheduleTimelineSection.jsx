"use client";

import React from "react";
import { Coffee } from "lucide-react";
import ScheduleAppointmentCard from "./ScheduleAppointmentCard";

// Renders daily appointments and break blocks across timeline, list, or compact calendar view
export default function ScheduleTimelineSection({
  items = [],
  viewMode = "timeline",
  onCompleteVisit,
  onNotice,
}) {
  if (viewMode === "calendar") {
    const slots = ["08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", "12:30 PM", "02:15 PM", "03:45 PM", "05:00 PM"];
    return (
      <section
        id="schedule-calendar-grid"
        className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 grid grid-cols-2 sm:grid-cols-4 gap-3"
      >
        {slots.map((slot) => {
          const match = items.find((i) => i.hour === slot);
          return (
            <div
              key={slot}
              className="rounded-xl border border-slate-200/80 dark:border-slate-800 p-3 min-h-[96px] flex flex-col justify-between"
            >
              <span className="text-[11px] font-bold text-slate-500">{slot}</span>
              {match ? (
                <p className="text-xs font-bold text-[#0B1F3A] dark:text-white mt-2">
                  {match.kind === "break" ? match.title : match.patient}
                </p>
              ) : (
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                  Open Slot
                </span>
              )}
            </div>
          );
        })}
      </section>
    );
  }

  return (
    <section
      id="schedule-timeline-section"
      aria-label="Daily Schedule Timeline"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-4"
    >
      {items.length === 0 ? (
        <div className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
          No consultations match the selected filter.
        </div>
      ) : (
        items.map((entry) => {
          if (entry.kind === "break") {
            return (
              <div
                key={entry.id}
                className="flex flex-col sm:flex-row sm:items-center gap-3 py-1"
              >
                <div className="w-20 shrink-0 text-xs font-bold text-slate-400">
                  {entry.hour}
                </div>
                <div className="flex-1 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-800/50 px-4 py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Coffee className="h-4 w-4 text-slate-500" />
                    <div>
                      <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
                        {entry.title}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {entry.note}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {entry.timeRange}
                  </span>
                </div>
              </div>
            );
          }

          return (
            <div
              key={entry.id}
              className="flex flex-col sm:flex-row sm:items-start gap-3"
            >
              {viewMode === "timeline" && (
                <div className="w-20 shrink-0 pt-3 text-xs font-bold text-slate-500 dark:text-slate-400">
                  {entry.hour}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <ScheduleAppointmentCard
                  item={entry}
                  onComplete={onCompleteVisit}
                  onNotice={onNotice}
                />
              </div>
            </div>
          );
        })
      )}
    </section>
  );
}