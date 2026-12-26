"use client";

import React, { useState } from "react";

const INITIAL_CONTROLS = [
  {
    key: "newDoctorRegistrations",
    title: "New Doctor Registrations",
    subtitle: "Allow public physician onboarding",
    enabled: true,
  },
  {
    key: "telehealthGateway",
    title: "Telehealth Video Gateway",
    subtitle: "HD WebRTC consultation rooms",
    enabled: true,
  },
  {
    key: "enforceStaff2FA",
    title: "Enforce 2FA for All Staff",
    subtitle: "Mandatory MFA on clinical portals",
    enabled: true,
  },
  {
    key: "maintenanceMode",
    title: "Maintenance Mode",
    subtitle: "Restrict non-admin network access",
    enabled: false,
  },
];

// Interactive platform-wide toggles for Root Admin control
export default function GlobalSystemControlsCard() {
  const [controls, setControls] = useState(INITIAL_CONTROLS);
  const [statusMessage, setStatusMessage] = useState("");

  const handleToggle = (key) => {
    setControls((prev) =>
      prev.map((item) => {
        if (item.key !== key) return item;
        const nextEnabled = !item.enabled;
        setStatusMessage(
          `${item.title} ${nextEnabled ? "enabled" : "disabled"}.`
        );
        return { ...item, enabled: nextEnabled };
      })
    );
  };

  return (
    <section
      id="system-controls"
      aria-label="Global System Controls"
      className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
    >
      <div className="pb-3.5 border-b border-slate-100 dark:border-slate-800">
        <h2 className="text-[15px] font-bold text-[#0B1F3A] dark:text-white">
          Global System Controls
        </h2>
      </div>

      {statusMessage && (
        <p className="mt-3 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 px-3 py-1.5 text-[11px] font-medium text-[#1D63B8] dark:text-sky-300">
          {statusMessage}
        </p>
      )}

      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {controls.map((control) => (
          <div
            key={control.key}
            className="py-3.5 flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <p className="text-xs sm:text-[13px] font-bold text-[#0B1F3A] dark:text-white">
                {control.title}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {control.subtitle}
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={control.enabled}
              aria-label={control.title}
              onClick={() => handleToggle(control.key)}
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                control.enabled
                  ? "bg-[#052946] dark:bg-sky-600"
                  : "bg-slate-200 dark:bg-slate-700"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
                  control.enabled ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
