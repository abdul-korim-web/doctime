import ThemeProvider from "@/components/theme/theme-provider";
import "../globals.css";
import React from "react";

export const metadata = {
  title: "Dashboard | DocTime",
  description: "Manage your appointments, medical records, and account profile.",
};

export default function DashboardRootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-slate-900 antialiased dark:bg-slate-950 dark:text-white max-w-[2100px] mx-auto">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
