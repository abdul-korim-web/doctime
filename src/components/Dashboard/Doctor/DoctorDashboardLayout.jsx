import React from "react";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { CalendarClock, Clock, ShieldCheck, AlertCircle, SquarePen } from "lucide-react";
import DoctorStatCardsGrid from "./DoctorStatCardsGrid";
import DoctorQueueSection from "./DoctorQueueSection";

const INITIAL_DOCTOR_QUEUE = [
  {
    id: 1,
    initials: "MR",
    patientName: "Michael Roberts",
    reason: "Echocardiogram Follow-Up & BP Review",
    visitType: "In-Person Visit",
    status: "Confirmed",
    timeLabel: "Today, 02:15 PM",
    location: "Pavilion Wing B · Room 304",
  },
  {
    id: 2,
    initials: "EG",
    patientName: "Elena Gonzalez",
    reason: "AFib Medication Adjustment Consultation",
    visitType: "Video Telehealth",
    status: "Pending",
    timeLabel: "Today, 03:45 PM",
    location: "Secure Telehealth Room",
  },
  {
    id: 3,
    initials: "DW",
    patientName: "Daniel Brooks",
    reason: "Annual Preventive Cardiology Screening",
    visitType: "In-Person Visit",
    status: "Confirmed",
    timeLabel: "Tomorrow, 09:30 AM",
    location: "Pavilion Wing B · Room 304",
  },
  {
    id: 4,
    initials: "SL",
    patientName: "Sophia Lin",
    reason: "Post-Discharge Cardiac Rehab Check",
    visitType: "Video Telehealth",
    status: "Completed",
    timeLabel: "Yesterday, 04:00 PM",
    location: "Secure Telehealth Room",
  },
];

const CLINIC_SCHEDULE = [
  { id: 1, slot: "09:00 AM – 12:30 PM", mode: "Morning Outpatient Clinic", status: "Active" },
  { id: 2, slot: "02:00 PM – 04:30 PM", mode: "Afternoon In-Person & Telehealth", status: "In Progress" },
  { id: 3, slot: "05:00 PM – 06:00 PM", mode: "Chart Review & Lab Sign-Off", status: "Reserved" },
];

// Server Component entry for the Doctor Dashboard overview
export default async function DoctorDashboardLayout({ user: passedUser }) {
  let user = passedUser;

  if (!user) {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    if (!session?.user) {
      redirect("/login");
    }
    user = session.user;
  }

  const isApproved = Boolean(user?.isDoctorApproved);
  const activeCount = INITIAL_DOCTOR_QUEUE.filter(
    (item) => item.status !== "Completed" && item.status !== "Cancelled"
  ).length;
  const pendingCount = INITIAL_DOCTOR_QUEUE.filter(
    (item) => item.status === "Pending"
  ).length;

  return (
    <div id="doctor-dashboard-page" className="mx-auto max-w-6xl space-y-6 text-[#0B1F3A] dark:text-slate-100">
      {/* Doctor Welcome & Approval Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-sky-200/70 dark:border-sky-900/60 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-5 py-4 shadow-xs">
        <div>
          <h2 className="text-base sm:text-lg font-bold tracking-tight text-[#0B1F3A] dark:text-white">
            Welcome, {user.name || "Doctor"}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Review your patient consultation queue, clinic schedule, and verification status.
          </p>
        </div>

        <span
          className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ${
            isApproved
              ? "bg-emerald-50 dark:bg-emerald-950/70 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300"
              : "bg-amber-50 dark:bg-amber-950/70 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300"
          }`}
        >
          {isApproved ? (
            <ShieldCheck className="h-3.5 w-3.5" />
          ) : (
            <AlertCircle className="h-3.5 w-3.5" />
          )}
          <span>{isApproved ? "Verified Physician Portal" : "Pending Admin Approval"}</span>
        </span>
      </div>

      {/* Pending Approval Callout when doctor account awaits admin review */}
      {!isApproved && (
        <div className="rounded-2xl border border-amber-200 dark:border-amber-800/80 bg-amber-50/80 dark:bg-amber-950/40 px-5 py-3.5 text-xs text-amber-800 dark:text-amber-200">
          Your physician credentials are currently under review by the DocTime administration team. Patient bookings will go live once approved.
        </div>
      )}

      {/* 4 Summary Metric Cards */}
      <DoctorStatCardsGrid
        todayCount={activeCount}
        totalPatients={48}
        pendingRequests={pendingCount}
        completedToday={19}
      />

      {/* Interactive Patient Queue */}
      <DoctorQueueSection initialAppointments={INITIAL_DOCTOR_QUEUE} />

      {/* Bottom Two-Column Grid: Clinic Schedule & Physician Profile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section
          id="doctor-schedule"
          className="lg:col-span-7 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
        >
          <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-[15px] font-bold text-[#0B1F3A] dark:text-white flex items-center gap-2">
              <CalendarClock className="h-4 w-4 text-[#1D63B8] dark:text-sky-400" />
              <span>Today&apos;s Clinic Availability</span>
            </h2>
            <span className="text-xs font-semibold text-[#1D63B8] dark:text-sky-400">
              Main Campus
            </span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {CLINIC_SCHEDULE.map((block) => (
              <div
                key={block.id}
                className="py-3.5 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-400">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-[13px] font-bold text-[#0B1F3A] dark:text-white">
                      {block.slot}
                    </p>
                    <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {block.mode}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                  {block.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section
          id="doctor-account-profile"
          className="lg:col-span-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
        >
          <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-[15px] font-bold text-[#0B1F3A] dark:text-white">
              Physician Account
            </h2>
            <span className="rounded-lg bg-sky-50 dark:bg-sky-950/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#1D63B8] dark:text-sky-400">
              {user?.role || "doctor"}
            </span>
          </div>

          <div className="mt-4 space-y-3.5">
            <div>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Full Name
              </p>
              <p className="mt-0.5 text-[13px] font-bold text-[#0B1F3A] dark:text-white">
                {user?.name || "N/A"}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Email Address
              </p>
              <p className="mt-0.5 text-[13px] font-medium text-slate-700 dark:text-slate-200 break-all">
                {user?.email || "N/A"}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Phone Number
              </p>
              <p className="mt-0.5 text-[13px] font-medium text-slate-700 dark:text-slate-200">
                {user?.phone || "Not provided"}
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/dashboard/profile"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 hover:bg-slate-50 dark:hover:bg-slate-800 py-2.5 px-4 text-xs font-semibold text-[#0B1F3A] dark:text-slate-200 transition-colors"
              >
                <SquarePen className="h-3.5 w-3.5 text-slate-500 dark:text-slate-300" />
                <span>Manage Profile</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
