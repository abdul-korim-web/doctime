"use client";

import React from "react";
import { ShieldCheck, ChevronDown } from "lucide-react";

// HIPAA security controls, session timeout, rotation policy, and IP allowlist card
export default function SecurityComplianceCard({ settings, onChange }) {
  return (
    <section
      id="security-compliance-card"
      aria-label="Security and HIPAA Compliance"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-4"
    >
      <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[#1D63B8] dark:text-sky-400" />
          <h2 className="text-sm sm:text-[15px] font-bold text-[#0B1F3A] dark:text-white">
            Security &amp; HIPAA Compliance
          </h2>
        </div>
        <span className="rounded-full bg-emerald-50 dark:bg-emerald-950/70 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-400">
          Enforced
        </span>
      </div>

      {/* Enforce 2FA */}
      <div className="flex items-center justify-between gap-4">
        <div className="leading-tight">
          <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
            Enforce 2FA for All Staff &amp; Physicians
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            Require hardware key or authenticator app on every login
          </p>
        </div>

        <button
          type="button"
          role="switch"
          id="enforce-2fa-toggle"
          aria-checked={settings.enforce2fa}
          onClick={() => onChange("enforce2fa", !settings.enforce2fa)}
          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
            settings.enforce2fa
              ? "bg-[#052946] dark:bg-sky-600"
              : "bg-slate-200 dark:bg-slate-700"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings.enforce2fa ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>

      {/* Timeout & Rotation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label
            htmlFor="session-timeout-select"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
          >
            Session Timeout Duration
          </label>
          <div className="relative">
            <select
              id="session-timeout-select"
              value={settings.sessionTimeout}
              onChange={(e) => onChange("sessionTimeout", e.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 pl-3 pr-8 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 cursor-pointer"
            >
              <option value="15 Minutes (HIPAA Standard)">
                15 Minutes (HIPAA Standard)
              </option>
              <option value="30 Minutes">30 Minutes</option>
              <option value="60 Minutes">60 Minutes</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          </div>
        </div>

        <div>
          <label
            htmlFor="password-rotation-select"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
          >
            Password Rotation Policy
          </label>
          <div className="relative">
            <select
              id="password-rotation-select"
              value={settings.passwordRotation}
              onChange={(e) => onChange("passwordRotation", e.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 pl-3 pr-8 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 cursor-pointer"
            >
              <option value="Every 90 Days">Every 90 Days</option>
              <option value="Every 60 Days">Every 60 Days</option>
              <option value="Every 180 Days">Every 180 Days</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          </div>
        </div>
      </div>

      {/* IP Allowlist */}
      <div className="pt-1 flex items-center justify-between gap-4">
        <div className="leading-tight">
          <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
            IP Allowlist for Root Admin Access{" "}
            <span className="text-[#1D63B8] dark:text-sky-400 font-semibold">
              Manage IPs
            </span>
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            Restrict root portal access to approved hospital VPNs
          </p>
        </div>

        <button
          type="button"
          role="switch"
          id="ip-allowlist-toggle"
          aria-checked={settings.ipAllowlist}
          onClick={() => onChange("ipAllowlist", !settings.ipAllowlist)}
          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
            settings.ipAllowlist
              ? "bg-[#052946] dark:bg-sky-600"
              : "bg-slate-200 dark:bg-slate-700"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings.ipAllowlist ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>
    </section>
  );
}