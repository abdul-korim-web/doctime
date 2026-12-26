"use client";

import React, { useMemo, useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import PatientQueueCard from "./PatientQueueCard";

// Interactive queue filter bar, search, sorting, and patient list
export default function PatientQueueExplorer({
  initialQueue = [],
  completedCount = 8,
}) {
  const [queue, setQueue] = useState(initialQueue);
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [visitTypeFilter, setVisitTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("priority");
  const [notice, setNotice] = useState("");

  const waitingCount = queue.filter((p) => p.stage === "waiting").length;
  const inRoomCount = queue.filter((p) => p.stage === "in-room").length;
  const activeCount = waitingCount + inRoomCount;

  const tabs = [
    { key: "all", label: "All Active", count: activeCount },
    { key: "waiting", label: "Waiting", count: waitingCount },
    { key: "in-room", label: "In Room", count: inRoomCount },
    { key: "completed", label: "Completed", count: completedCount },
  ];

  const filteredQueue = useMemo(() => {
    const list = queue.filter((patient) => {
      if (activeTab === "waiting" && patient.stage !== "waiting") return false;
      if (activeTab === "in-room" && patient.stage !== "in-room") return false;
      if (activeTab === "completed" && patient.stage !== "completed") return false;

      if (visitTypeFilter !== "all" && patient.visitType !== visitTypeFilter) {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${patient.name} ${patient.mrn} ${patient.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    if (sortBy === "wait") {
      return [...list].sort(
        (a, b) => parseInt(b.waitLabel, 10) - parseInt(a.waitLabel, 10)
      );
    }

    return [...list].sort((a, b) => a.priorityScore - b.priorityScore);
  }, [queue, activeTab, visitTypeFilter, searchQuery, sortBy]);

  const handlePrimaryAction = (patient) => {
    if (patient.stage === "waiting") {
      setQueue((prev) =>
        prev.map((item) =>
          item.id === patient.id
            ? {
                ...item,
                stage: "in-room",
                status: "In Progress",
                waitSub: "In Room 3A",
                waitTone: "sky",
                primaryAction: "Resume Visit",
              }
            : item
        )
      );
      setNotice(`Started consultation for ${patient.name}.`);
      return;
    }

    setNotice(`Opened consultation workspace for ${patient.name}.`);
  };

  return (
    <section
      id="patient-queue-explorer"
      aria-label="Active Patient Queue"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-4"
    >
      {/* Stage Tabs */}
      <div className="flex flex-wrap items-center gap-1.5">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              id={`queue-tab-${tab.key}`}
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? "bg-[#052946] text-white dark:bg-sky-600 shadow-xs"
                  : "bg-slate-100/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search, Type Filter & Sort */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            id="queue-search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search patient by name, MRN, or reason..."
            aria-label="Search patient queue"
            className="w-full rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 pl-9 pr-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
          />
        </div>

        <div className="relative">
          <select
            id="queue-visit-type-select"
            value={visitTypeFilter}
            onChange={(e) => setVisitTypeFilter(e.target.value)}
            aria-label="Filter by visit type"
            className="appearance-none rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 pl-3 pr-8 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 focus:border-sky-500 focus:outline-none cursor-pointer"
          >
            <option value="all">All Visit Types</option>
            <option value="In-Person">In-Person</option>
            <option value="Video Telehealth">Video Telehealth</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
        </div>

        <div className="relative">
          <select
            id="queue-sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort queue"
            className="appearance-none rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 pl-3 pr-8 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 focus:border-sky-500 focus:outline-none cursor-pointer"
          >
            <option value="priority">Sort: Priority &amp; Wait Time</option>
            <option value="wait">Sort: Longest Wait</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
        </div>
      </div>

      {notice && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/90 dark:bg-sky-950/60 px-3.5 py-2 text-xs font-medium text-sky-900 dark:text-sky-200">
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

      {/* Queue Cards */}
      {filteredQueue.length === 0 ? (
        <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 p-8 text-center text-xs text-slate-500 dark:text-slate-400">
          No patients match the selected queue filter.
        </div>
      ) : (
        <div className="space-y-3">
          {filteredQueue.map((patient) => (
            <PatientQueueCard
              key={patient.id}
              patient={patient}
              onPrimaryAction={handlePrimaryAction}
              onOpenEmr={(p) => setNotice(`Opening EMR chart for ${p.name}.`)}
            />
          ))}
        </div>
      )}
    </section>
  );
}