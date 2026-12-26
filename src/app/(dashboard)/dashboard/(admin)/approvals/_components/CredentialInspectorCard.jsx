"use client";

import React, { useState } from "react";
import { CheckCircle2, ShieldCheck, SlidersHorizontal } from "lucide-react";

// Right-rail credential inspector for reviewing checks, notes, and granting portal access
export default function CredentialInspectorCard({
  applicant,
  onApproveWithNote,
}) {
  const [notes, setNotes] = useState("");

  if (!applicant) return null;

  return (
    <aside
      id="credential-inspector-card"
      aria-label="Credential Inspector"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-4"
    >
      <div className="flex items-start justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Credential Inspector
          </p>
          <h2 className="text-sm font-bold text-[#0B1F3A] dark:text-white mt-0.5">
            Selected Applicant: {applicant.name}
          </h2>
        </div>
        <SlidersHorizontal className="h-4 w-4 text-slate-400 shrink-0 mt-1" />
      </div>

      <div className="space-y-2.5">
        {(applicant.checks || []).map((check) => (
          <div
            key={check.title}
            className="rounded-xl border border-slate-100 dark:border-slate-800 bg-sky-50/60 dark:bg-slate-800/60 p-3 flex items-start justify-between gap-2.5"
          >
            <div className="leading-tight">
              <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
                {check.title}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                {check.detail}
              </p>
            </div>
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          </div>
        ))}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="admin-review-notes"
          className="block text-xs font-bold text-[#0B1F3A] dark:text-white"
        >
          Admin Review Notes
        </label>
        <textarea
          id="admin-review-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add internal verification notes or conditions..."
          className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-3 text-xs text-[#0B1F3A] dark:text-slate-100 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
        />
      </div>

      <button
        type="button"
        id="approve-grant-access-btn"
        onClick={() => {
          onApproveWithNote?.(applicant.id, notes.trim());
          setNotes("");
        }}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors cursor-pointer"
      >
        <ShieldCheck className="h-4 w-4" />
        <span>Approve &amp; Grant Portal Access</span>
      </button>
    </aside>
  );
}