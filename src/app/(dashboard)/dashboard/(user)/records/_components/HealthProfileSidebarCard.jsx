import React from "react";
// import { ClipboardHeart, AlertTriangle, ShieldCheck } from "lucide-react";
import { Clipboard, Heart, TriangleAlert, ShieldCheck } from 'lucide-react';


// Server Component displaying patient clinical profile, allergies, and primary physician
export default function HealthProfileSidebarCard({ profile }) {
  const allergies = profile?.allergies || [];
  const pcp = profile?.primaryCare;

  return (
    <aside
      id="health-profile-allergies-card"
      aria-label="Health Profile and Allergies"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
    >
      {/* Card Header */}
      <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100 dark:border-slate-800">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-400">
          <Clipboard className="h-4 w-4" />
        </span>
        <h2 className="text-sm font-bold text-[#0B1F3A] dark:text-white leading-snug">
          Health Profile &amp;
          <br />
          Allergies
        </h2>
      </div>

      {/* Key Metrics Rows */}
      <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
        <div className="py-3.5 flex items-center justify-between gap-2">
          <span className="text-slate-500 dark:text-slate-400 font-medium">
            Blood Type
          </span>
          <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-xs font-bold text-[#0B1F3A] dark:text-white">
            {profile?.bloodType || "—"}
          </span>
        </div>

        <div className="py-3.5 flex items-center justify-between gap-2">
          <span className="text-slate-500 dark:text-slate-400 font-medium">
            Known Allergies
          </span>
          <div className="flex flex-wrap justify-end gap-1.5">
            {allergies.map((allergy) => (
              <span
                key={allergy}
                className="inline-flex items-center gap-1 rounded-md bg-rose-50 dark:bg-rose-950/70 px-2.5 py-1 text-[11px] font-semibold text-rose-600 dark:text-rose-400"
              >
                <TriangleAlert className="h-3 w-3" />
                <span>{allergy}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="py-3.5 flex items-center justify-between gap-2">
          <span className="text-slate-500 dark:text-slate-400 font-medium">
            Active Medications
          </span>
          <span className="text-sm font-bold text-[#0B1F3A] dark:text-white">
            {profile?.activeMedications ?? 0}
          </span>
        </div>

        {/* Primary Care Physician */}
        {pcp && (
          <div className="py-3.5 space-y-2">
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              Primary Care Physician
            </p>
            <div className="flex items-center gap-3 rounded-xl bg-slate-50/90 dark:bg-slate-800/70 p-2.5 border border-slate-100 dark:border-slate-800">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-100/80 dark:bg-sky-950 text-xs font-bold text-[#1D63B8] dark:text-sky-400">
                {pcp.initials}
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-xs font-bold text-[#0B1F3A] dark:text-white">
                  {pcp.name}
                </p>
                <p className="truncate text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {pcp.specialty}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Security Footer */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 text-[11px] font-medium text-slate-500 dark:text-slate-400">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-slate-400" />
        <span>{profile?.securityNote || "HIPAA Compliant & 256 Bit Encrypted"}</span>
      </div>
    </aside>
  );
}