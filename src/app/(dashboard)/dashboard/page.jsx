import React, { Suspense } from "react";
import UserDashboardLayout from "@/components/Dashboard/User/UserDashboardLayout";

function DashboardFallback() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#F4F8FD] via-[#F8FAFC] to-[#EEF4FB] dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 flex items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-sky-600 border-t-transparent" />
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Loading dashboard...
        </p>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardFallback />}>
      <UserDashboardLayout />
    </Suspense>
  );
}
