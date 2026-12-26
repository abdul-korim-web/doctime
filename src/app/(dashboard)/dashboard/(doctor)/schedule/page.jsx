import React, { Suspense } from "react";
import ScheduleKpiRow from "./_components/ScheduleKpiRow";
import ScheduleToolbar from "./_components/ScheduleToolbar";
import ClinicAvailabilityCard from "./_components/ClinicAvailabilityCard";
import RoomAllocationCard from "./_components/RoomAllocationCard";
import UpcomingRemindersCard from "./_components/UpcomingRemindersCard";

const SCHEDULE_KPIS = [
  {
    id: "today-appts",
    label: "Today's Appointments",
    value: 3,
    sub: "Next: 02:15 PM · Wing B",
    tone: "sky",
  },
  {
    id: "in-person",
    label: "In-Person Visits",
    value: 2,
    sub: "Pavilion Wing B",
    tone: "indigo",
  },
  {
    id: "telehealth",
    label: "Telehealth Sessions",
    value: 1,
    sub: "Secure Room",
    tone: "emerald",
  },
  {
    id: "open-slots",
    label: "Open Slots",
    value: 4,
    sub: "Available today",
    tone: "amber",
  },
];

const INITIAL_SCHEDULE_ITEMS = [
  {
    id: "sch-1",
    hour: "09:00 AM",
    timeRange: "09:00 AM – 09:45 AM",
    initials: "MR",
    patient: "Michael Roberts · 58M",
    visitType: "In-Person Visit",
    status: "Confirmed",
    room: "Pavilion Wing B · Room 304",
    complaint: "Echocardiogram Follow-Up & BP Review",
    actionLabel: "Start Visit",
    kind: "appointment",
  },
  {
    id: "sch-2",
    hour: "12:30 PM",
    timeRange: "12:30 PM – 02:00 PM",
    title: "Lunch & Charting Break",
    note: "Blocked automatically · Clinic phones routed to front desk",
    kind: "break",
  },
  {
    id: "sch-3",
    hour: "02:15 PM",
    timeRange: "02:15 PM – 03:00 PM",
    initials: "EG",
    patient: "Elena Gonzalez · 44F",
    visitType: "Video Telehealth",
    status: "Pending",
    room: "Secure Telehealth Room",
    complaint: "AFib Medication Adjustment Consultation",
    actionLabel: "Join Video",
    kind: "appointment",
  },
  {
    id: "sch-4",
    hour: "03:45 PM",
    timeRange: "03:45 PM – 04:30 PM",
    initials: "DB",
    patient: "Daniel Brooks · 51M",
    visitType: "In-Person Visit",
    status: "Confirmed",
    room: "Pavilion Wing B · Room 304",
    complaint: "Annual Preventive Cardiology Screening",
    actionLabel: "Start Visit",
    kind: "appointment",
  },
];

const SHIFT_BLOCKS = [
  {
    id: "shift-1",
    range: "09:00 AM – 12:30 PM",
    label: "Morning Outpatient Clinic",
    status: "Active",
  },
  {
    id: "shift-2",
    range: "02:00 PM – 04:30 PM",
    label: "Afternoon Consults & Telehealth",
    status: "Active",
  },
];

const ROOM_ALLOCATIONS = [
  { id: "r-3a", name: "Room 3A", meta: "Ready for next patient", status: "Available" },
  { id: "r-3b", name: "Room 3B", meta: "Elena Vance · 12 mins", status: "Occupied" },
  { id: "r-th", name: "Telehealth Room", meta: "1 waiting room session", status: "Active" },
];

const REMINDERS = [
  {
    id: "rem-1",
    title: "Pre-visit CBC & Lipid labs pending",
    detail: "Elena Gonzalez · Due before 02:15 PM",
  },
  {
    id: "rem-2",
    title: "Confirm tomorrow's 09:00 AM block",
    detail: "2 cardiology follow-ups awaiting sign-off",
  },
];

// Server Component entry for the Physician Today's Schedule page
export default function TodaysSchedulePage() {
  return (
    <div
      id="todays-schedule-page"
      className="mx-auto max-w-7xl space-y-5 text-[#0B1F3A] dark:text-slate-100"
    >
      <ScheduleKpiRow metrics={SCHEDULE_KPIS} />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-8 min-w-0">
          <Suspense
            fallback={
              <div className="h-96 w-full animate-pulse rounded-2xl bg-white/80 dark:bg-slate-900/80" />
            }
          >
            <ScheduleToolbar initialItems={INITIAL_SCHEDULE_ITEMS} />
          </Suspense>
        </div>

        <div className="xl:col-span-4 space-y-5 min-w-0">
          <ClinicAvailabilityCard
            campus="Main Campus"
            shifts={SHIFT_BLOCKS}
          />
          <RoomAllocationCard rooms={ROOM_ALLOCATIONS} />
          <UpcomingRemindersCard reminders={REMINDERS} />
        </div>
      </div>
    </div>
  );
}