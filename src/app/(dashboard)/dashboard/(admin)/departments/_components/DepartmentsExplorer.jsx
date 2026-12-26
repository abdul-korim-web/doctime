"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, Download, ChevronLeft, ChevronRight } from "lucide-react";
import DepartmentCard from "./DepartmentCard";
import SelectedDepartmentInspector from "./SelectedDepartmentInspector";

const FILTER_TABS = [
  { key: "all", label: "All Departments", count: 18 },
  { key: "main", label: "Main Campus", count: 10 },
  { key: "outpatient", label: "Outpatient Clinics", count: 6 },
  { key: "telehealth", label: "Telehealth Hubs", count: 2 },
];

// Client explorer managing tabs, status/sort filters, CSV export, list, and inspector sync
export default function DepartmentsExplorer({
  initialDepartments = [],
  totalDepartmentsCount = 18,
}) {
  const [departments, setDepartments] = useState(initialDepartments);
  const [activeTab, setActiveTab] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("capacity");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedId, setSelectedId] = useState("dept-internal");
  const [notice, setNotice] = useState("");

  const filteredDepartments = useMemo(() => {
    const list = departments.filter((dept) => {
      if (activeTab !== "all" && dept.wing !== activeTab) return false;
      if (statusFilter !== "all" && dept.status !== statusFilter) return false;
      return true;
    });

    if (sortBy === "name") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return [...list].sort((a, b) => b.capacityPct - a.capacityPct);
  }, [departments, activeTab, statusFilter, sortBy]);

  const selectedDepartment = useMemo(() => {
    return (
      departments.find((d) => d.id === selectedId) ||
      filteredDepartments[0] ||
      departments[0]
    );
  }, [departments, filteredDepartments, selectedId]);

  const handleSaveDepartment = (updatedDept) => {
    setDepartments((prev) =>
      prev.map((d) => (d.id === updatedDept.id ? updatedDept : d))
    );
    setNotice(`Saved configuration for ${updatedDept.name}.`);
  };

  const handleTogglePauseBookings = (deptId) => {
    setDepartments((prev) =>
      prev.map((d) => {
        if (d.id !== deptId) return d;
        const nextAccepting = !d.acceptingBookings;
        setNotice(
          `${nextAccepting ? "Resumed" : "Paused"} bookings for ${d.name}.`
        );
        return {
          ...d,
          acceptingBookings: nextAccepting,
          status: nextAccepting ? "Active" : "Maintenance",
        };
      })
    );
  };

  const handleExportDirectory = () => {
    const headers = [
      "Department",
      "Location",
      "Status",
      "Physicians",
      "Capacity %",
      "Daily Slot Limit",
    ];
    const rows = filteredDepartments.map((d) =>
      [
        d.name,
        d.location,
        d.status,
        d.physiciansCount,
        `${d.capacityPct}%`,
        d.dailySlotLimit,
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "doctime-departments-directory.csv";
    link.click();
    URL.revokeObjectURL(url);
    setNotice(`Exported ${filteredDepartments.length} departments to CSV.`);
  };

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <section
        id="departments-filter-bar"
        className="rounded-2xl border border-sky-100/90 dark:border-slate-800 bg-[#F7FAFF] dark:bg-slate-900 p-3.5 sm:p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-3"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                id={`dept-tab-${tab.key}`}
                onClick={() => {
                  setActiveTab(tab.key);
                  setCurrentPage(1);
                }}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#052946] text-white dark:bg-sky-600 shadow-xs"
                    : "bg-white/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-white"
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
              className="appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 pl-3 pr-8 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <option value="all">Status: All</option>
              <option value="Active">Active</option>
              <option value="Maintenance">Maintenance</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          </div>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort departments"
              className="appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 pl-3 pr-8 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <option value="capacity">Sort: Capacity</option>
              <option value="name">Sort: Name (A–Z)</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          </div>

          <button
            type="button"
            id="export-departments-csv-btn"
            onClick={handleExportDirectory}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 text-slate-500" />
            <span>Export Directory</span>
          </button>
        </div>
      </section>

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

      {/* Main Grid: Left Cards + Right Inspector */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-8 space-y-3.5 min-w-0">
          {filteredDepartments.map((dept) => (
            <DepartmentCard
              key={dept.id}
              department={dept}
              isSelected={selectedDepartment?.id === dept.id}
              onSelect={() => setSelectedId(dept.id)}
              onAction={(label) =>
                setNotice(`${label} opened for ${dept.name}.`)
              }
            />
          ))}

          {/* Pagination Footer */}
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-slate-500 dark:text-slate-400">
              Showing 1–{filteredDepartments.length} of {totalDepartmentsCount} departments
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-slate-500 disabled:opacity-50 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Previous</span>
              </button>

              {[1, 2, 3, 4].map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`h-7 w-7 rounded-lg text-xs font-bold cursor-pointer ${
                    currentPage === page
                      ? "bg-[#052946] text-white dark:bg-sky-600"
                      : "border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(4, p + 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-slate-700 dark:text-slate-200 font-semibold cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="xl:col-span-4 min-w-0">
          <SelectedDepartmentInspector
            department={selectedDepartment}
            onSave={handleSaveDepartment}
            onTogglePause={handleTogglePauseBookings}
          />
        </div>
      </div>
    </div>
  );
}