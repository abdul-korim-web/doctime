import React from "react";
import Link from "next/link";
import { Microscope, FileText, Pill, Download } from "lucide-react";

const KIND_CONFIG = {
  lab: {
    icon: Microscope,
    style: "bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-400",
  },
  summary: {
    icon: FileText,
    style: "bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-400",
  },
  prescription: {
    icon: Pill,
    style: "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400",
  },
};

// Server Component displaying recent prescriptions and lab reports
export default function MedicalRecordsCard({ records = [] }) {
  return (
    <section
      id="records"
      className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
    >
      <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 dark:border-slate-800">
        <h2 className="text-[15px] font-bold text-[#0B1F3A] dark:text-white">
          Recent Medical Records &amp; Prescriptions
        </h2>
        <Link
          href="/dashboard/records"
          className="text-xs font-semibold text-[#1D63B8] dark:text-sky-400 hover:underline"
        >
          View All
        </Link>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {records.map((item) => {
          const cfg = KIND_CONFIG[item.kind] || KIND_CONFIG.summary;
          const Icon = cfg.icon;

          return (
            <div
              key={item.id}
              className="py-3.5 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${cfg.style}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <h3 className="truncate text-xs sm:text-[13px] font-bold text-[#0B1F3A] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                    {item.meta}
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 hover:bg-slate-50 dark:hover:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] dark:text-slate-200 transition-colors cursor-pointer"
              >
                <Download className="h-3.5 w-3.5 text-slate-500 dark:text-slate-300" />
                <span>Download / View</span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}