import React from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import DashboardSidebar from "@/components/Dashboard/User/DashboardSidebar";
import DashboardTopbar from "./User/DashboardTopbar";

// Resolves authenticated session on the server inside a Suspense boundary
export default async function SessionDashboardShell({ children }) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div id="user-dashboard-shell" className="min-h-screen flex">
      <DashboardSidebar user={session.user} />

      <div className="flex-1 min-w-0 flex flex-col">
        <DashboardTopbar user={session.user} />
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}