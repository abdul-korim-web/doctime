import React, { Suspense } from "react";
import GlobalSettingsWorkspace from "./_components/GlobalSettingsWorkspace";
import ComplianceStatusCard from "./_components/ComplianceStatusCard";
import RecentChangesCard from "./_components/RecentChangesCard";
import SystemActionsCard from "./_components/SystemActionsCard";

const INITIAL_SETTINGS = {
  orgName: "DocTime Health Network",
  supportEmail: "support@doctime.org",
  timezone: "America/Chicago (CST/CDT)",
  maintenanceMode: false,
  enforce2fa: true,
  sessionTimeout: "15 Minutes (HIPAA Standard)",
  passwordRotation: "Every 90 Days",
  ipAllowlist: true,
  hdWebrtc: true,
  slotDuration: "30 Minutes",
  autoCancelAfter: "24 Hours",
  allowSelfRescheduling: true,
};

const COMPLIANCE_CHECKS = [
  "AES-256 Encryption Active",
  "2FA Enforced for Clinical Staff",
  "Automated Daily Backups (US-East & US-West)",
  "Audit Logging Enabled",
];

const RECENT_CHANGES = [
  {
    id: "chg-1",
    title: "Session Timeout updated to 15m",
    meta: "by Root Admin · 2h ago",
  },
  {
    id: "chg-2",
    title: "Telehealth Gateway scaled",
    meta: "by Auto-Scaler · 5h ago",
  },
  {
    id: "chg-3",
    title: "2FA Policy enforced",
    meta: "by Root Admin · 2d ago",
  },
];

// Server Component entry for Root Admin Global Settings
export default function GlobalSettingsPage() {
  return (
    <div
      id="root-admin-global-settings-page"
      className="mx-auto max-w-7xl text-[#0B1F3A] dark:text-slate-100"
    >
      <Suspense
        fallback={
          <div className="h-96 w-full animate-pulse rounded-2xl bg-white/80 dark:bg-slate-900/80" />
        }
      >
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          <div className="xl:col-span-8 min-w-0">
            <GlobalSettingsWorkspace initialSettings={INITIAL_SETTINGS} />
          </div>

          <div className="xl:col-span-4 space-y-5 min-w-0">
            <ComplianceStatusCard
              badge="HIPAA Compliant · 99/100"
              checks={COMPLIANCE_CHECKS}
            />
            <RecentChangesCard changes={RECENT_CHANGES} />
            <SystemActionsCard defaultConfig={INITIAL_SETTINGS} />
          </div>
        </div>
      </Suspense>
    </div>
  );
}