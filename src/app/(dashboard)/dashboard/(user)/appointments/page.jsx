import React from "react";
import AppointmentFilterBar from "./_components/AppointmentFilterBar";
import ScheduledVisitsSection from "./_components/ScheduledVisitsSection";
import RecentPastVisitsSection from "./_components/RecentPastVisitsSection";

const INITIAL_VISITS = [
  {
    id: 1,
    initials: "SJ",
    doctor: "Dr. Sarah Jenkins, MD, FACC",
    specialty: "Cardiology · Chief of Cardiovascular Medicine",
    visitType: "In-Person Visit",
    status: "Confirmed",
    bucket: "upcoming",
    timeLabel: "Today, 02:15 PM",
    dateWindow: "30d",
    location: "Pavilion Wing B · Main Campus (800 Medical Center Blvd)",
    note: "Bring recent lab results · Arrive 15 mins early",
    primaryAction: "reschedule",
    secondaryAction: "directions",
  },
  {
    id: 2,
    initials: "RM",
    doctor: "Dr. Rajiv Mehta, MD",
    specialty: "Neurology",
    visitType: "Video Telehealth",
    status: "Pending",
    bucket: "pending",
    timeLabel: "Oct 28, 2025 · 10:30 AM",
    dateWindow: "90d",
    location: "Secure Video Room",
    note: "",
    primaryAction: "video",
    secondaryAction: "details",
  },
];

const INITIAL_PAST_VISITS = [
  {
    id: 101,
    initials: "ER",
    doctor: "Dr. Elena Rostova, MD",
    specialty: "Pediatrics / Follow-up · Oct 10, 2025",
    status: "Completed",
  },
  {
    id: 102,
    initials: "MV",
    doctor: "Dr. Marcus Vance, MD",
    specialty: "Primary Care · Annual Wellness Exam · Sep 18, 2025",
    status: "Completed",
  },
];

// Server Component rendering the full appointments view with modular child sections
export default function AppointmentsPage() {
  return (
    <div
      id="appointments-page-container"
      className="mx-auto max-w-6xl space-y-6 text-[#0B1F3A] dark:text-slate-100"
    >
      <AppointmentFilterBar initialVisits={INITIAL_VISITS} />
      <RecentPastVisitsSection
        visits={INITIAL_PAST_VISITS}
        totalPastCount={14}
      />
    </div>
  );
}