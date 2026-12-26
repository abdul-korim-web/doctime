"use client";

import React, { useState } from "react";
import { AlertTriangle, Download, RotateCcw } from "lucide-react";

// Client actions card for exporting JSON config or resetting defaults
export default function SystemActionsCard({ defaultConfig }) {
  const [statusText, setStatusText] = useState("");

  const handleExportJson = () => {
    const payload = JSON.stringify(defaultConfig || {}, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "doctime-global-config.json";
    link.click();
    URL.revokeObjectURL(url);
    setStatusText("Exported system configuration JSON.");
  };

  return (
    <aside
      id="system-actions-card"
      className="rounded-2xl border border-rose-200/90 dark:border-rose-900/70 bg-white dark:bg-slate-900 p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-3.5"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-rose-600 dark:text-rose-400">
          System Actions
        </h2>
        <AlertTriangle className="h-4 w-4 text-rose-500" />
      </div>

      <div className="space-y-2.5">
        <button
          type="button"
          id="export-config-json-btn"
          onClick={handleExportJson}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 cursor-pointer"
        >
          <Download className="h-3.5 w-3.5 text-slate-500" />
          <span>Export System Configuration (JSON)</span>
        </button>

        <button
          type="button"
          id="reset-defaults-btn"
          onClick={() =>
            setStatusText("Default system policies restored in preview.")
          }
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 dark:border-rose-900 bg-white dark:bg-slate-900 hover:bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-600 dark:text-rose-400 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset to Defaults</span>
        </button>
      </div>

      {statusText && (
        <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
          {statusText}
        </p>
      )}
    </aside>
  );
}