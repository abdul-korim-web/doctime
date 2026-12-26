import React, { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import UserDashboardLayout from "@/components/Dashboard/User/UserDashboardLayout";
import DoctorDashboardLayout from "@/components/Dashboard/Doctor/DoctorDashboardLayout";
import AdminDashboardLayout from "@/components/Dashboard/Admin/AdminDashboardLayout";

function DashboardFallback() {
  return (
    <div className="min-h-[60vh] w-full flex items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-sky-600 border-t-transparent" />
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Loading dashboard...
        </p>
      </div>
    </div>
  );
}

// Resolves authenticated user role inside Suspense and renders matching dashboard
async function RoleBasedDashboard() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  const user = session.user;

  if (user.role === "admin" || user.role === "root_admin") {
    return <AdminDashboardLayout user={user} />;
  }

  if (user.role === "doctor") {
    return <DoctorDashboardLayout user={user} />;
  }

  return <UserDashboardLayout user={user} />;
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardFallback />}>
      <RoleBasedDashboard />
    </Suspense>
  );
}
