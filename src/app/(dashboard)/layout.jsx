import React, { Suspense } from "react";
import ThemeProvider from "@/components/theme/theme-provider";

import "../globals.css";
import SessionDashboardShell from "@/components/Dashboard/SessionDashboardShell";

export const metadata = {
  title: "Dashboard | DocTime",
  description: "Manage your appointments, medical records, and account profile.",
};

// Fallback UI rendered while server session is streaming
function DashboardFallback() {
  return (
    <div
      id="dashboard-suspense-fallback"
      className="min-h-screen w-full bg-[#F4F7FC] dark:bg-slate-950 flex items-center justify-center"
    >
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-[#0284C7] border-t-transparent" />
    </div>
  );
}

// Dashboard layout wrapping dynamic session lookup inside Suspense
export default function DashboardRootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-slate-900 antialiased dark:bg-slate-950 dark:text-white max-w-[2100px] mx-auto">
        <ThemeProvider>
          <Suspense fallback={<DashboardFallback />}>
            <SessionDashboardShell>{children}</SessionDashboardShell>
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}