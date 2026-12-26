import React, { Suspense } from "react";
import QueueKpiGrid from "./_components/QueueKpiGrid";
import PatientQueueExplorer from "./_components/PatientQueueExplorer";
import ExamRoomStatusCard from "./_components/ExamRoomStatusCard";
import ClinicStatusCard from "./_components/ClinicStatusCard";

const KPI_METRICS = [
  {
    id: "waiting",
    value: 3,
    label: "Checked-In & Waiting",
    pill: "Avg wait: 8 mins",
    tone: "sky",
  },
  {
    id: "in-room",
    value: 1,
    label: "In Consultation",
    pill: "Room 3B · Wing B",
    tone: "indigo",
  },
  {
    id: "urgent",
    value: 1,
    label: "Triage Urgent",
    pill: "Chest pain / ECG",
    tone: "rose",
  },
  {
    id: "completed",
    value: 8,
    label: "Completed Today",
    pill: "On schedule",
    tone: "emerald",
  },
];

const INITIAL_QUEUE = [
  {
    id: "pq-1",
    name: "Jane Doe · 35F",
    mrn: "MRN: #DT-8842",
    status: "Urgent",
    stage: "waiting",
    waitLabel: "14 mins",
    waitSub: "Checked In",
    waitTone: "rose",
    visitType: "In-Person",
    summary: "Follow-up · Hypertension & Palpitations",
    location: "In-Person · Wing B (Waiting Room)",
    vitals: "BP 148/92 · HR 96",
    priorityScore: 1,
    primaryAction: "Call to Room / Start Visit",
  },
  {
    id: "pq-2",
    name: "Elena Vance · 41F",
    mrn: "MRN: #DT-7719",
    status: "In Progress",
    stage: "in-room",
    waitLabel: "12 mins",
    waitSub: "In Room 3B",
    waitTone: "sky",
    visitType: "In-Person",
    summary: "Initial Consultation · Chest Tightness",
    location: "In-Person · Wing B",
    vitals: "BP 124/80 · HR 74",
    priorityScore: 2,
    primaryAction: "Resume Visit",
  },
  {
    id: "pq-3",
    name: "Michael Ross · 52M",
    mrn: "MRN: #DT-6504",
    status: "Confirmed",
    stage: "waiting",
    waitLabel: "6 mins",
    waitSub: "Video Room",
    waitTone: "slate",
    visitType: "Video Telehealth",
    summary: "ECG & Echo Review",
    location: "Video Telehealth",
    vitals: "",
    priorityScore: 3,
    primaryAction: "Join Video",
  },
  {
    id: "pq-4",
    name: "Marcus Chen · 64M",
    mrn: "MRN: #DT-5190",
    status: "Checked In",
    stage: "waiting",
    waitLabel: "3 mins",
    waitSub: "Checked In",
    waitTone: "slate",
    visitType: "In-Person",
    summary: "Medication Refill · Lisinopril",
    location: "In-Person · Wing B",
    vitals: "BP 128/82 · HR 70",
    priorityScore: 4,
    primaryAction: "Start Visit",
  },
];

const EXAM_ROOMS = [
  {
    id: "room-3a",
    name: "Room 3A",
    detail: "Ready for next patient",
    badge: "Available",
    badgeTone: "emerald",
  },
  {
    id: "room-3b",
    name: "Room 3B",
    detail: "Elena Vance · 12 mins",
    badge: "Occupied",
    badgeTone: "sky",
  },
  {
    id: "room-3c",
    name: "Room 3C",
    detail: "Sanitizing in progress",
    badge: "Cleaning / Prep",
    badgeTone: "slate",
  },
  {
    id: "room-telehealth",
    name: "Telehealth Room",
    detail: "Michael Ross",
    badge: "1 Waiting",
    badgeTone: "indigo",
  },
];

const CLINIC_INFO = {
  locationLabel: "Accepting Patients · Wing B",
  shiftHours: "Shift Hours: 08:00 AM – 05:00 PM",
  telehealthTitle: "Telehealth Availability",
  telehealthSubtitle: "Online for urgent video consults",
  defaultOnline: true,
};

// Server Component entry for the Physician Patient Queue view
export default function PatientQueuePage() {
  return (
    <div
      id="patient-queue-page"
      className="mx-auto max-w-7xl space-y-5 text-[#0B1F3A] dark:text-slate-100"
    >
      <QueueKpiGrid metrics={KPI_METRICS} />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-8 min-w-0">
          <Suspense
            fallback={
              <div className="h-96 w-full animate-pulse rounded-2xl bg-white/80 dark:bg-slate-900/80" />
            }
          >
            <PatientQueueExplorer initialQueue={INITIAL_QUEUE} completedCount={8} />
          </Suspense>
        </div>

        <div className="xl:col-span-4 space-y-5 min-w-0">
          <ExamRoomStatusCard
            subtitle="Wing B · Cardiology Outpatient"
            rooms={EXAM_ROOMS}
          />
          <ClinicStatusCard clinic={CLINIC_INFO} />
        </div>
      </div>
    </div>
  );
}