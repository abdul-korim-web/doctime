import React from "react";

// Server Component displaying verification SLA policies and latest audit entry
export default function VerificationPolicyCard({
  policies = [],
  recentAudit,
}) {
  return (
    <aside
      id="verification-policy-card"
      aria-label="Verification Policy and SLA"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-3.5"
    >
      <h2 className="text-sm font-bold text-[#0B1F3A] dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
        Verification Policy &amp; SLA
      </h2>

      <div className="space-y-2.5">
        {policies.map((item) => (
          <div
            key={item.id}
            className="rounded-xl bg-sky-50/70 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900/60 p-3.5"
          >
            <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
              {item.title}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      {recentAudit && (
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] leading-relaxed">
          <p className="font-semibold text-slate-500 dark:text-slate-400">
            Recent Approval Audit
          </p>
          <p className="text-[#0B1F3A] dark:text-slate-200 mt-0.5">
            {recentAudit}
          </p>
        </div>
      )}
    </aside>
  );
}