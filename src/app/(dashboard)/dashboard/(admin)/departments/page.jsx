import React, { Suspense } from "react";
import DepartmentsKpiGrid from "./_components/DepartmentsKpiGrid";
import DepartmentsExplorer from "./_components/DepartmentsExplorer";

const KPI_CARDS = [
  {
    id: "total-departments",
    label: "Total Departments",
    value: "18",
    sub: "4 Hospital Wings",
    tone: "sky",
    icon: "building",
  },
  {
    id: "active-clinics",
    label: "Active Clinics",
    value: "24",
    sub: "22 Open · 2 Maintenance",
    tone: "emerald",
    icon: "clinic",
  },
  {
    id: "avg-capacity",
    label: "Avg. Network Capacity",
    value: "84%",
    sub: "Peak: Cardiology (92%)",
    tone: "rose",
    icon: "trending",
  },
  {
    id: "assigned-physicians",
    label: "Assigned Physicians",
    value: "186",
    sub: "100% Rostered",
    tone: "slate",
    icon: "stethoscope",
  },
];

const INITIAL_DEPARTMENTS = [
  {
    id: "dept-cardiology",
    name: "Cardiology & Heart Center",
    icon: "heart",
    wing: "main",
    status: "Active",
    loadLabel: "High Load",
    location: "Main Campus · Wing B",
    physiciansCount: 42,
    capacityPct: 92,
    capacityNote: "92% Capacity",
    bookedSlots: 166,
    dailySlotLimit: 180,
    acceptingBookings: true,
    headOfDept: "Dr. Sarah Jenkins, MD",
    coordinator: "David Kim",
    activePhysicians: "42 Rostered",
    hoursMonFri: "07:30 AM – 06:30 PM",
    hoursSat: "08:00 AM – 02:00 PM",
    rooms: "16 Exam Rooms · 4 Cath Bays",
  },
  {
    id: "dept-internal",
    name: "Internal Medicine",
    icon: "stethoscope",
    wing: "main",
    status: "Active",
    loadLabel: "",
    location: "Main Campus · Wing A",
    physiciansCount: 58,
    capacityPct: 78,
    capacityNote: "78% Capacity (Optimal)",
    bookedSlots: 140,
    dailySlotLimit: 180,
    acceptingBookings: true,
    headOfDept: "Dr. Marcus Vance, MD",
    coordinator: "Elena Rostova",
    activePhysicians: "58 Rostered",
    hoursMonFri: "07:30 AM – 06:30 PM",
    hoursSat: "08:00 AM – 01:00 PM",
    rooms: "18 Exam Rooms · 4 Triage Bays",
  },
  {
    id: "dept-neurology",
    name: "Neurology & Stroke",
    icon: "brain",
    wing: "main",
    status: "Active",
    loadLabel: "",
    location: "Main Campus · Wing C",
    physiciansCount: 29,
    capacityPct: 84,
    capacityNote: "84% Capacity (Optimal)",
    bookedSlots: 101,
    dailySlotLimit: 120,
    acceptingBookings: true,
    headOfDept: "Dr. Rajiv Mehta, MD",
    coordinator: "Sophia Rodriguez",
    activePhysicians: "29 Rostered",
    hoursMonFri: "08:00 AM – 05:30 PM",
    hoursSat: "09:00 AM – 01:00 PM",
    rooms: "12 Exam Rooms · 2 Neuro Bays",
  },
  {
    id: "dept-orthopedics",
    name: "Orthopedics & Sports",
    icon: "bone",
    wing: "outpatient",
    status: "Active",
    loadLabel: "High Load",
    location: "Westside Outpatient",
    physiciansCount: 34,
    capacityPct: 90,
    capacityNote: "90% Capacity",
    bookedSlots: 135,
    dailySlotLimit: 150,
    acceptingBookings: true,
    headOfDept: "Dr. Liam O'Connor, MD",
    coordinator: "Marcus Chen",
    activePhysicians: "34 Rostered",
    hoursMonFri: "08:00 AM – 06:00 PM",
    hoursSat: "08:30 AM – 12:30 PM",
    rooms: "14 Exam Rooms · 3 Ortho Bays",
  },
  {
    id: "dept-pediatrics",
    name: "Pediatrics & Family Care",
    icon: "baby",
    wing: "telehealth",
    status: "Maintenance",
    loadLabel: "",
    location: "Northgate Clinic",
    physiciansCount: 23,
    capacityPct: 65,
    capacityNote: "65% Capacity (Optimal)",
    bookedSlots: 65,
    dailySlotLimit: 100,
    acceptingBookings: false,
    headOfDept: "Dr. Priya Nair, MD",
    coordinator: "Nadia Islam",
    activePhysicians: "23 Rostered",
    hoursMonFri: "08:30 AM – 05:00 PM",
    hoursSat: "09:00 AM – 12:00 PM",
    rooms: "10 Exam Rooms · 2 Pediatric Bays",
  },
];

// Server Component entry for Root Admin Departments & Clinics management
export default function DepartmentsAndClinicsPage() {
  return (
    <div
      id="root-admin-departments-page"
      className="mx-auto max-w-7xl space-y-5 text-[#0B1F3A] dark:text-slate-100"
    >
      <DepartmentsKpiGrid cards={KPI_CARDS} />

      <Suspense
        fallback={
          <div className="h-96 w-full animate-pulse rounded-2xl bg-white/80 dark:bg-slate-900/80" />
        }
      >
        <DepartmentsExplorer
          initialDepartments={INITIAL_DEPARTMENTS}
          totalDepartmentsCount={18}
        />
      </Suspense>
    </div>
  );
}