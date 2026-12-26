// src/app/(dashboard)/dashboard/loading.jsx
import React from "react";

export default function DashboardLoading() {
  return (
    <div className="mx-auto max-w-6xl p-6">
      <div className="h-64 w-full animate-pulse rounded-2xl bg-white/80 dark:bg-slate-900/80" />
    </div>
  );
}