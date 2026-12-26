    "use client";

import React from "react";
import { Video, ChevronDown } from "lucide-react";

// Telehealth gateway and appointment scheduling policy settings card
export default function TelehealthPoliciesCard({ settings, onChange }) {
  return (
    <section
      id="telehealth-policies-card"
      aria-label="Telehealth and Appointment Policies"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-4"
    >
      <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Video className="h-4 w-4 text-[#1D63B8] dark:text-sky-400" />
          <h2 className="text-sm sm:text-[15px] font-bold text-[#0B1F3A] dark:text-white">
            Telehealth &amp; Appointment Policies
          </h2>
        </div>
        <span className="rounded-md bg-sky-50 dark:bg-sky-950/80 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#1D63B8] dark:text-sky-300">
          Clinical
        </span>
      </div>

      {/* HD WebRTC Toggle */}
      <div className="flex items-center justify-between gap-4">
        <div className="leading-tight">
          <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
            HD WebRTC Video Gateway
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            Enable end-to-end encrypted 1080p clinical consultations
          </p>
        </div>

        <button
          type="button"
          role="switch"
          id="hd-webrtc-toggle"
          aria-checked={settings.hdWebrtc}
          onClick={() => onChange("hdWebrtc", !settings.hdWebrtc)}
          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
            settings.hdWebrtc
              ? "bg-[#052946] dark:bg-sky-600"
              : "bg-slate-200 dark:bg-slate-700"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings.hdWebrtc ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>

      {/* Slot Duration & Auto-Cancel */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label
            htmlFor="slot-duration-select"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
          >
            Default Consultation Slot Duration
          </label>
          <div className="relative">
            <select
              id="slot-duration-select"
              value={settings.slotDuration}
              onChange={(e) => onChange("slotDuration", e.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 pl-3 pr-8 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 cursor-pointer"
            >
              <option value="30 Minutes">30 Minutes</option>
              <option value="15 Minutes">15 Minutes</option>
              <option value="45 Minutes">45 Minutes</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          </div>
        </div>

        <div>
          <label
            htmlFor="auto-cancel-select"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
          >
            Auto-Cancel Unconfirmed Appointments after
          </label>
          <div className="relative">
            <select
              id="auto-cancel-select"
              value={settings.autoCancelAfter}
              onChange={(e) => onChange("autoCancelAfter", e.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 pl-3 pr-8 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 cursor-pointer"
            >
              <option value="24 Hours">24 Hours</option>
              <option value="12 Hours">12 Hours</option>
              <option value="48 Hours">48 Hours</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          </div>
        </div>
      </div>

      {/* Patient Self-Rescheduling */}
      <div className="pt-1 flex items-center justify-between gap-4">
        <div className="leading-tight">
          <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
            Allow Patient Self-Rescheduling
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
            Patients can reschedule up to 4 hours prior to visit
          </p>
        </div>

        <button
          type="button"
          role="switch"
          id="self-reschedule-toggle"
          aria-checked={settings.allowSelfRescheduling}
          onClick={() =>
            onChange("allowSelfRescheduling", !settings.allowSelfRescheduling)
          }
          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
            settings.allowSelfRescheduling
              ? "bg-[#052946] dark:bg-sky-600"
              : "bg-slate-200 dark:bg-slate-700"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings.allowSelfRescheduling ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>
    </section>
  );
}