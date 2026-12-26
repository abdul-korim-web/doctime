"use client";

import React from "react";
import { MapPin, Video, Activity, FileText } from "lucide-react";

const WAIT_TONE_MAP = {
  rose: "bg-rose-50 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border-rose-100 dark:border-rose-900/60",
  sky: "bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-300 border-sky-100 dark:border-sky-900/60",
  slate:
    "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200/70 dark:border-slate-700",
};

const STATUS_BADGE_MAP = {
  Urgent: "bg-rose-50 dark:bg-rose-950/70 text-rose-600 dark:text-rose-400",
  "In Progress":
    "bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-300",
  Confirmed:
    "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400",
  "Checked In":
    "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300",
};

// Individual patient queue card with wait timer, MRN, vitals, and consultation actions
export default function PatientQueueCard({
  patient,
  onPrimaryAction,
  onOpenEmr,
}) {
  const waitClass = WAIT_TONE_MAP[patient.waitTone] || WAIT_TONE_MAP.slate;
  const statusClass =
    STATUS_BADGE_MAP[patient.status] || STATUS_BADGE_MAP["Checked In"];
  const isVideo = patient.visitType === "Video Telehealth";

  return (
    <article
      id={`patient-queue-card-${patient.id}`}
      className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 transition-colors hover:border-sky-200 dark:hover:border-slate-700"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Left: Wait Box + Patient Info */}
        <div className="flex items-start gap-3.5 min-w-0">
          <div
            className={`w-[76px] shrink-0 rounded-xl border px-2 py-2.5 text-center leading-tight ${waitClass}`}
          >
            <p className="text-xs font-bold">{patient.waitLabel}</p>
            <p className="mt-0.5 text-[10px] font-medium opacity-90">
              {patient.waitSub}
            </p>
          </div>

          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                {patient.name}
              </h3>
              <span className="text-[11px] font-medium text-slate-400">
                {patient.mrn}
              </span>
              <span
                className={`rounded-md px-2 py-0.5 text-[10.5px] font-semibold ${statusClass}`}
              >
                {patient.status}
              </span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300">
              {patient.summary}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <span className="inline-flex items-center gap-1 rounded-md bg-sky-50/90 dark:bg-sky-950/70 px-2.5 py-1 text-[11px] font-semibold text-[#1D63B8] dark:text-sky-300">
                {isVideo ? (
                  <Video className="h-3 w-3" />
                ) : (
                  <MapPin className="h-3 w-3" />
                )}
                <span>{patient.location}</span>
              </span>

              {patient.vitals && (
                <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                  <Activity className="h-3 w-3 text-slate-500" />
                  <span>{patient.vitals}</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 shrink-0 self-end lg:self-center">
          <button
            type="button"
            onClick={() => onOpenEmr?.(patient)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800 px-3 py-2 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 transition-colors cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5 text-slate-500" />
            <span>Open EMR</span>
          </button>

          <button
            type="button"
            onClick={() => onPrimaryAction?.(patient)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors cursor-pointer"
          >
            {isVideo && <Video className="h-3.5 w-3.5" />}
            <span>{patient.primaryAction}</span>
          </button>
        </div>
      </div>
    </article>
  );
}