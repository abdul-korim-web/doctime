"use client";

import React, { useEffect, useState } from "react";

// Right-rail inspector for editing department slot limits, bookings, leadership, and hours
export default function SelectedDepartmentInspector({
  department,
  onSave,
  onTogglePause,
}) {
  const [acceptingBookings, setAcceptingBookings] = useState(
    department?.acceptingBookings ?? true
  );
  const [dailySlotLimit, setDailySlotLimit] = useState(
    department?.dailySlotLimit ?? 180
  );

  useEffect(() => {
    if (!department) return;
    setAcceptingBookings(department.acceptingBookings);
    setDailySlotLimit(department.dailySlotLimit);
  }, [department]);

  if (!department) return null;

  const isPaused = !acceptingBookings;

  return (
    <aside
      id="selected-department-inspector"
      aria-label="Selected Department Inspector"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-5"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 pb-3.5 border-b border-slate-100 dark:border-slate-800">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Selected Department
          </p>
          <h2 className="text-sm font-bold text-[#0B1F3A] dark:text-white mt-0.5">
            {department.name}
          </h2>
          <p className="text-[11.5px] text-slate-500 dark:text-slate-400 mt-0.5">
            {department.location}, Floor 2
          </p>
        </div>

        <span
          className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${
            isPaused
              ? "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              : "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400"
          }`}
        >
          {isPaused ? "Paused" : "Active"}
        </span>
      </div>

      {/* Capacity & Utilization */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-[#0B1F3A] dark:text-white">
            Capacity &amp; Utilization
          </span>
          <span
            className={`font-bold ${
              department.capacityPct >= 90
                ? "text-rose-600 dark:text-rose-400"
                : "text-[#0B1F3A] dark:text-white"
            }`}
          >
            {department.capacityPct}%
          </span>
        </div>

        <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className={`h-full rounded-full ${
              department.capacityPct >= 90
                ? "bg-rose-600"
                : "bg-[#052946] dark:bg-sky-500"
            }`}
            style={{ width: `${department.capacityPct}%` }}
          />
        </div>

        <p className="text-[11.5px] text-slate-500 dark:text-slate-400">
          {department.bookedSlots} / {dailySlotLimit} daily slots booked
        </p>
      </div>

      {/* Accepting New Bookings & Slot Limit */}
      <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-[#0B1F3A] dark:text-white">
            Accepting New Bookings
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={acceptingBookings}
            onClick={() => setAcceptingBookings((prev) => !prev)}
            className={`relative inline-flex h-5 w-10 items-center rounded-full transition-colors cursor-pointer ${
              acceptingBookings
                ? "bg-[#052946] dark:bg-sky-600"
                : "bg-slate-200 dark:bg-slate-700"
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                acceptingBookings ? "translate-x-5" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        <div className="space-y-1">
          <label
            htmlFor="daily-slot-limit-input"
            className="block text-xs text-slate-500 dark:text-slate-400"
          >
            Daily Slot Limit
          </label>
          <input
            id="daily-slot-limit-input"
            type="number"
            value={dailySlotLimit}
            onChange={(e) => setDailySlotLimit(Number(e.target.value) || 0)}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs font-medium text-[#0B1F3A] dark:text-slate-100"
          />
        </div>
      </div>

      {/* Department Leadership */}
      <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
        <h3 className="font-bold text-[#0B1F3A] dark:text-white">
          Department Leadership
        </h3>
        <div className="flex justify-between gap-2">
          <span className="text-slate-500 dark:text-slate-400">Head of Dept</span>
          <span className="font-semibold text-[#0B1F3A] dark:text-slate-200">
            {department.headOfDept}
          </span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-slate-500 dark:text-slate-400">Clinic Coordinator</span>
          <span className="font-semibold text-[#0B1F3A] dark:text-slate-200">
            {department.coordinator}
          </span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-slate-500 dark:text-slate-400">Active Physicians</span>
          <span className="font-semibold text-[#0B1F3A] dark:text-slate-200">
            {department.activePhysicians}
          </span>
        </div>
      </div>

      {/* Operating Hours & Facilities */}
      <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
        <h3 className="font-bold text-[#0B1F3A] dark:text-white">
          Operating Hours &amp; Facilities
        </h3>
        <div className="flex justify-between gap-2">
          <span className="text-slate-500 dark:text-slate-400">Mon–Fri</span>
          <span className="font-semibold text-[#0B1F3A] dark:text-slate-200">
            {department.hoursMonFri}
          </span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-slate-500 dark:text-slate-400">Sat</span>
          <span className="font-semibold text-[#0B1F3A] dark:text-slate-200">
            {department.hoursSat}
          </span>
        </div>
        <div className="flex justify-between gap-2">
          <span className="text-slate-500 dark:text-slate-400">Rooms</span>
          <span className="font-semibold text-[#0B1F3A] dark:text-slate-200 text-right">
            {department.rooms}
          </span>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="grid grid-cols-2 gap-2.5 pt-2">
        <button
          type="button"
          id="save-department-changes-btn"
          onClick={() =>
            onSave?.({
              ...department,
              acceptingBookings,
              dailySlotLimit,
              status: acceptingBookings ? "Active" : "Maintenance",
            })
          }
          className="rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 py-2.5 text-xs font-semibold text-white cursor-pointer"
        >
          Save Changes
        </button>

        <button
          type="button"
          id="pause-bookings-btn"
          onClick={() => onTogglePause?.(department.id)}
          className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 py-2.5 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 cursor-pointer"
        >
          {isPaused ? "Resume Bookings" : "Pause Bookings"}
        </button>
      </div>
    </aside>
  );
}