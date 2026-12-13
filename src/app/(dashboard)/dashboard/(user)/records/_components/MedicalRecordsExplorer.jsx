"use client";

import React, { useMemo, useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import MedicalRecordCard from "./MedicalRecordCard";

const CATEGORY_TABS = [
  { key: "all", label: "All Records", count: 8 },
  { key: "lab", label: "Lab Results", count: 3 },
  { key: "prescription", label: "Prescriptions", count: 2 },
  { key: "summary", label: "Visit Summaries", count: 2 },
  { key: "imaging", label: "Imaging & Scans", count: 1 },
];

// Interactive filter bar and list container for medical records
export default function MedicalRecordsExplorer({ initialRecords = [] }) {
  const [records, setRecords] = useState(initialRecords);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProvider, setSelectedProvider] = useState("all");
  const [timeWindow, setTimeWindow] = useState("6m");
  const [notice, setNotice] = useState("");

  const providers = useMemo(() => {
    const unique = Array.from(new Set(records.map((r) => r.provider)));
    return unique;
  }, [records]);

  const filteredRecords = useMemo(() => {
    return records.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }

      if (selectedProvider !== "all" && item.provider !== selectedProvider) {
        return false;
      }

      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const combined = `${item.title} ${item.provider} ${item.categoryLabel} ${item.location}`.toLowerCase();
        if (!combined.includes(q)) return false;
      }

      return true;
    });
  }, [records, activeCategory, selectedProvider, searchTerm, timeWindow]);

  const handleRecordAction = (record, actionLabel) => {
    if (actionLabel === "Request Refill") {
      setRecords((prev) =>
        prev.map((item) =>
          item.id === record.id
            ? { ...item, supplyMeta: "Refill requested · Pending pharmacy review" }
            : item
        )
      );
      setNotice(`Refill request submitted for ${record.title}.`);
      return;
    }

    setNotice(`${actionLabel} opened for "${record.title}".`);
  };

  return (
    <div id="medical-records-explorer" className="space-y-4">
      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Medical record categories"
        className="flex flex-wrap items-center gap-2"
      >
        {CATEGORY_TABS.map((tab) => {
          const isActive = activeCategory === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              id={`record-tab-${tab.key}`}
              onClick={() => setActiveCategory(tab.key)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? "bg-[#052946] text-white shadow-xs dark:bg-sky-600"
                  : "border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
            >
              <span>
                {tab.label} ({tab.count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Search & Dropdown Filters Row */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            id="records-search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by test, medication, or doctor..."
            aria-label="Search medical records"
            className="w-full rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-900 pl-9 pr-3.5 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="relative">
            <select
              id="records-provider-select"
              value={selectedProvider}
              onChange={(e) => setSelectedProvider(e.target.value)}
              aria-label="Filter by provider"
              className="appearance-none rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-900 pl-3.5 pr-8 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 focus:border-sky-500 focus:outline-none cursor-pointer"
            >
              <option value="all">All Providers</option>
              {providers.map((doc) => (
                <option key={doc} value={doc}>
                  {doc}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          </div>

          <div className="relative">
            <select
              id="records-range-select"
              value={timeWindow}
              onChange={(e) => setTimeWindow(e.target.value)}
              aria-label="Filter by time period"
              className="appearance-none rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-900 pl-3.5 pr-8 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 focus:border-sky-500 focus:outline-none cursor-pointer"
            >
              <option value="6m">Last 6 Months</option>
              <option value="12m">Last 12 Months</option>
              <option value="all">All Time</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          </div>
        </div>
      </div>

      {notice && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/90 dark:bg-sky-950/60 px-4 py-2.5 text-xs font-medium text-sky-900 dark:text-sky-200">
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice("")}
            className="text-xs font-bold hover:underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Filtered Record Cards */}
      {filteredRecords.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-xs text-slate-500 dark:text-slate-400">
          No medical records match your current search or filter criteria.
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredRecords.map((record) => (
            <MedicalRecordCard
              key={record.id}
              record={record}
              onAction={handleRecordAction}
            />
          ))}
        </div>
      )}
    </div>
  );
}