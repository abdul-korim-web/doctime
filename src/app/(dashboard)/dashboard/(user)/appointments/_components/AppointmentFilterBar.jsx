"use client";

import React, { useMemo, useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import ScheduledVisitsSection from "./ScheduledVisitsSection";

const TABS = [
  { key: "upcoming", label: "Upcoming", count: 2 },
  { key: "pending", label: "Pending", count: 1 },
  { key: "past", label: "Past Visits", count: 14 },
  { key: "cancelled", label: "Cancelled", count: null },
];

// Interactive filter bar for tabs, search query, visit type, and date window
export default function AppointmentFilterBar({ initialVisits = [] }) {
  const [visits, setVisits] = useState(initialVisits);
  const [activeTab, setActiveTab] = useState("upcoming");
  const [searchQuery, setSearchQuery] = useState("");
  const [visitTypeFilter, setVisitTypeFilter] = useState("all");
  const [dateRangeFilter, setDateRangeFilter] = useState("30d");
  const [statusBanner, setStatusBanner] = useState("");

  const handleCancelVisit = (id, doctorName) => {
    setVisits((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: "Cancelled", bucket: "cancelled" }
          : item
      )
    );
    setStatusBanner(`Appointment with ${doctorName} moved to Cancelled.`);
  };

  const filteredVisits = useMemo(() => {
    return visits.filter((item) => {
      if (activeTab === "upcoming") {
        if (item.bucket !== "upcoming" && item.bucket !== "pending") return false;
      } else if (item.bucket !== activeTab) {
        return false;
      }

      if (visitTypeFilter !== "all" && item.visitType !== visitTypeFilter) {
        return false;
      }

      if (dateRangeFilter === "30d" && item.dateWindow === "90d" && !searchQuery.trim()) {
        // Keep items visible unless strictly filtered out by search/type
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${item.doctor} ${item.specialty} ${item.location}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }, [visits, activeTab, visitTypeFilter, dateRangeFilter, searchQuery]);

  const upcomingBadgeCount = visits.filter(
    (v) => v.bucket === "upcoming" || v.bucket === "pending"
  ).length;
  const pendingBadgeCount = visits.filter((v) => v.bucket === "pending").length;

  return (
    <div className="space-y-6">
      {/* Filter Toolbar */}
      <section
        id="appointments-filter-bar"
        aria-label="Filter Appointments"
        className="rounded-2xl border border-sky-100/90 dark:border-slate-800 bg-[#F7FAFF] dark:bg-slate-900/90 p-3 sm:p-3.5 flex flex-col xl:flex-row xl:items-center justify-between gap-3"
      >
        {/* Status Tabs */}
        <div
          role="tablist"
          aria-label="Appointment status tabs"
          className="flex flex-wrap items-center gap-1.5"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            const dynamicCount =
              tab.key === "upcoming"
                ? upcomingBadgeCount
                : tab.key === "pending"
                ? pendingBadgeCount
                : tab.count;

            return (
              <button
                key={tab.key}
                type="button"
                id={`appt-tab-${tab.key}`}
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-white dark:bg-slate-800 text-[#0B1F3A] dark:text-white shadow-xs border border-sky-100 dark:border-slate-700"
                    : "text-slate-600 dark:text-slate-400 hover:bg-white/60 dark:hover:bg-slate-800/50 hover:text-[#0B1F3A] dark:hover:text-slate-200"
                }`}
              >
                <span>{tab.label}</span>
                {dynamicCount !== null && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                      isActive
                        ? "bg-sky-100/90 dark:bg-sky-950 text-[#1D63B8] dark:text-sky-400"
                        : "bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    {dynamicCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Search & Select Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-56">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              id="appt-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by doctor, specialt"
              aria-label="Search by doctor or specialty"
              className="w-full rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 pl-8.5 pr-3 py-1.5 text-xs text-[#0B1F3A] dark:text-slate-100 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div className="relative">
            <select
              id="appt-type-select"
              value={visitTypeFilter}
              onChange={(e) => setVisitTypeFilter(e.target.value)}
              aria-label="Filter by visit type"
              className="appearance-none rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 pl-3 pr-8 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 focus:border-sky-500 focus:outline-none cursor-pointer"
            >
              <option value="all">All Types</option>
              <option value="In-Person Visit">In-Person Visit</option>
              <option value="Video Telehealth">Video Telehealth</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          </div>

          <div className="relative">
            <select
              id="appt-range-select"
              value={dateRangeFilter}
              onChange={(e) => setDateRangeFilter(e.target.value)}
              aria-label="Filter by date window"
              className="appearance-none rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 pl-3 pr-8 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 focus:border-sky-500 focus:outline-none cursor-pointer"
            >
              <option value="30d">Next 30 Days</option>
              <option value="90d">Next 90 Days</option>
              <option value="all">All Dates</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          </div>
        </div>
      </section>

      {statusBanner && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/90 dark:bg-sky-950/60 px-4 py-2.5 text-xs font-medium text-sky-900 dark:text-sky-200">
          <span>{statusBanner}</span>
          <button
            type="button"
            onClick={() => setStatusBanner("")}
            className="text-xs font-bold hover:underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Scheduled & Pending Visits Section */}
      <ScheduledVisitsSection
        visits={filteredVisits}
        onCancelVisit={handleCancelVisit}
        onActionNotice={setStatusBanner}
      />
    </div>
  );
}