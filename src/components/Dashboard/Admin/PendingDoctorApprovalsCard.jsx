"use client";

import React, { useState } from "react";

// Interactive physician onboarding approval queue for Root Admin
export default function PendingDoctorApprovalsCard({
  initialApprovals = [],
  totalPendingCount = 8,
}) {
  const [approvals, setApprovals] = useState(initialApprovals);
  const [pendingCount, setPendingCount] = useState(totalPendingCount);
  const [feedback, setFeedback] = useState("");

  const handleDecision = (id, name, actionLabel) => {
    setApprovals((prev) => prev.filter((item) => item.id !== id));
    setPendingCount((prev) => Math.max(0, prev - 1));
    setFeedback(`${name} marked as ${actionLabel}.`);
  };

  return (
    <section
      id="pending-approvals"
      aria-label="Pending Doctor Approvals"
      className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <h2 className="text-[15px] font-bold text-[#0B1F3A] dark:text-white">
            Pending Doctor Approvals
          </h2>
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-50 dark:bg-rose-950/70 px-1.5 text-[11px] font-bold text-rose-600 dark:text-rose-300">
            {pendingCount}
          </span>
        </div>

        <button
          type="button"
          onClick={() =>
            setFeedback(`Showing ${approvals.length} of ${pendingCount} pending physician applications.`)
          }
          className="text-xs font-semibold text-[#1D63B8] dark:text-sky-400 hover:underline cursor-pointer"
        >
          View All ({pendingCount})
        </button>
      </div>

      {feedback && (
        <p className="mt-3 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 px-3.5 py-2 text-xs font-medium text-[#1D63B8] dark:text-sky-300">
          {feedback}
        </p>
      )}

      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {approvals.length === 0 ? (
          <p className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">
            All listed physician verification requests have been processed.
          </p>
        ) : (
          approvals.map((doc) => {
            const isVerifiedDocs = doc.verificationStatus === "Docs Verified";
            const isReview = doc.primaryAction === "Review";

            return (
              <div
                key={doc.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-50 dark:bg-sky-950/80 text-xs font-bold text-[#1D63B8] dark:text-sky-400">
                    {doc.initials}
                  </span>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                        {doc.name}
                      </h3>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
                          isVerifiedDocs
                            ? "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300"
                            : "bg-sky-50 dark:bg-sky-950/70 text-[#1D63B8] dark:text-sky-300"
                        }`}
                      >
                        {doc.verificationStatus}
                      </span>
                    </div>

                    <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                      {doc.specialty} · License #{doc.licenseId} · Submitted {doc.submittedAgo}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      handleDecision(
                        doc.id,
                        doc.name,
                        isReview ? "queued for NPI review" : "Approved"
                      )
                    }
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer ${
                      isReview
                        ? "bg-[#1D63B8] hover:bg-[#16529A] dark:bg-sky-600 dark:hover:bg-sky-700"
                        : "bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700"
                    }`}
                  >
                    {doc.primaryAction}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDecision(doc.id, doc.name, "Rejected")}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:border-rose-200 dark:hover:border-rose-800 px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-rose-600 dark:hover:text-rose-300 transition-colors cursor-pointer"
                  >
                    Reject
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
