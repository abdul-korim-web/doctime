import React from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import AdminStatCardsGrid from "./AdminStatCardsGrid";
import PendingDoctorApprovalsCard from "./PendingDoctorApprovalsCard";
import DepartmentCapacityCard from "./DepartmentCapacityCard";
import AuditLogsCard from "./AuditLogsCard";
import GlobalSystemControlsCard from "./GlobalSystemControlsCard";
import InfrastructureServicesCard from "./InfrastructureServicesCard";
import QuickAdminActionsCard from "./QuickAdminActionsCard";

const INITIAL_PENDING_APPROVALS = [
  {
    id: 1,
    initials: "NI",
    name: "Dr. Nadia Islam",
    verificationStatus: "Docs Verified",
    specialty: "Cardiology",
    licenseId: "MD 88412",
    submittedAgo: "2h ago",
    primaryAction: "Approve",
  },
  {
    id: 2,
    initials: "MT",
    name: "Dr. Marcus Thorne",
    verificationStatus: "Docs Verified",
    specialty: "Neurology",
    licenseId: "MD 77309",
    submittedAgo: "5h ago",
    primaryAction: "Approve",
  },
  {
    id: 3,
    initials: "PN",
    name: "Dr. Priya Nair",
    verificationStatus: "Pending NPI Check",
    specialty: "Pediatrics",
    licenseId: "MD 91204",
    submittedAgo: "1d ago",
    primaryAction: "Review",
  },
];

const DEPARTMENT_CAPACITY = [
  {
    id: "cardiology",
    name: "Cardiology",
    doctors: 42,
    bookings: 118,
    utilization: 92,
    status: "High Load",
  },
  {
    id: "internal-medicine",
    name: "Internal Medicine",
    doctors: 58,
    bookings: 142,
    utilization: 78,
    status: "Optimal",
  },
  {
    id: "neurology",
    name: "Neurology",
    doctors: 29,
    bookings: 76,
    utilization: 84,
    status: "Optimal",
  },
  {
    id: "orthopedics",
    name: "Orthopedics",
    doctors: 34,
    bookings: 76,
    utilization: 90,
    status: "High Load",
  },
];

const RECENT_AUDIT_LOGS = [
  {
    id: 1,
    title: "Physician Account Approved",
    description:
      "Dr. Elena Rostova (Dermatology) verified and granted portal access",
    actor: "Root Admin",
    timeAgo: "14 mins ago",
    tone: "navy",
  },
  {
    id: 2,
    title: "HIPAA Encrypted Backup Completed",
    description:
      "Automated AES-256 snapshot synced across US-East & US-West vaults",
    actor: "System Cron",
    timeAgo: "1 hour ago",
    tone: "emerald",
  },
  {
    id: 3,
    title: "Telehealth Gateway Scaled",
    description:
      "Added +4 WebRTC media relay nodes for peak morning clinic hours",
    actor: "Auto-Scaler",
    timeAgo: "3 hours ago",
    tone: "sky",
  },
  {
    id: 4,
    title: "Admin Role Updated",
    description:
      "Compliance Officer permissions updated for Audit Log export",
    actor: "Root Admin",
    timeAgo: "5 hours ago",
    tone: "navy",
  },
];

// Server Component entry for the Root Admin System Overview Dashboard
export default async function AdminDashboardLayout({ user: passedUser }) {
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

  return (
    <div
      id="admin-dashboard-page"
      className="mx-auto max-w-6xl space-y-6 text-[#0B1F3A] dark:text-slate-100"
    >
      {/* Top 4 System KPI Cards */}
      <AdminStatCardsGrid
        totalUsers="14,820"
        activePhysicians={186}
        pendingApprovalsCount={8}
        todayAppointments={412}
        systemUptime="99.98%"
      />

      {/* Main 12-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Doctor Approvals, Department Capacity & Audit Logs */}
        <div className="lg:col-span-8 space-y-6 min-w-0">
          <PendingDoctorApprovalsCard
            initialApprovals={INITIAL_PENDING_APPROVALS}
            totalPendingCount={8}
          />
          <DepartmentCapacityCard departments={DEPARTMENT_CAPACITY} />
          <AuditLogsCard logs={RECENT_AUDIT_LOGS} />
        </div>

        {/* Right Column: Global Controls, Infrastructure Status & Quick Actions */}
        <div className="lg:col-span-4 space-y-6 min-w-0">
          <GlobalSystemControlsCard />
          <InfrastructureServicesCard />
          <QuickAdminActionsCard />
        </div>
      </div>
    </div>
  );
}
