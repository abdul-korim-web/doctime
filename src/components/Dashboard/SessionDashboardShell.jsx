import React from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import DashboardSidebar from "@/components/Dashboard/User/DashboardSidebar";
import DashboardTopbar from "@/components/Dashboard/User/DashboardTopbar";
import DoctorDashboardSidebar from "@/components/Dashboard/Doctor/DoctorDashboardSidebar";
import AdminDashboardSidebar from "@/components/Dashboard/Admin/AdminDashboardSidebar";

// Resolves authenticated session on the server inside a Suspense boundary
export default async function SessionDashboardShell({ children }) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  const user = session.user;
  const isAdmin = user.role === "admin" || user.role === "root_admin";
  const isDoctor = user.role === "doctor";

  return (
    <div id="dashboard-shell" className="min-h-screen flex">
      {isAdmin ? (
        <AdminDashboardSidebar />
      ) : isDoctor ? (
        <DoctorDashboardSidebar user={user} />
      ) : (
        <DashboardSidebar user={user} />
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <DashboardTopbar user={user} />
        <main className="flex-1 bg-gradient-to-br from-[#F4F8FD] via-[#F8FAFC] to-[#EEF4FB] dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 px-4 py-6 sm:px-8 sm:py-7">
          {children}
        </main>
      </div>
    </div>
  );
}