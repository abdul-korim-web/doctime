"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

// Right-rail account inspector for role changes, 2FA, portal access, and account suspension
export default function SelectedAccountInspector({
  user,
  onSave,
  onToggleSuspend,
  onNotice,
}) {
  const [role, setRole] = useState(user?.role || "Patient");
  const [portalAccess, setPortalAccess] = useState(user?.portalAccess ?? true);

  useEffect(() => {
    if (!user) return;
    setRole(user.role);
    setPortalAccess(user.portalAccess);
  }, [user]);

  if (!user) return null;

  const isSuspended = user.status === "Suspended";

  return (
    <aside
      id="selected-account-inspector"
      aria-label="Selected Account Details"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-5"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#052946] dark:bg-sky-600 text-xs font-bold text-white">
            {user.initials}
          </span>
          <div className="leading-tight">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Selected Account
            </p>
            <h2 className="text-sm font-bold text-[#0B1F3A] dark:text-white mt-0.5">
              {user.name}
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              {user.code}
            </p>
          </div>
        </div>

        <span
          className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${
            isSuspended
              ? "bg-rose-50 text-rose-600 dark:bg-rose-950/70 dark:text-rose-400"
              : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-400"
          }`}
        >
          {user.status}
        </span>
      </div>

      {/* Contact & Demographics */}
      <div className="space-y-2.5 text-xs">
        <h3 className="font-bold text-[#0B1F3A] dark:text-white">
          Contact &amp; Demographics
        </h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500 dark:text-slate-400">Email</span>
            <span className="font-medium text-[#0B1F3A] dark:text-slate-200 truncate">
              {user.email}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500 dark:text-slate-400">Phone</span>
            <span className="font-medium text-[#0B1F3A] dark:text-slate-200">
              {user.phone}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500 dark:text-slate-400">DOB</span>
            <span className="font-medium text-[#0B1F3A] dark:text-slate-200">
              {user.dob}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500 dark:text-slate-400">Primary Clinic</span>
            <span className="font-medium text-[#0B1F3A] dark:text-slate-200">
              {user.primaryClinic}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500 dark:text-slate-400">Insurance</span>
            <span className="font-medium text-[#0B1F3A] dark:text-slate-200">
              {user.insurance}
            </span>
          </div>
        </div>
      </div>

      {/* Security & Access Controls */}
      <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
        <h3 className="font-bold text-[#0B1F3A] dark:text-white">
          Security &amp; Access Controls
        </h3>

        <div className="flex items-center justify-between">
          <span className="text-slate-500 dark:text-slate-400">2FA Status</span>
          <span className="rounded-md bg-emerald-50 dark:bg-emerald-950/70 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-400">
            {user.twoFactor}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-slate-500 dark:text-slate-400">Portal Access</span>
          <button
            type="button"
            role="switch"
            aria-checked={portalAccess}
            onClick={() => setPortalAccess((prev) => !prev)}
            className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors cursor-pointer ${
              portalAccess
                ? "bg-[#052946] dark:bg-sky-600"
                : "bg-slate-200 dark:bg-slate-700"
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                portalAccess ? "translate-x-5" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        <div className="space-y-1">
          <label
            htmlFor="role-assignment-select"
            className="block text-slate-500 dark:text-slate-400"
          >
            Role Assignment
          </label>
          <select
            id="role-assignment-select"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs font-medium text-[#0B1F3A] dark:text-slate-100"
          >
            <option value="Patient">Patient</option>
            <option value="Clinic Coordinator">Clinic Coordinator</option>
            <option value="Doctor">Doctor</option>
            <option value="Admin">Admin</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => onNotice?.(`Password reset link sent to ${user.email}.`)}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 py-2 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 cursor-pointer"
          >
            Reset Password
          </button>
          <button
            type="button"
            onClick={() =>
              onNotice?.(`Verification email dispatched to ${user.email}.`)
            }
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 py-2 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 cursor-pointer"
          >
            Send Verification
          </button>
        </div>
      </div>

      {/* Recent Activity Summary */}
      <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
        <h3 className="font-bold text-[#0B1F3A] dark:text-white">
          Recent Activity Summary
        </h3>
        <div className="rounded-xl bg-sky-50/70 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900/60 p-3 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500 dark:text-slate-400">Last Appointment</span>
            <span className="font-semibold text-[#0B1F3A] dark:text-white">
              {user.lastAppointment}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500 dark:text-slate-400">Upcoming Appointment</span>
            <span className="font-semibold text-[#1D63B8] dark:text-sky-400">
              {user.upcomingAppointment}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNotice?.(`Opened full audit trail for ${user.code}.`)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D63B8] dark:text-sky-400 hover:underline cursor-pointer"
        >
          <span>View Full Audit Trail</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Footer Actions */}
      <div className="grid grid-cols-2 gap-2.5 pt-2">
        <button
          type="button"
          id="save-account-changes-btn"
          onClick={() =>
            onSave?.({
              ...user,
              role,
              roleBadge: role,
              portalAccess,
            })
          }
          className="rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 py-2.5 text-xs font-semibold text-white cursor-pointer"
        >
          Save Changes
        </button>
        <button
          type="button"
          id="suspend-account-btn"
          onClick={() => onToggleSuspend?.(user.id)}
          className="rounded-xl border border-rose-200 dark:border-rose-900 bg-white dark:bg-slate-900 hover:bg-rose-50 py-2.5 text-xs font-semibold text-rose-600 dark:text-rose-400 cursor-pointer"
        >
          {isSuspended ? "Reactivate Account" : "Suspend Account"}
        </button>
      </div>
    </aside>
  );
}