"use client";

import React from "react";
import { Clock, Building2 } from "lucide-react";

const BADGE_STYLES = {
  emerald:
    "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400",
  sky: "bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-300",
  rose: "bg-rose-50 dark:bg-rose-950/70 text-rose-600 dark:text-rose-400",
};

// Individual physician applicant card inside the Root Admin verification queue
export default function ApplicantQueueCard({
  applicant,
  isSelected,
  onSelect,
  onApprove,
  onReject,
  onRunNpi,
  onViewCredentials,
}) {
  const badgeStyle = BADGE_STYLES[applicant.badgeTone] || BADGE_STYLES.sky;
  const needsNpiCheck = applicant.badge === "Pending NPI Check";
  const needsDocs = applicant.badge === "Pending License Upload";

  return (
    <article
      id={`applicant-card-${applicant.id}`}
      onClick={onSelect}
      className={`rounded-2xl border bg-white dark:bg-slate-900 p-4 sm:p-5 transition-all cursor-pointer ${
        isSelected
          ? "border-[#052946] dark:border-sky-500 ring-1 ring-[#052946]/15 dark:ring-sky-500/20"
          : "border-slate-200/90 dark:border-slate-800 hover:border-sky-200 dark:hover:border-slate-700"
      }`}
    >
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 dark:bg-sky-950/80 text-xs font-bold text-[#1D63B8] dark:text-sky-400">
            {applicant.initials}
          </span>

          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm sm:text-[15px] font-bold text-[#0B1F3A] dark:text-white">
                {applicant.name}
              </h3>
              <span
                className={`rounded-md px-2 py-0.5 text-[10.5px] font-semibold ${badgeStyle}`}
              >
                {applicant.badge}
              </span>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300">
              {applicant.specialty} · {applicant.license} · {applicant.npi}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px] text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                <span>{applicant.submitted}</span>
              </span>
              {applicant.affiliation && (
                <span className="inline-flex items-center gap-1">
                  <Building2 className="h-3.5 w-3.5" />
                  <span>{applicant.affiliation}</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div
          className="flex flex-wrap items-center gap-2 shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          {needsNpiCheck && (
            <button
              type="button"
              onClick={() => onRunNpi?.(applicant.id)}
              className="rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
            >
              Run NPI Check
            </button>
          )}

          {needsDocs && (
            <button
              type="button"
              onClick={() => onViewCredentials?.(applicant)}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 cursor-pointer"
            >
              Request Docs
            </button>
          )}

          <button
            type="button"
            onClick={() => onViewCredentials?.(applicant)}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 cursor-pointer"
          >
            View Credentials
          </button>

          {!needsNpiCheck && !needsDocs && (
            <button
              type="button"
              onClick={() => onApprove?.(applicant.id)}
              className="rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
            >
              Approve
            </button>
          )}

          <button
            type="button"
            onClick={() => onReject?.(applicant.id)}
            className="rounded-xl border border-rose-200 dark:border-rose-900 bg-white dark:bg-slate-900 hover:bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 cursor-pointer"
          >
            Reject
          </button>
        </div>
      </div>
    </article>
  );
}