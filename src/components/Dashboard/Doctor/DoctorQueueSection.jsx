"use client";

import React, { useState } from "react";
import { Calendar, MapPin, Video, Check, X } from "lucide-react";

// Interactive patient appointment queue for doctors
export default function DoctorQueueSection({ initialAppointments = [] }) {
  const [tab, setTab] = useState("today");
  const [appointments, setAppointments] = useState(initialAppointments);
  const [feedback, setFeedback] = useState("");

  const handleStatusChange = (id, nextStatus, patientName) => {
    setAppointments((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: nextStatus } : item
      )
    );
    setFeedback(`Updated ${patientName}'s appointment to ${nextStatus}.`);
  };

  const filtered = appointments.filter((item) => {
    if (tab === "today") return item.status !== "Completed" && item.status !== "Cancelled";
    if (tab === "pending") return item.status === "Pending";
    return item.status === "Completed" || item.status === "Cancelled";
  });

  return (
    <section
      id="doctor-queue"
      aria-label="Patient Consultation Queue"
      className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-[15px] font-bold text-[#0B1F3A] dark:text-white">
            Patient Consultation Queue
          </h2>

          <div className="inline-flex items-center rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-semibold">
            {[
              { key: "today", label: "Active Queue" },
              { key: "pending", label: "Pending Requests" },
              { key: "completed", label: "Completed" },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`rounded-lg px-3 py-1 transition-all cursor-pointer ${
                  tab === item.key
                    ? "bg-white dark:bg-slate-900 text-[#0B1F3A] dark:text-white shadow-2xs"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {feedback && (
        <p className="mt-3 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 px-3.5 py-2 text-xs font-medium text-[#1D63B8] dark:text-sky-300">
          {feedback}
        </p>
      )}

      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {filtered.length === 0 ? (
          <p className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">
            No appointments in this queue view.
          </p>
        ) : (
          filtered.map((appt) => {
            const isVideo = appt.visitType.toLowerCase().includes("video");
            const isConfirmed = appt.status === "Confirmed";
            const isPending = appt.status === "Pending";

            return (
              <div
                key={appt.id}
                className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-50 dark:bg-sky-950/80 text-xs font-bold text-[#1D63B8] dark:text-sky-400">
                    {appt.initials}
                  </span>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
                        {appt.patientName}
                      </h3>
                      <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-[#1D63B8] dark:text-sky-300">
                        {appt.visitType}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {appt.reason}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 pt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        <span>{appt.timeLabel}</span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        {isVideo ? (
                          <Video className="h-3.5 w-3.5 text-slate-400" />
                        ) : (
                          <MapPin className="h-3.5 w-3.5 text-slate-400" />
                        )}
                        <span>{appt.location}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2 self-end md:self-center">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      isConfirmed
                        ? "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400"
                        : isPending
                        ? "bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isConfirmed
                          ? "bg-emerald-500"
                          : isPending
                          ? "bg-amber-500"
                          : "bg-slate-400"
                      }`}
                    />
                    <span>{appt.status}</span>
                  </span>

                  {isPending && (
                    <button
                      type="button"
                      onClick={() =>
                        handleStatusChange(appt.id, "Confirmed", appt.patientName)
                      }
                      className="inline-flex items-center gap-1 rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 px-3 py-1.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Confirm</span>
                    </button>
                  )}

                  {isConfirmed && (
                    <button
                      type="button"
                      onClick={() =>
                        handleStatusChange(appt.id, "Completed", appt.patientName)
                      }
                      className="inline-flex items-center gap-1 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-950 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 transition-colors cursor-pointer"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Mark Complete</span>
                    </button>
                  )}

                  {(isPending || isConfirmed) && (
                    <button
                      type="button"
                      onClick={() =>
                        handleStatusChange(appt.id, "Cancelled", appt.patientName)
                      }
                      className="inline-flex items-center gap-1 px-2 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>Decline</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
