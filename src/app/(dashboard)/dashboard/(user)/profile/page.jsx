import React, { Suspense } from "react";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import PersonalInfoCard from "./_components/PersonalInfoCard";
import EmergencyInsuranceCard from "./_components/EmergencyInsuranceCard";
import SecurityPasswordCard from "./_components/SecurityPasswordCard";
import NotificationPreferencesCard from "./_components/NotificationPreferencesCard";

const INITIAL_EMERGENCY_INSURANCE = {
  contactName: "John Doe",
  relationship: "Spouse",
  emergencyPhone: "(555) 987-6543",
  insuranceProvider: "BlueCross BlueShield",
  memberId: "BCBS-8849201",
};

const INITIAL_NOTIFICATIONS = {
  appointmentReminders: true,
  labResultsReady: true,
  prescriptionRefillAlerts: true,
  telehealthLinkNotifications: false,
};

// Async child component wrapped in Suspense so navigation stays instant
async function ProfileSettingsContent() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const initialPersonalInfo = {
    name: session?.user?.name || "Jane Doe",
    dateOfBirth: "May 14, 1990",
    email: session?.user?.email || "jane.doe@example.com",
    phone: session?.user?.phone || "(555) 234-5678",
    address: "420 Oakwood Ave, Apt 4B, Boston, MA 02116",
    image: session?.user?.image || "",
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-6 space-y-6 min-w-0">
        <PersonalInfoCard initialData={initialPersonalInfo} />
        <SecurityPasswordCard />
      </div>

      <div className="lg:col-span-6 space-y-6 min-w-0">
        <EmergencyInsuranceCard initialData={INITIAL_EMERGENCY_INSURANCE} />
        <NotificationPreferencesCard initialPrefs={INITIAL_NOTIFICATIONS} />
      </div>
    </div>
  );
}

// Page shell renders immediately while session data streams inside Suspense
export default function ProfileSettingsPage() {
  return (
    <div
      id="profile-settings-page"
      className="mx-auto max-w-6xl text-[#0B1F3A] dark:text-slate-100"
    >
      <Suspense
        fallback={
          <div className="h-64 w-full animate-pulse rounded-2xl bg-white/70 dark:bg-slate-900/70" />
        }
      >
        <ProfileSettingsContent />
      </Suspense>
    </div>
  );
}