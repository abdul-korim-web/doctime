"use client";

import React, { useState } from "react";
import { Bell } from "lucide-react";

const PREFERENCE_ITEMS = [
  {
    key: "appointmentReminders",
    title: "Appointment Reminders (SMS & Email)",
    description: "Receive reminders 24 hours and 2 hours before your visit.",
  },
  {
    key: "labResultsReady",
    title: "Lab Results Ready",
    description: "Get notified immediately when new diagnostic results are posted.",
  },
  {
    key: "prescriptionRefillAlerts",
    title: "Prescription Refill Alerts",
    description: "Alerts when your active prescriptions are due for renewal.",
  },
  {
    key: "telehealthLinkNotifications",
    title: "Telehealth Link Notifications",
    description: "Direct video consultation links sent 15 minutes prior to start.",
  },
];

// Notification switches card for patient alerts and reminders
export default function NotificationPreferencesCard({ initialPrefs }) {
  const [prefs, setPrefs] = useState({
    appointmentReminders: initialPrefs?.appointmentReminders ?? true,
    labResultsReady: initialPrefs?.labResultsReady ?? true,
    prescriptionRefillAlerts: initialPrefs?.prescriptionRefillAlerts ?? true,
    telehealthLinkNotifications: initialPrefs?.telehealthLinkNotifications ?? false,
  });

  const handleToggle = (key) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      id="notification-preferences-card"
      aria-label="Notification Preferences"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
    >
      {/* Header */}
      <div className="flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
        <Bell className="h-4 w-4 text-[#1D63B8] dark:text-sky-400" />
        <h2 className="text-sm sm:text-[15px] font-bold text-[#0B1F3A] dark:text-white">
          Notification Preferences
        </h2>
      </div>

      {/* Toggle Rows */}
      <div className="mt-2 divide-y divide-slate-100 dark:divide-slate-800">
        {PREFERENCE_ITEMS.map((item) => {
          const enabled = Boolean(prefs[item.key]);

          return (
            <div
              key={item.key}
              className="py-4 flex items-center justify-between gap-4"
            >
              <div className="space-y-0.5 min-w-0">
                <h3 className="text-xs sm:text-[13px] font-bold text-[#0B1F3A] dark:text-white">
                  {item.title}
                </h3>
                <p className="text-[11.5px] text-slate-500 dark:text-slate-400 leading-snug">
                  {item.description}
                </p>
              </div>

              <button
                type="button"
                role="switch"
                id={`notif-toggle-${item.key}`}
                aria-checked={enabled}
                aria-label={item.title}
                onClick={() => handleToggle(item.key)}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                  enabled
                    ? "bg-[#052946] dark:bg-sky-600"
                    : "bg-slate-200 dark:bg-slate-700"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    enabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}