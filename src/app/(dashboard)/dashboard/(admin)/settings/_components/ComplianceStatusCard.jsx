import React from "react";
import { ShieldCheck, CheckCircle2 } from "lucide-react";

// Server Component displaying HIPAA compliance score and active security controls
export default function ComplianceStatusCard({ badge, checks = [] }) {
  return (
    <aside
      id="compliance-status-card"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-4"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
          Compliance &amp; Security
        </h2>
        <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
      </div>

      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 px-3 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        <span>{badge}</span>
      </span>

      <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
        {checks.map((label) => (
          <li key={label} className="flex items-start gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}