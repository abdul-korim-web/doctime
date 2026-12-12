"use client";

import React from "react";
import {
  Building2,
  Video,
  Clock,
  Calendar,
  MapPin,
  Lock,
  Info,
  Navigation,
} from "lucide-react";

// Individual visit card displaying doctor details, schedule, status, and actions
export default function AppointmentVisitCard({ visit, onCancel, onNotice }) {
  const isConfirmed = visit.status === "Confirmed";
  const isPending = visit.status === "Pending";
  const isVideo = visit.visitType === "Video Telehealth";

  return (
    <article
      id={`visit-card-${visit.id}`}
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-colors hover:border-sky-200 dark:hover:border-slate-700"
    >
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        {/* Left Avatar & Visit Information */}
        <div className="flex items-start gap-3.5 min-w-0">
          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 dark:bg-sky-950/80 text-xs font-bold text-[#1D63B8] dark:text-sky-400">
            {visit.initials}
          </span>

          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm sm:text-[15px] font-bold text-[#0B1F3A] dark:text-white">
                {visit.doctor}
              </h3>

              {/* Visit Mode Badge */}
              <span className="inline-flex items-center gap-1 rounded-md bg-sky-50 dark:bg-sky-950/80 px-2 py-0.5 text-[11px] font-semibold text-[#1D63B8] dark:text-sky-300">
                {isVideo ? (
                  <Video className="h-3 w-3" />
                ) : (
                  <Building2 className="h-3 w-3" />
                )}
                <span>{visit.visitType}</span>
              </span>

              {/* Status Badge */}
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  isConfirmed
                    ? "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400"
                    : isPending
                    ? "bg-rose-50 dark:bg-rose-950/70 text-rose-600 dark:text-rose-400"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isConfirmed
                      ? "bg-emerald-500"
                      : isPending
                      ? "bg-rose-500"
                      : "bg-slate-400"
                  }`}
                />
                <span>{visit.status}</span>
              </span>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              {visit.specialty}
            </p>

            {/* Time & Location Row */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-0.5 text-xs text-slate-600 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                {isPending ? (
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                ) : (
                  <Clock className="h-3.5 w-3.5 text-slate-400" />
                )}
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {visit.timeLabel}
                </span>
              </span>

              <span className="inline-flex items-center gap-1.5">
                {isVideo ? (
                  <Lock className="h-3.5 w-3.5 text-slate-400" />
                ) : (
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                )}
                <span>{visit.location}</span>
              </span>
            </div>

            {/* Optional Pre-Visit Note Callout */}
            {visit.note && (
              <div className="mt-2 inline-flex flex-wrap items-center gap-1.5 rounded-lg border-l-2 border-[#0284C7] bg-sky-50/80 dark:bg-sky-950/50 px-3 py-1.5 text-[11.5px] font-medium text-[#0B1F3A] dark:text-sky-200">
                <Info className="h-3.5 w-3.5 shrink-0 text-[#0284C7] dark:text-sky-400" />
                <span>{visit.note}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Action Buttons */}
        <div className="flex flex-col items-end justify-between gap-2 shrink-0 self-end lg:self-start">
          <div className="flex flex-wrap items-center gap-2">
            {visit.primaryAction === "reschedule" ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onNotice?.(`Reschedule options opened for ${visit.doctor}.`)
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 transition-colors cursor-pointer"
                >
                  <Calendar className="h-3.5 w-3.5 text-slate-500" />
                  <span>Reschedule</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onNotice?.(`Directions opened for ${visit.location}.`)
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors cursor-pointer"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>Get Directions</span>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  disabled={isPending}
                  onClick={() =>
                    onNotice?.(`Joining secure video room with ${visit.doctor}.`)
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-800/50 px-3.5 py-2 text-xs font-semibold text-slate-400 dark:text-slate-500 disabled:cursor-not-allowed"
                >
                  <Video className="h-3.5 w-3.5" />
                  <span>Join Video Room</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onNotice?.(`Viewing details for ${visit.doctor}.`)
                  }
                  className="inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 transition-colors cursor-pointer"
                >
                  View Details
                </button>
              </>
            )}
          </div>

          {visit.bucket !== "cancelled" && (
            <button
              type="button"
              onClick={() => onCancel?.(visit.id, visit.doctor)}
              className="px-1 py-0.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </article>
  );
}