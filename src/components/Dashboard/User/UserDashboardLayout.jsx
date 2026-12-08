import React from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import DashboardSidebar from "./DashboardSidebar";
import DashboardTopbar from "./DashboardTopbar";
import StatCardsGrid from "./StatCardsGrid";
import AppointmentsSection from "./AppointmentsSection";
import MedicalRecordsCard from "./MedicalRecordsCard";
import AccountProfileCard from "./AccountProfileCard";


const INITIAL_UPCOMING = [
  {
    id: 1,
    initials: "SJ",
    doctor: "Dr. Sarah Jenkins, MD, FACC",
    specialty: "Cardiology",
    visitType: "In-Person Visit",
    status: "Confirmed",
    timeLabel: "Today, 02:15 PM",
    location: "Pavilion Wing B · Main Campus",
    canReschedule: true,
  },
  {
    id: 2,
    initials: "RM",
    doctor: "Dr. Rajiv Mehta, MD",
    specialty: "Neurology",
    visitType: "Video Telehealth",
    status: "Pending",
    timeLabel: "Oct 28, 2025 · 10:30 AM",
    location: "Secure Video Room",
    canReschedule: false,
  },
];

const INITIAL_PAST = [
  {
    id: 101,
    initials: "SJ",
    doctor: "Dr. Sarah Jenkins, MD, FACC",
    specialty: "Cardiology",
    visitType: "In-Person Visit",
    status: "Completed",
    timeLabel: "Oct 10, 2025 · 11:00 AM",
    location: "Pavilion Wing B · Main Campus",
    canReschedule: false,
  },
];

const MEDICAL_RECORDS = [
  {
    id: 1,
    title: "Complete Blood Count (CBC) Panel",
    meta: "Oct 18, 2025 · Dr. Sarah Jenkins, MD, FACC",
    kind: "lab",
  },
  {
    id: 2,
    title: "Cardiology Consultation Summary",
    meta: "Oct 10, 2025 · Dr. Sarah Jenkins, MD, FACC",
    kind: "summary",
  },
  {
    id: 3,
    title: "Lisinopril 10mg Digital Prescription",
    meta: "Oct 10, 2025 · Dr. Sarah Jenkins, MD, FACC",
    kind: "prescription",
  },
];

// Server Component entry for the General User Dashboard
export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  const user = session.user;

  return (
    <div
      id="user-dashboard-page"
      className="min-h-screen w-full bg-gradient-to-br from-[#F4F8FD] via-[#F8FAFC] to-[#EEF4FB] dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 text-[#0B1F3A] dark:text-slate-100 flex"
    >
      {/* Left Sidebar Navigation */}
      <DashboardSidebar />

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar with User Avatar & Fallback */}
        <DashboardTopbar user={user} />

        {/* Dashboard Content */}
        <main className="flex-1 px-4 py-6 sm:px-8 sm:py-7">
          <div className="mx-auto max-w-6xl space-y-6">
            {/* Welcome Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-2xl border border-sky-200/70 dark:border-sky-900/60 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-5 py-4 shadow-xs">
              <div>
                <h2 className="text-base sm:text-lg font-bold tracking-tight text-[#0B1F3A] dark:text-white">
                  Welcome back, {user.name || "Patient"}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Manage your upcoming appointments, clinical reports, and personal profile.
                </p>
              </div>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-sky-50 dark:bg-sky-950/80 border border-sky-200/80 dark:border-sky-800 px-3 py-1 text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Active Patient Portal
              </span>
            </div>

            {/* 4 Summary Metric Cards */}
            <StatCardsGrid
              upcomingCount={INITIAL_UPCOMING.length}
              completedCount={14}
              pendingCount={1}
              recordsCount={MEDICAL_RECORDS.length + 5}
            />

            {/* Appointments List with Upcoming / Past Tabs */}
            <AppointmentsSection
              upcomingInitial={INITIAL_UPCOMING}
              pastInitial={INITIAL_PAST}
            />

            {/* Bottom Two-Column Grid: Records & Account Profile */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7">
                <MedicalRecordsCard records={MEDICAL_RECORDS} />
              </div>
              <div className="lg:col-span-5">
                <AccountProfileCard user={user} />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}