"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, Download, ChevronLeft, ChevronRight } from "lucide-react";
import UserDirectoryRow from "./UserDirectoryRow";
import SelectedAccountInspector from "./SelectedAccountInspector";

const DIRECTORY_TABS = [
  { key: "all", label: "All Users", count: "14,820" },
  { key: "patients", label: "Patients", count: "14,412" },
  { key: "staff", label: "Staff & Admins", count: "222" },
  { key: "suspended", label: "Suspended", count: "14" },
];

// Client explorer coordinating filter tabs, CSV export, directory rows, and account inspector
export default function UsersDirectoryExplorer({
  initialUsers = [],
  totalDirectoryCount = 14820,
}) {
  const [users, setUsers] = useState(initialUsers);
  const [activeTab, setActiveTab] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("recent");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedId, setSelectedId] = useState(initialUsers[0]?.id || "");
  const [notice, setNotice] = useState("");

  const filteredUsers = useMemo(() => {
    const list = users.filter((u) => {
      if (activeTab === "patients" && u.role !== "Patient") return false;
      if (activeTab === "staff" && u.role === "Patient") return false;
      if (activeTab === "suspended" && u.status !== "Suspended") return false;

      if (statusFilter !== "all" && u.status !== statusFilter) return false;
      return true;
    });

    if (sortBy === "name") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [users, activeTab, statusFilter, sortBy]);

  const selectedUser = useMemo(() => {
    return (
      users.find((u) => u.id === selectedId) ||
      filteredUsers[0] ||
      users[0]
    );
  }, [users, filteredUsers, selectedId]);

  const handleToggleSuspend = (userId) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== userId) return u;
        const nextSuspended = u.status !== "Suspended";
        setNotice(
          `${nextSuspended ? "Suspended" : "Reactivated"} account for ${u.name}.`
        );
        return {
          ...u,
          status: nextSuspended ? "Suspended" : "Active",
          portalAccess: !nextSuspended,
          activity: nextSuspended ? "Flagged just now" : "Active just now",
        };
      })
    );
  };

  const handleSaveAccount = (updatedUser) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
    setNotice(`Saved changes for ${updatedUser.name}.`);
  };

  const handleExportCsv = () => {
    const headers = ["Code", "Name", "Email", "Role", "Status", "Clinic"];
    const rows = filteredUsers.map((u) =>
      [u.code, u.name, u.email, u.role, u.status, u.primaryClinic]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "doctime-users-directory.csv";
    link.click();
    URL.revokeObjectURL(url);
    setNotice(`Exported ${filteredUsers.length} account records to CSV.`);
  };

  return (
    <div className="space-y-4">
      {/* Filter & Export Bar */}
      <section
        id="users-filter-bar"
        className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-3.5"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          {DIRECTORY_TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                id={`users-tab-${tab.key}`}
                onClick={() => {
                  setActiveTab(tab.key);
                  setCurrentPage(1);
                }}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#052946] text-white dark:bg-sky-600 shadow-xs"
                    : "bg-slate-100/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70"
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Account Status filter"
              className="appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 pl-3.5 pr-8 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <option value="all">Account Status: All</option>
              <option value="Active">Active</option>
              <option value="Pending Verification">Pending Verification</option>
              <option value="Suspended">Suspended</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          </div>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort directory"
              className="appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 pl-3.5 pr-8 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <option value="recent">Sort: Most Recent</option>
              <option value="name">Sort: Name (A–Z)</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          </div>

          <button
            type="button"
            id="export-users-csv-btn"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 text-slate-500" />
            <span>Export CSV</span>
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

      {/* Main Two-Column Directory + Inspector */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <section
          id="user-patient-directory"
          className="xl:col-span-8 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-[0_2px_10px_rgba(15,23,42,0.03)] overflow-hidden min-w-0"
        >
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm sm:text-[15px] font-bold text-[#0B1F3A] dark:text-white">
                User &amp; Patient Directory
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Select an account to inspect demographics, portal access, and audit history
              </p>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Showing {filteredUsers.length} of {totalDirectoryCount.toLocaleString()}
            </span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredUsers.map((user) => (
              <UserDirectoryRow
                key={user.id}
                user={user}
                isSelected={selectedUser?.id === user.id}
                onSelect={() => setSelectedId(user.id)}
                onToggleSuspend={handleToggleSuspend}
                onActionNotice={setNotice}
              />
            ))}
          </div>

          {/* Pagination Footer */}
          <div className="px-5 py-3.5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-slate-500 dark:text-slate-400">
              Showing <strong className="text-[#0B1F3A] dark:text-white">1–{filteredUsers.length}</strong> of{" "}
              <strong className="text-[#0B1F3A] dark:text-white">
                {totalDirectoryCount.toLocaleString()}
              </strong>{" "}
              results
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

              {[1, 2, 3].map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => setCurrentPage(pageNum)}
                  className={`h-7 w-7 rounded-lg text-xs font-bold cursor-pointer ${
                    currentPage === pageNum
                      ? "bg-[#052946] text-white dark:bg-sky-600"
                      : "border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {pageNum}
                </button>
              ))}

              <span className="px-1 text-slate-400">...</span>
              <button
                type="button"
                onClick={() => setCurrentPage(2964)}
                className="rounded-lg border border-slate-200 dark:border-slate-700 px-2 py-1 text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                2964
              </button>

              <button
                type="button"
                onClick={() => setCurrentPage((p) => p + 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-slate-700 dark:text-slate-200 font-semibold cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>

        <div className="xl:col-span-4 min-w-0">
          <SelectedAccountInspector
            user={selectedUser}
            onSave={handleSaveAccount}
            onToggleSuspend={handleToggleSuspend}
            onNotice={setNotice}
          />
        </div>
      </div>
    </div>
  );
}