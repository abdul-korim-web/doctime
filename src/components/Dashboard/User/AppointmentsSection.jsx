"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calendar, MapPin, Video, CalendarPlus } from "lucide-react";

// Interactive appointments section supporting Upcoming/Past tabs and cancellation
export default function AppointmentsSection({
  upcomingInitial = [],
  pastInitial = [],
}) {
  const [tab, setTab] = useState("upcoming");
  const [upcoming, setUpcoming] = useState(upcomingInitial);
  const [feedback, setFeedback] = useState("");

  const items = tab === "upcoming" ? upcoming : pastInitial;

  const handleCancel = (id, doctor) => {
    setUpcoming((prev) => prev.filter((appt) => appt.id !== id));
    setFeedback(`Cancelled appointment with ${doctor}.`);
  };

  return (
    <section
      id="appointments"
      className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-[15px] font-bold text-[#0B1F3A] dark:text-white">
            My Appointments
          </h2>

          <div className="inline-flex items-center rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setTab("upcoming")}
              className={`rounded-lg px-3 py-1 transition-all cursor-pointer ${
                tab === "upcoming"
                  ? "bg-white dark:bg-slate-900 text-[#0B1F3A] dark:text-white shadow-2xs"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              Upcoming
            </button>
            <button
              type="button"
              onClick={() => setTab("past")}
              className={`rounded-lg px-3 py-1 transition-all cursor-pointer ${
                tab === "past"
                  ? "bg-white dark:bg-slate-900 text-[#0B1F3A] dark:text-white shadow-2xs"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              Past Visits
            </button>
          </div>
        </div>

        <Link
          href="/doctors"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 hover:bg-slate-50 dark:hover:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] dark:text-slate-200 transition-colors"
        >
          <CalendarPlus className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
          <span>Book New Appointment</span>
        </Link>
      </div>

      {feedback && (
        <p className="mt-3 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 px-3.5 py-2 text-xs font-medium text-amber-800 dark:text-amber-300">
          {feedback}
        </p>
      )}

      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {items.length === 0 ? (
          <p className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">
            No appointments available in this tab.
          </p>
        ) : (
          items.map((appt) => {
            const isConfirmed = appt.status === "Confirmed";
            const isVideo = appt.visitType.toLowerCase().includes("video");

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
                        {appt.doctor}
                      </h3>
                      <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-[#1D63B8] dark:text-sky-300">
                        {appt.visitType}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {appt.specialty}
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

                <div className="flex items-center justify-end gap-2.5 self-end md:self-center">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      isConfirmed
                        ? "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400"
                        : appt.status === "Pending"
                        ? "bg-rose-50 dark:bg-rose-950/70 text-rose-600 dark:text-rose-400"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isConfirmed
                          ? "bg-emerald-500"
                          : appt.status === "Pending"
                          ? "bg-rose-500"
                          : "bg-slate-400"
                      }`}
                    />
                    <span>{appt.status}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setFeedback(
                        `${appt.canReschedule ? "Reschedule" : "Details"} for ${appt.doctor}.`
                      )
                    }
                    className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 hover:bg-slate-50 dark:hover:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] dark:text-slate-200 transition-colors cursor-pointer"
                  >
                    {appt.canReschedule ? "Reschedule" : "View Details"}
                  </button>

                  {tab === "upcoming" && (
                    <button
                      type="button"
                      onClick={() => handleCancel(appt.id, appt.doctor)}
                      className="px-2 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                    >
                      Cancel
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