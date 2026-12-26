"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, CheckCheck } from "lucide-react";
import ApplicantQueueCard from "./ApplicantQueueCard";
import CredentialInspectorCard from "./CredentialInspectorCard";

const STATUS_TABS = [
  { key: "pending", label: "Pending Review", count: 8 },
  { key: "verified", label: "Docs Verified", count: 3 },
  { key: "npi", label: "NPI / Background Check", count: 5 },
  { key: "approved", label: "Approved", count: 186 },
  { key: "rejected", label: "Rejected", count: 2 },
];

// Client workspace managing verification tabs, filters, bulk approvals, and inspector sync
export default function ApprovalsExplorer({ initialApplicants = [] }) {
  const [applicants, setApplicants] = useState(initialApplicants);
  const [activeTab, setActiveTab] = useState("pending");
  const [specialtyFilter, setSpecialtyFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("oldest");
  const [selectedId, setSelectedId] = useState(initialApplicants[0]?.id || "");
  const [auditNotice, setAuditNotice] = useState("");

  const specialties = useMemo(() => {
    return Array.from(new Set(applicants.map((a) => a.specialty)));
  }, [applicants]);

  const filteredApplicants = useMemo(() => {
    const list = applicants.filter((doc) => {
      if (activeTab === "verified" && !doc.docVerified) return false;
      if (activeTab === "npi" && doc.bucket !== "npi") return false;
      if (activeTab === "approved" && doc.bucket !== "approved") return false;
      if (activeTab === "rejected" && doc.bucket !== "rejected") return false;
      if (activeTab === "pending" && doc.bucket === "approved") return false;

      if (specialtyFilter !== "all" && doc.specialty !== specialtyFilter) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) =>
      sortOrder === "oldest"
        ? b.submittedHours - a.submittedHours
        : a.submittedHours - b.submittedHours
    );
  }, [applicants, activeTab, specialtyFilter, sortOrder]);

  const selectedApplicant = useMemo(() => {
    return (
      applicants.find((d) => d.id === selectedId) ||
      filteredApplicants[0] ||
      applicants[0]
    );
  }, [applicants, filteredApplicants, selectedId]);

  const handleDecision = (docId, decision, note = "") => {
    const target = applicants.find((d) => d.id === docId);
    if (!target) return;

    setApplicants((prev) =>
      prev.map((d) =>
        d.id === docId
          ? {
              ...d,
              bucket: decision === "approve" ? "approved" : "rejected",
              badge: decision === "approve" ? "Approved" : "Rejected",
              badgeTone: decision === "approve" ? "emerald" : "rose",
            }
          : d
      )
    );

    const suffix = note ? ` (Note: ${note})` : "";
    setAuditNotice(
      `${decision === "approve" ? "Approved" : "Rejected"} ${target.name}${suffix}.`
    );
  };

  const handleRunNpiCheck = (docId) => {
    const target = applicants.find((d) => d.id === docId);
    setApplicants((prev) =>
      prev.map((d) =>
        d.id === docId
          ? {
              ...d,
              docVerified: true,
              bucket: "pending",
              badge: "Docs Verified",
              badgeTone: "emerald",
            }
          : d
      )
    );
    setAuditNotice(`Completed NPI registry sync for ${target?.name || "applicant"}.`);
  };

  const handleBulkApproveVerified = () => {
    const verifiedCount = applicants.filter(
      (d) => d.docVerified && d.bucket !== "approved"
    ).length;

    setApplicants((prev) =>
      prev.map((d) =>
        d.docVerified && d.bucket !== "approved"
          ? { ...d, bucket: "approved", badge: "Approved", badgeTone: "emerald" }
          : d
      )
    );
    setAuditNotice(
      `Bulk approved ${verifiedCount} verified physician application(s).`
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Left Queue Column */}
      <div className="lg:col-span-8 space-y-4 min-w-0">
        {/* Filter Bar */}
        <section
          id="approvals-filter-bar"
          className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-3"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {STATUS_TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  id={`approval-tab-${tab.key}`}
                  onClick={() => setActiveTab(tab.key)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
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

          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <select
                  value={specialtyFilter}
                  onChange={(e) => setSpecialtyFilter(e.target.value)}
                  aria-label="Filter by specialty"
                  className="appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 pl-3 pr-8 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <option value="all">All Specialties</option>
                  {specialties.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              </div>

              <div className="relative">
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  aria-label="Sort applicants"
                  className="appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 pl-3 pr-8 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
                >
                  <option value="oldest">Sort: Oldest First</option>
                  <option value="newest">Sort: Newest First</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              </div>
            </div>

            <button
              type="button"
              id="bulk-approve-verified-btn"
              onClick={handleBulkApproveVerified}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 cursor-pointer"
            >
              <CheckCheck className="h-3.5 w-3.5 text-emerald-600" />
              <span>Bulk Approve Verified</span>
            </button>
          </div>
        </section>

        {auditNotice && (
          <div className="flex items-center justify-between gap-2 rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/90 dark:bg-sky-950/60 px-4 py-2.5 text-xs font-medium text-sky-900 dark:text-sky-200">
            <span>{auditNotice}</span>
            <button
              type="button"
              onClick={() => setAuditNotice("")}
              className="font-bold hover:underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Queue Header */}
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
            Physician Verification Queue
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Showing {filteredApplicants.length} of 8 pending requests
          </span>
        </div>

        {/* Queue Cards */}
        <div className="space-y-3">
          {filteredApplicants.map((applicant) => (
            <ApplicantQueueCard
              key={applicant.id}
              applicant={applicant}
              isSelected={selectedApplicant?.id === applicant.id}
              onSelect={() => setSelectedId(applicant.id)}
              onApprove={(id) => handleDecision(id, "approve")}
              onReject={(id) => handleDecision(id, "reject")}
              onRunNpi={handleRunNpiCheck}
              onViewCredentials={(doc) =>
                setAuditNotice(`Opened credential packet for ${doc.name}.`)
              }
            />
          ))}
        </div>
      </div>

      {/* Right Credential Inspector Column */}
      <div className="lg:col-span-4 min-w-0">
        <CredentialInspectorCard
          applicant={selectedApplicant}
          onApproveWithNote={(id, note) => handleDecision(id, "approve", note)}
        />
      </div>
    </div>
  );
}