"use client";

import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, ChevronDown, Plus } from "lucide-react";
import ScheduleTimelineSection from "./ScheduleTimelineSection";

const VIEW_MODES = [
  { key: "timeline", label: "Timeline" },
  { key: "list", label: "List View" },
  { key: "calendar", label: "Calendar" },
];

const DATE_LABELS = [
  "Fri, Dec 25, 2026",
  "Sat, Dec 26, 2026",
  "Sun, Dec 27, 2026",
];

// Client toolbar managing date navigation, view mode tabs, filters, and slot blocking
export default function ScheduleToolbar({ initialItems = [] }) {
  const [items, setItems] = useState(initialItems);
  const [dateIndex, setDateIndex] = useState(1);
  const [viewMode, setViewMode] = useState("timeline");
  const [visitType, setVisitType] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [banner, setBanner] = useState("");

  const filteredItems = useMemo(() => {
    return items.filter((entry) => {
      if (entry.kind === "break") return viewMode !== "list";

      if (visitType !== "all" && entry.visitType !== visitType) {
        return false;
      }
      if (statusFilter !== "all" && entry.status !== statusFilter) {
        return false;
      }
      return true;
    });
  }, [items, viewMode, visitType, statusFilter]);

  const handleAddBreakSlot = () => {
    const newSlot = {
      id: `break-${Date.now()}`,
      hour: "04:45 PM",
      timeRange: "04:45 PM – 05:15 PM",
      title: "Admin & Charting Block",
      note: "Added manually by physician",
      kind: "break",
    };
    setItems((prev) => [...prev, newSlot]);
    setBanner("Blocked 04:45 PM – 05:15 PM for charting.");
  };

  const handleCompleteVisit = (id, patientName) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "Completed" } : item
      )
    );
    setBanner(`Marked consultation with ${patientName} as Completed.`);
  };

  return (
    <div className="space-y-4">
      <section
        id="schedule-toolbar"
        aria-label="Schedule Date and Filters"
        className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)] flex flex-col lg:flex-row lg:items-center justify-between gap-3"
      >
        {/* Date Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/70">
            <button
              type="button"
              onClick={() => setDateIndex((i) => Math.max(0, i - 1))}
              aria-label="Previous day"
              className="p-2 text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span className="px-2.5 text-xs font-bold text-[#0B1F3A] dark:text-white">
              {DATE_LABELS[dateIndex]}
            </span>
            <button
              type="button"
              onClick={() =>
                setDateIndex((i) => Math.min(DATE_LABELS.length - 1, i + 1))
              }
              aria-label="Next day"
              className="p-2 text-slate-600 dark:text-slate-300 hover:text-[#0B1F3A] cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setDateIndex(1)}
            className="rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
          >
            Today
          </button>

          {/* Segmented View Tabs */}
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
            {VIEW_MODES.map((mode) => (
              <button
                key={mode.key}
                type="button"
                id={`schedule-view-${mode.key}`}
                onClick={() => setViewMode(mode.key)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition-all cursor-pointer ${
                  viewMode === mode.key
                    ? "bg-white dark:bg-slate-900 text-[#0B1F3A] dark:text-white shadow-2xs"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        {/* Filters & Block Slot */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <select
              value={visitType}
              onChange={(e) => setVisitType(e.target.value)}
              aria-label="Filter by visit type"
              className="appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 pl-3 pr-8 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <option value="all">All Visits</option>
              <option value="In-Person Visit">In-Person</option>
              <option value="Video Telehealth">Video Telehealth</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          </div>

          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
              className="appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 pl-3 pr-8 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          </div>

          <button
            type="button"
            onClick={handleAddBreakSlot}
            className="inline-flex items-center gap-1 rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Block Slot</span>
          </button>
        </div>
      </section>

      {banner && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/90 dark:bg-sky-950/60 px-4 py-2 text-xs font-medium text-sky-900 dark:text-sky-200">
          <span>{banner}</span>
          <button
            type="button"
            onClick={() => setBanner("")}
            className="font-bold hover:underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      <ScheduleTimelineSection
        items={filteredItems}
        viewMode={viewMode}
        onCompleteVisit={handleCompleteVisit}
        onNotice={setBanner}
      />
    </div>
  );
}