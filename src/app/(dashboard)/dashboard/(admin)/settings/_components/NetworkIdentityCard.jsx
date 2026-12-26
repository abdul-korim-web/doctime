"use client";

import React from "react";
import { Building2, ChevronDown } from "lucide-react";

// Network identity, timezone, and maintenance mode configuration card
export default function NetworkIdentityCard({ settings, onChange }) {
  return (
    <section
      id="network-identity-card"
      aria-label="Network and Portal Identity"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-4"
    >
      <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-[#1D63B8] dark:text-sky-400" />
          <h2 className="text-sm sm:text-[15px] font-bold text-[#0B1F3A] dark:text-white">
            Network &amp; Portal Identity
          </h2>
        </div>
        <span className="rounded-md bg-sky-50 dark:bg-sky-950/80 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#1D63B8] dark:text-sky-300">
          Core
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label
            htmlFor="org-name-input"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
          >
            Organization Name
          </label>
          <input
            id="org-name-input"
            type="text"
            value={settings.orgName}
            onChange={(e) => onChange("orgName", e.target.value)}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="support-email-input"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
          >
            Primary Support Email
          </label>
          <input
            id="support-email-input"
            type="email"
            value={settings.supportEmail}
            onChange={(e) => onChange("supportEmail", e.target.value)}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="default-timezone-select"
          className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
        >
          Default Timezone
        </label>
        <div className="relative">
          <select
            id="default-timezone-select"
            value={settings.timezone}
            onChange={(e) => onChange("timezone", e.target.value)}
            className="w-full appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 pl-3 pr-9 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 cursor-pointer"
          >
            <option value="America/Chicago (CST/CDT)">
              America/Chicago (CST/CDT)
            </option>
            <option value="America/New_York (EST/EDT)">
              America/New_York (EST/EDT)
            </option>
            <option value="Asia/Dhaka (BST +06:00)">
              Asia/Dhaka (BST +06:00)
            </option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
        </div>
      </div>

      <div className="pt-2 flex items-center justify-between gap-4">
        <div className="leading-tight">
          <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
            Maintenance Mode
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            Restrict non-admin access during scheduled upgrades
          </p>
        </div>

        <button
          type="button"
          role="switch"
          id="maintenance-mode-toggle"
          aria-checked={settings.maintenanceMode}
          onClick={() => onChange("maintenanceMode", !settings.maintenanceMode)}
          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
            settings.maintenanceMode
              ? "bg-[#052946] dark:bg-sky-600"
              : "bg-slate-200 dark:bg-slate-700"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings.maintenanceMode ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>
    </section>
  );
}