"use client";

import React, { useState } from "react";
import { Lock } from "lucide-react";

// Password update and two-factor authentication settings card
export default function SecurityPasswordCard() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [feedback, setFeedback] = useState("");

  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      setFeedback("Please fill out all password fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setFeedback("New password and confirmation password do not match.");
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setFeedback("Password updated successfully.");
  };

  return (
    <section
      id="security-password-card"
      aria-label="Security and Password"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
    >
      {/* Header */}
      <div className="flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
        <Lock className="h-4 w-4 text-[#1D63B8] dark:text-sky-400" />
        <h2 className="text-sm sm:text-[15px] font-bold text-[#0B1F3A] dark:text-white">
          Security &amp; Password
        </h2>
      </div>

      <form onSubmit={handlePasswordSubmit} className="mt-5 space-y-4">
        <div>
          <label
            htmlFor="current-password"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
          >
            Current Password
          </label>
          <input
            id="current-password"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Enter current password"
            className="w-full rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="new-password"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
            >
              New Password
            </label>
            <input
              id="new-password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              className="w-full rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="confirm-new-password"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
            >
              Confirm New Password
            </label>
            <input
              id="confirm-new-password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              className="w-full rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
            />
          </div>
        </div>

        {/* 2FA Toggle Box */}
        <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 p-3.5 flex items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#0B1F3A] dark:text-white">
                Two-Factor Authentication (2FA)
              </span>
              <span className="rounded-md bg-emerald-50 dark:bg-emerald-950/70 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-400">
                {twoFactorEnabled ? "Enabled" : "Disabled"}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Adds an extra layer of security to your patient portal.
            </p>
          </div>

          <button
            type="button"
            role="switch"
            id="toggle-2fa-btn"
            aria-checked={twoFactorEnabled}
            aria-label="Toggle Two-Factor Authentication"
            onClick={() => {
              const next = !twoFactorEnabled;
              setTwoFactorEnabled(next);
              setFeedback(
                `Two-Factor Authentication ${next ? "enabled" : "disabled"}.`
              );
            }}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
              twoFactorEnabled
                ? "bg-[#052946] dark:bg-sky-600"
                : "bg-slate-200 dark:bg-slate-700"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                twoFactorEnabled ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {feedback && (
          <p className="rounded-lg bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 px-3 py-2 text-[11.5px] font-medium text-sky-900 dark:text-sky-200">
            {feedback}
          </p>
        )}

        <div className="pt-1 flex justify-end">
          <button
            type="submit"
            id="update-password-btn"
            className="rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors cursor-pointer"
          >
            Update Password
          </button>
        </div>
      </form>
    </section>
  );
}