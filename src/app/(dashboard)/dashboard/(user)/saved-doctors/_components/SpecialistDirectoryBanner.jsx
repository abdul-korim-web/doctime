import React from "react";
import Link from "next/link";
import { BriefcaseMedical, ArrowRight } from "lucide-react";

// Server Component callout banner linking to the full doctor directory
export default function SpecialistDirectoryBanner() {
  return (
    <section
      id="specialist-directory-banner"
      aria-label="Explore Doctor Directory"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:px-6 sm:py-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-400">
          <BriefcaseMedical className="h-5 w-5" />
        </span>

        <div className="min-w-0">
          <h2 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
            Looking for another specialist?
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Explore our full network of board certified physicians, surgeons, and primary care providers.
          </p>
        </div>
      </div>

      <Link
        href="/doctors"
        id="browse-find-doctor-directory-btn"
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors"
      >
        <span>Browse Find a Doctor Directory</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </section>
  );
}