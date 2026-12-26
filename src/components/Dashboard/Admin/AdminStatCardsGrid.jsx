import React from "react";
import { Users, Stethoscope, CalendarDays, Activity } from "lucide-react";

// Server Component rendering the 4 Root Admin system KPI cards
export default function AdminStatCardsGrid({
  totalUsers = "14,820",
  activePhysicians = 186,
  pendingApprovalsCount = 8,
  todayAppointments = 412,
  systemUptime = "99.98%",
}) {
  const cards = [
    {
      id: "users",
      title: "Total Patients & Users",
      value: totalUsers,
      pill: "+4.2% this month",
      pillStyle:
        "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300",
      icon: Users,
      iconStyle:
        "bg-slate-100 dark:bg-slate-800 text-[#052946] dark:text-sky-400",
    },
    {
      id: "physicians",
      title: "Active Physicians",
      value: activePhysicians,
      pill: `${pendingApprovalsCount} Pending Approval`,
      pillStyle:
        "bg-rose-50 dark:bg-rose-950/70 text-rose-600 dark:text-rose-300",
      icon: Stethoscope,
      iconStyle:
        "bg-slate-100 dark:bg-slate-800 text-[#052946] dark:text-sky-400",
    },
    {
      id: "appointments",
      title: "Today's Appointments",
      value: todayAppointments,
      pill: "89% Network Capacity",
      pillStyle:
        "bg-sky-50 dark:bg-sky-950/70 text-[#1D63B8] dark:text-sky-300",
      icon: CalendarDays,
      iconStyle:
        "bg-slate-100 dark:bg-slate-800 text-[#052946] dark:text-sky-400",
    },
    {
      id: "uptime",
      title: "System Health & Uptime",
      value: systemUptime,
      pill: "All Services Operational",
      pillStyle:
        "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300",
      icon: Activity,
      iconStyle:
        "bg-slate-100 dark:bg-slate-800 text-[#052946] dark:text-sky-400",
    },
  ];

  return (
    <section
      id="admin-stat-cards"
      aria-label="System KPI Metrics"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-all hover:border-sky-200 dark:hover:border-slate-700"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 leading-snug">
                {card.title}
              </span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${card.iconStyle}`}
              >
                <Icon className="h-4 w-4" strokeWidth={2} />
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <p className="text-2xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
                {card.value}
              </p>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold leading-tight ${card.pillStyle}`}
              >
                {card.pill}
              </span>
            </div>
          </div>
        );
      })}
    </section>
  );
}
