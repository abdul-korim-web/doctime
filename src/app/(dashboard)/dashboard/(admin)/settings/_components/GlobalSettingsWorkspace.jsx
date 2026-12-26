"use client";

import React, { useState } from "react";
import NetworkIdentityCard from "./NetworkIdentityCard";
import SecurityComplianceCard from "./SecurityComplianceCard";
import TelehealthPoliciesCard from "./TelehealthPoliciesCard";

const SETTINGS_TABS = [
  { key: "general", label: "General & Network" },
  { key: "security", label: "Security & HIPAA" },
  { key: "telehealth", label: "Telehealth & Scheduling" },
  { key: "notifications", label: "Notifications & Alerts" },
  { key: "integrations", label: "Integrations & API" },
];

// Client workspace managing category tabs, shared settings state, and save feedback
export default function GlobalSettingsWorkspace({ initialSettings }) {
  const [activeTab, setActiveTab] = useState("general");
  const [settings, setSettings] = useState(initialSettings);
  const [notice, setNotice] = useState("");

  const handleChange = (field, value) => {
    setSettings((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveSection = (sectionName) => {
    setNotice(`${sectionName} settings saved.`);
  };

  return (
    <div id="global-settings-workspace" className="space-y-4">
      {/* Category Tabs */}
      <div
        role="tablist"
        aria-label="Global Settings Sections"
        className="flex flex-wrap items-center gap-1.5"
      >
        {SETTINGS_TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              id={`settings-tab-${tab.key}`}
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? "bg-[#052946] text-white dark:bg-sky-600 shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-900 hover:text-[#0B1F3A]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {notice && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/90 dark:bg-sky-950/60 px-4 py-2.5 text-xs font-medium text-sky-900 dark:text-sky-200">
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice("")}
            className="font-bold hover:underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Active Section Cards */}
      {(activeTab === "general" || activeTab === "notifications" || activeTab === "integrations") && (
        <NetworkIdentityCard
          settings={settings}
          onChange={handleChange}
          onSave={() => handleSaveSection("Network & Portal Identity")}
        />
      )}

      {(activeTab === "general" || activeTab === "security") && (
        <SecurityComplianceCard
          settings={settings}
          onChange={handleChange}
          onSave={() => handleSaveSection("Security & HIPAA Compliance")}
        />
      )}

      {(activeTab === "general" || activeTab === "telehealth") && (
        <TelehealthPoliciesCard
          settings={settings}
          onChange={handleChange}
          onSave={() => handleSaveSection("Telehealth & Appointment Policies")}
        />
      )}
    </div>
  );
}