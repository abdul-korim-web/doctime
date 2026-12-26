import React, { Suspense } from "react";
import ApprovalsKpiGrid from "./_components/ApprovalsKpiGrid";
import ApprovalsExplorer from "./_components/ApprovalsExplorer";
import VerificationPolicyCard from "./_components/VerificationPolicyCard";

const KPI_CARDS = [
  {
    id: "pending",
    label: "Pending Review",
    value: "8",
    sub: "3 Docs Verified, 5 NPI Check",
    tone: "sky",
  },
  {
    id: "approved",
    label: "Approved This Month",
    value: "24",
    sub: "+18% onboarding velocity",
    tone: "emerald",
  },
  {
    id: "avg-time",
    label: "Avg. Verification Time",
    value: "4.2 hrs",
    sub: "SLA target: < 24 hrs",
    tone: "indigo",
  },
  {
    id: "rejected",
    label: "Rejected / Flagged",
    value: "2",
    sub: "Expired or mismatched license",
    tone: "rose",
  },
];

const INITIAL_APPLICANTS = [
  {
    id: "doc-1",
    initials: "NI",
    name: "Dr. Nadia Islam",
    specialty: "Cardiology",
    license: "License #MD-88412",
    npi: "NPI #1948273610",
    submitted: "Submitted 2h ago",
    submittedHours: 2,
    affiliation: "Hospital affiliation: Main Campus Wing B",
    badge: "Docs Verified",
    badgeTone: "emerald",
    bucket: "pending",
    docVerified: true,
    checks: [
      {
        title: "Medical License",
        detail: "#MD-88412 — Active, State Board Verified",
      },
      {
        title: "NPI Registry Match",
        detail: "1948273610 — Exact Match",
      },
      {
        title: "DEA & Malpractice Insurance",
        detail: "Uploaded · Valid through 2027",
      },
    ],
  },
  {
    id: "doc-2",
    initials: "MT",
    name: "Dr. Marcus Thorne",
    specialty: "Neurology",
    license: "License #MD-77309",
    npi: "NPI #1827364591",
    submitted: "Submitted 5h ago",
    submittedHours: 5,
    affiliation: "Telehealth & In-Person",
    badge: "Docs Verified",
    badgeTone: "emerald",
    bucket: "pending",
    docVerified: true,
    checks: [
      {
        title: "Medical License",
        detail: "#MD-77309 — Active, State Board Verified",
      },
      {
        title: "NPI Registry Match",
        detail: "1827364591 — Exact Match",
      },
      {
        title: "DEA & Malpractice Insurance",
        detail: "Uploaded · Valid through 2026",
      },
    ],
  },
  {
    id: "doc-3",
    initials: "PN",
    name: "Dr. Priya Nair",
    specialty: "Pediatrics",
    license: "License #MD-91204",
    npi: "NPI #1736459820",
    submitted: "Submitted 1d ago",
    submittedHours: 24,
    affiliation: "Outpatient Pediatrics Wing",
    badge: "Pending NPI Check",
    badgeTone: "sky",
    bucket: "npi",
    docVerified: false,
    checks: [
      {
        title: "Medical License",
        detail: "#MD-91204 — Active, Pending Final Sync",
      },
      {
        title: "NPI Registry Match",
        detail: "1736459820 — Verification Queued",
      },
      {
        title: "DEA & Malpractice Insurance",
        detail: "Uploaded · Under Review",
      },
    ],
  },
  {
    id: "doc-4",
    initials: "LO",
    name: "Dr. Liam O'Connor",
    specialty: "Orthopedics",
    license: "License #MD-65421",
    npi: "NPI #1625348912",
    submitted: "Submitted 2d ago",
    submittedHours: 48,
    affiliation: "Surgical Pavilion",
    badge: "Pending License Upload",
    badgeTone: "rose",
    bucket: "pending",
    docVerified: false,
    checks: [
      {
        title: "Medical License",
        detail: "#MD-65421 — Additional Document Requested",
      },
      {
        title: "NPI Registry Match",
        detail: "1625348912 — Exact Match",
      },
      {
        title: "DEA & Malpractice Insurance",
        detail: "Missing Renewal Certificate",
      },
    ],
  },
];

const POLICY_ITEMS = [
  {
    id: "auto-npi",
    title: "Auto-NPI Check: Active",
    description:
      "NPPES registry sync runs every 15 minutes for new submissions.",
  },
  {
    id: "2fa-enforced",
    title: "2FA Requirement Enforced",
    description:
      "All approved physicians must enroll hardware or TOTP 2FA on first login.",
  },
];

// Server Component entry for Root Admin Doctor Approvals view
export default function DoctorApprovalsPage() {
  return (
    <div
      id="root-admin-doctor-approvals-page"
      className="mx-auto max-w-7xl space-y-5 text-[#0B1F3A] dark:text-slate-100"
    >
      <ApprovalsKpiGrid cards={KPI_CARDS} />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        <div className="xl:col-span-8 min-w-0">
          <Suspense
            fallback={
              <div className="h-96 w-full animate-pulse rounded-2xl bg-white/80 dark:bg-slate-900/80" />
            }
          >
            <ApprovalsExplorer initialApplicants={INITIAL_APPLICANTS} />
          </Suspense>
        </div>

        <div className="xl:col-span-4 min-w-0">
          <VerificationPolicyCard
            policies={POLICY_ITEMS}
            recentAudit="Dr. Elena Rostova (Dermatology) approved by Root Admin · 38m ago"
          />
        </div>
      </div>
    </div>
  );
}