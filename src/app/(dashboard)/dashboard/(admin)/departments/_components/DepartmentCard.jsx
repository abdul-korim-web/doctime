"use client";

import React from "react";
import { HeartPulse, Stethoscope, Brain, Bone, Baby } from "lucide-react";

const ICON_MAP = {
  heart: HeartPulse,
  stethoscope: Stethoscope,
  brain: Brain,
  bone: Bone,
  baby: Baby,
};

// Individual department card displaying load badges, physician count, and capacity bar
export default function DepartmentCard({
  department,
  isSelected,
  onSelect,
  onAction,
}) {
  const Icon = ICON_MAP[department.icon] || Stethoscope;
  const isHighLoad = department.capacityPct >= 90;
  const isMaintenance = department.status === "Maintenance";

  const barColor = isMaintenance
    ? "bg-slate-400"
    : isHighLoad
    ? "bg-rose-600"
    : "bg-[#052946] dark:bg-sky-500";

  const capacityTextColor = isHighLoad
    ? "text-rose-600 dark:text-rose-400 font-semibold"
    : "text-slate-600 dark:text-slate-300 font-medium";

  return (
    <article
      id={`department-card-${department.id}`}
      onClick={onSelect}
      className={`rounded-2xl border bg-white dark:bg-slate-900 p-4 sm:p-5 transition-all cursor-pointer space-y-3.5 ${
        isSelected
          ? "border-[#052946] dark:border-sky-500 ring-1 ring-[#052946]/15 dark:ring-sky-500/20"
          : "border-slate-200/90 dark:border-slate-800 hover:border-sky-200 dark:hover:border-slate-700"
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="flex items-start gap-3.5 min-w-0">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-400">
            <Icon className="h-5 w-5" />
          </span>

          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm sm:text-[15px] font-bold text-[#0B1F3A] dark:text-white">
                {department.name}
              </h3>

              <span
                className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${
                  isMaintenance
                    ? "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    : "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400"
                }`}
              >
                {department.status}
              </span>

              {department.loadLabel && (
                <span className="rounded-full bg-rose-50 dark:bg-rose-950/70 px-2.5 py-0.5 text-[10.5px] font-semibold text-rose-600 dark:text-rose-400">
                  {department.loadLabel}
                </span>
              )}
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              {department.location} · {department.physiciansCount} Physicians
            </p>
          </div>
        </div>

        <div
          className="flex items-center gap-2 shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          {["Manage", "Roster", "Edit"].map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                onSelect?.();
                onAction?.(label);
              }}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 cursor-pointer"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Capacity Bar */}
      <div className="space-y-1.5">
        <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${barColor}`}
            style={{ width: `${Math.min(100, department.capacityPct)}%` }}
          />
        </div>
        <div className="flex justify-end">
          <span className={`text-[11px] ${capacityTextColor}`}>
            {department.capacityNote}
          </span>
        </div>
      </div>
    </article>
  );
}