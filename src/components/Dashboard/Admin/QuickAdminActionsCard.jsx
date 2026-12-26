"use client";

import React, { useState } from "react";
import { ShieldCheck, FileDown, Megaphone, ChevronRight } from "lucide-react";

const ADMIN_ACTIONS = [
  {
    id: "roles",
    label: "Manage Roles & Permissions",
    icon: ShieldCheck,
    feedback: "Role & RBAC permission matrix ready for review.",
  },
  {
    id: "export",
    label: "Export HIPAA Audit Report",
    icon: FileDown,
    feedback: "Prepared encrypted HIPAA audit report bundle (CSV / JSON).",
  },
  {
    id: "broadcast",
    label: "Broadcast Network Notice",
    icon: Megaphone,
    feedback: "Network broadcast composer opened for clinical staff.",
  },
];

// Interactive Quick Admin Actions sidebar card
export default function QuickAdminActionsCard() {
  const [notice, setNotice] = useState("");

  return (
    <section
      id="quick-admin-actions"
      aria-label="Quick Admin Actions"
      className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
    >
      <div className="pb-3.5 border-b border-slate-100 dark:border-slate-800">
        <h2 className="text-[15px] font-bold text-[#0B1F3A] dark:text-white">
          Quick Admin Actions
        </h2>
      </div>

      <div className="mt-3.5 space-y-2.5">
        {ADMIN_ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              type="button"
              onClick={() => setNotice(action.feedback)}
              className="w-full flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 hover:bg-sky-50/80 dark:hover:bg-slate-800 hover:border-sky-200 dark:hover:border-slate-600 px-3.5 py-2.5 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon className="h-4 w-4 shrink-0 text-[#1D63B8] dark:text-sky-400" />
                <span className="truncate">{action.label}</span>
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
            </button>
          );
        })}
      </div>

      {notice && (
        <p className="mt-3 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 px-3 py-2 text-[11px] font-medium text-[#1D63B8] dark:text-sky-300">
          {notice}
        </p>
      )}
    </section>
  );
}
