import React, { Suspense } from "react";
import UsersKpiGrid from "./_components/UsersKpiGrid";
import UsersDirectoryExplorer from "./_components/UsersDirectoryExplorer";

const KPI_METRICS = [
  {
    id: "total-users",
    label: "Total Registered Users",
    value: "14,820",
    pill: "+4.2% this month",
    tone: "emerald",
    icon: "users",
  },
  {
    id: "active-patients",
    label: "Active Patients",
    value: "14,412",
    pill: "97.2% verified",
    tone: "sky",
    icon: "activity",
  },
  {
    id: "new-registrations",
    label: "New Registrations (7d)",
    value: "318",
    sub: "Avg. 45/day",
    tone: "indigo",
    icon: "userPlus",
  },
  {
    id: "suspended",
    label: "Suspended / Flagged",
    value: "14",
    pill: "Requires review",
    tone: "rose",
    icon: "shield",
  },
];

const INITIAL_USERS = [
  {
    id: "usr-1",
    initials: "EV",
    name: "Eleanor Vance",
    code: "#PT-90421",
    email: "eleanor.vance@email.com",
    role: "Patient",
    roleBadge: "Patient",
    status: "Active",
    activity: "Last active 12 mins ago",
    phone: "(555) 234 8910",
    dob: "May 14, 1982 (43y)",
    primaryClinic: "Main Campus · Wing B",
    insurance: "BlueCross PPO",
    twoFactor: "Enabled",
    portalAccess: true,
    lastAppointment: "Cardiology · Oct 24",
    upcomingAppointment: "Nov 02, 10:30 AM",
  },
  {
    id: "usr-2",
    initials: "MC",
    name: "Marcus Chen",
    code: "#PT-88310",
    email: "m.chen@email.com",
    role: "Patient",
    roleBadge: "Patient",
    status: "Active",
    activity: "Last active 2 hours ago",
    phone: "(555) 612 4401",
    dob: "Aug 03, 1990 (36y)",
    primaryClinic: "Outpatient Clinic A",
    insurance: "Aetna HMO",
    twoFactor: "Enabled",
    portalAccess: true,
    lastAppointment: "Internal Med · Oct 19",
    upcomingAppointment: "Nov 10, 02:00 PM",
  },
  {
    id: "usr-3",
    initials: "SR",
    name: "Sophia Rodriguez",
    code: "#PT-91004",
    email: "s.rodriguez@email.com",
    role: "Patient",
    roleBadge: "Patient",
    status: "Pending Verification",
    activity: "Registered 1 day ago",
    phone: "(555) 390 1182",
    dob: "Jan 22, 1996 (30y)",
    primaryClinic: "Main Campus · Wing A",
    insurance: "UnitedHealthcare",
    twoFactor: "Pending",
    portalAccess: false,
    lastAppointment: "None",
    upcomingAppointment: "Nov 05, 09:30 AM",
  },
  {
    id: "usr-4",
    initials: "DK",
    name: "David Kim",
    code: "#ST-1042",
    email: "d.kim@doctime.org",
    role: "Clinic Coordinator",
    roleBadge: "Clinic Coordinator",
    status: "Active",
    activity: "Last active 5 mins ago",
    phone: "(555) 812 0043",
    dob: "Nov 11, 1988 (38y)",
    primaryClinic: "Operations Desk · Wing B",
    insurance: "Staff Coverage",
    twoFactor: "Enabled",
    portalAccess: true,
    lastAppointment: "Staff Shift · Today",
    upcomingAppointment: "Tomorrow, 08:00 AM",
  },
  {
    id: "usr-5",
    initials: "LO",
    name: "Liam O'Connor",
    code: "#PT-77219",
    email: "liam.oconnor@email.com",
    role: "Patient",
    roleBadge: "Patient",
    status: "Suspended",
    activity: "Flagged 3 days ago",
    phone: "(555) 704 9912",
    dob: "Mar 09, 1979 (47y)",
    primaryClinic: "Surgical Pavilion",
    insurance: "Cigna PPO",
    twoFactor: "Disabled",
    portalAccess: false,
    lastAppointment: "Orthopedics · Sep 30",
    upcomingAppointment: "Hold / Flagged",
  },
];

// Server Component entry for the Root Admin Users & Patients directory
export default function UsersAndPatientsPage() {
  return (
    <div
      id="root-admin-users-page"
      className="mx-auto max-w-7xl space-y-5 text-[#0B1F3A] dark:text-slate-100"
    >
      <UsersKpiGrid metrics={KPI_METRICS} />

      <Suspense
        fallback={
          <div className="h-96 w-full animate-pulse rounded-2xl bg-white/80 dark:bg-slate-900/80" />
        }
      >
        <UsersDirectoryExplorer
          initialUsers={INITIAL_USERS}
          totalDirectoryCount={14820}
        />
      </Suspense>
    </div>
  );
}