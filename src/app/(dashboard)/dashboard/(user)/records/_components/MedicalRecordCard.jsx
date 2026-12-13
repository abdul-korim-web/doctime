"use client";

import React from "react";
import {
  FlaskConical,
  Pill,
  FileText,
  ScanLine,
  CheckCircle2,
  Calendar,
  Eye,
  Download,
  RefreshCw,
} from "lucide-react";

const CATEGORY_META = {
  lab: {
    icon: FlaskConical,
    badgeClass: "bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-300",
  },
  prescription: {
    icon: Pill,
    badgeClass: "bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300",
  },
  summary: {
    icon: FileText,
    badgeClass: "bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-300",
  },
  imaging: {
    icon: ScanLine,
    badgeClass: "bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-300",
  },
};

// Individual medical record card with type badge, status pill, metadata, and actions
export default function MedicalRecordCard({ record, onAction }) {
  const meta = CATEGORY_META[record.category] || CATEGORY_META.summary;
  const CategoryIcon = meta.icon;

  const isRefillAction = record.primaryAction === "Request Refill";

  return (
    <article
      id={`medical-record-card-${record.id}`}
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-colors hover:border-sky-200 dark:hover:border-slate-700"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        {/* Left Record Details */}
        <div className="space-y-2 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${meta.badgeClass}`}
            >
              <CategoryIcon className="h-3 w-3" />
              <span>{record.categoryLabel}</span>
            </span>

            {record.status && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/70 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-3 w-3" />
                <span>{record.status}</span>
              </span>
            )}
          </div>

          <h3 className="text-sm sm:text-[15px] font-bold text-[#0B1F3A] dark:text-white leading-snug">
            {record.title}
          </h3>

          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span>
              {record.date} · {record.provider}
              {record.location ? ` · ${record.location}` : ""}
            </span>
          </div>

          {record.supplyMeta && (
            <p className="text-[11.5px] font-medium text-slate-600 dark:text-slate-300">
              {record.supplyMeta}
            </p>
          )}
        </div>

        {/* Right Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 shrink-0 self-start">
          <button
            type="button"
            onClick={() => onAction?.(record, record.primaryAction)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors cursor-pointer"
          >
            {isRefillAction ? (
              <RefreshCw className="h-3.5 w-3.5" />
            ) : (
              <Eye className="h-3.5 w-3.5" />
            )}
            <span>{record.primaryAction}</span>
          </button>

          <button
            type="button"
            onClick={() => onAction?.(record, record.secondaryAction)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 transition-colors cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 text-slate-500 dark:text-slate-300" />
            <span>{record.secondaryAction}</span>
          </button>
        </div>
      </div>
    </article>
  );
}