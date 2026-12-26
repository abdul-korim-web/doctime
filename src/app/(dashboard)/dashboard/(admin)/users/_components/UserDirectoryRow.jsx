"use client";

import React from "react";

const STATUS_BADGE = {
  Active:
    "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400",
  "Pending Verification":
    "bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-300",
  Suspended:
    "bg-rose-50 dark:bg-rose-950/70 text-rose-600 dark:text-rose-400",
};

// Individual account row in the Root Admin user directory
export default function UserDirectoryRow({
  user,
  isSelected,
  onSelect,
  onToggleSuspend,
  onActionNotice,
}) {
  const isSuspended = user.status === "Suspended";
  const statusClass = STATUS_BADGE[user.status] || STATUS_BADGE.Active;

  return (
    <div
      id={`directory-row-${user.id}`}
      onClick={onSelect}
      className={`px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors cursor-pointer ${
        isSelected
          ? "bg-sky-50/70 dark:bg-sky-950/40"
          : "hover:bg-slate-50/80 dark:hover:bg-slate-800/40"
      }`}
    >
      <div className="flex items-start gap-3.5 min-w-0">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-100/80 dark:bg-sky-950 text-xs font-bold text-[#052946] dark:text-sky-300">
          {user.initials}
        </span>

        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
              {user.name}
            </h3>
            <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10.5px] font-semibold text-slate-600 dark:text-slate-300">
              {user.roleBadge}
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${statusClass}`}
            >
              {user.status}
            </span>
            <span className="text-[11px] text-slate-400">{user.activity}</span>
          </div>

          <p className="text-[11.5px] text-slate-500 dark:text-slate-400 truncate">
            {user.code} · {user.email}
          </p>
        </div>
      </div>

      <div
        className="flex items-center gap-3 text-xs font-semibold shrink-0 self-end sm:self-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => {
            onSelect?.();
            onActionNotice?.(`Inspecting profile for ${user.name}.`);
          }}
          className="text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] cursor-pointer"
        >
          View Profile
        </button>
        <button
          type="button"
          onClick={() => {
            onSelect?.();
            onActionNotice?.(`Ready to edit role for ${user.name}.`);
          }}
          className="text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] cursor-pointer"
        >
          Edit Role
        </button>
        <button
          type="button"
          onClick={() => onToggleSuspend?.(user.id)}
          className={`cursor-pointer ${
            isSuspended
              ? "text-emerald-600 dark:text-emerald-400 hover:underline"
              : "text-rose-600 dark:text-rose-400 hover:underline"
          }`}
        >
          {isSuspended ? "Reactivate" : "Suspend"}
        </button>
      </div>
    </div>
  );
}