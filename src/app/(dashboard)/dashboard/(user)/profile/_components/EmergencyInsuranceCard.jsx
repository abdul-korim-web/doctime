"use client";

import React, { useState } from "react";
import { Shield } from "lucide-react";

// Emergency contact and health insurance details card
export default function EmergencyInsuranceCard({ initialData }) {
  const [form, setForm] = useState({
    contactName: initialData?.contactName || "",
    relationship: initialData?.relationship || "",
    emergencyPhone: initialData?.emergencyPhone || "",
    insuranceProvider: initialData?.insuranceProvider || "",
    memberId: initialData?.memberId || "",
  });
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatusMessage("Emergency contact and insurance details updated.");
  };

  return (
    <section
      id="emergency-insurance-card"
      aria-label="Emergency Contact and Insurance"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-start gap-2">
          <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[#1D63B8] dark:text-sky-400" />
          <h2 className="text-sm sm:text-[15px] font-bold text-[#0B1F3A] dark:text-white leading-snug">
            Emergency Contact &amp;
            <br />
            Insurance
          </h2>
        </div>

        <span className="rounded-md bg-sky-50 dark:bg-sky-950/80 px-2.5 py-1 text-[11px] font-semibold text-[#1D63B8] dark:text-sky-300 leading-tight text-center">
          Active
          <br />
          Coverage
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        {/* Emergency Contact Name & Relationship */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="emergency-contact-name"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
            >
              Emergency Contact Name
            </label>
            <input
              id="emergency-contact-name"
              type="text"
              value={form.contactName}
              onChange={(e) => handleChange("contactName", e.target.value)}
              className="w-full rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="emergency-relationship"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
            >
              Relationship
            </label>
            <input
              id="emergency-relationship"
              type="text"
              value={form.relationship}
              onChange={(e) => handleChange("relationship", e.target.value)}
              className="w-full rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 focus:border-sky-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Emergency Phone */}
        <div>
          <label
            htmlFor="emergency-phone"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
          >
            Emergency Phone
          </label>
          <input
            id="emergency-phone"
            type="text"
            value={form.emergencyPhone}
            onChange={(e) => handleChange("emergencyPhone", e.target.value)}
            className="w-full rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 focus:border-sky-500 focus:outline-none"
          />
        </div>

        {/* Primary Insurance Provider & Member ID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="insurance-provider"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
            >
              Primary Insurance Provider
            </label>
            <input
              id="insurance-provider"
              type="text"
              value={form.insuranceProvider}
              onChange={(e) => handleChange("insuranceProvider", e.target.value)}
              className="w-full rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="insurance-member-id"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
            >
              Member ID
            </label>
            <input
              id="insurance-member-id"
              type="text"
              value={form.memberId}
              onChange={(e) => handleChange("memberId", e.target.value)}
              className="w-full rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 focus:border-sky-500 focus:outline-none"
            />
          </div>
        </div>

        {statusMessage && (
          <p className="rounded-lg bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 px-3 py-2 text-[11.5px] font-medium text-sky-900 dark:text-sky-200">
            {statusMessage}
          </p>
        )}

        <div className="pt-1 flex justify-end">
          <button
            type="submit"
            id="update-insurance-btn"
            className="rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors cursor-pointer"
          >
            Update Insurance
          </button>
        </div>
      </form>
    </section>
  );
}