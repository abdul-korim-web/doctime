import React from "react";
import { CalendarClock, Users, ClipboardList, CheckCircle2, Clock } from "lucide-react";

// Server Component rendering the 4 doctor summary metric cards
export default function DoctorStatCardsGrid({
  todayCount = 0,
  totalPatients = 0,
  pendingRequests = 0,
  completedToday = 0,
}) {
  const cards = [
    {
      id: 1,
      title: "Today's Appointments",
      value: todayCount,
      badge: "Next: 02:15 PM · Wing B",
      icon: CalendarClock,
      iconStyle: "bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-400",
    },
    {
      id: 2,
      title: "Active Patients",
      value: totalPatients,
      subtitle: "Under ongoing care",
      icon: Users,
      iconStyle: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300",
    },
    {
      id: 3,
      title: "Pending Requests",
      value: pendingRequests,
      subtitle: "Awaiting confirmation",
      icon: ClipboardList,
      iconStyle: "bg-rose-50 dark:bg-rose-950/70 text-rose-500 dark:text-rose-400",
    },
    {
      id: 4,
      title: "Completed Consultations",
      value: completedToday,
      subtitle: "Completed this week",
      icon: CheckCircle2,
      iconStyle: "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400",
    },
  ];

  return (
    <section
      id="doctor-stat-cards"
      aria-label="Doctor Summary Metrics"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.id}
            className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-all hover:border-sky-200 dark:hover:border-slate-700"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 leading-snug">
                {card.title}
              </span>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${card.iconStyle}`}
              >
                <Icon className="h-4 w-4" strokeWidth={2} />
              </span>
            </div>

            <p className="mt-3 text-2xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
              {card.value}
            </p>

            {card.badge ? (
              <div className="mt-3">
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 dark:bg-emerald-950/70 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  <Clock className="h-3 w-3" />
                  <span>{card.badge}</span>
                </span>
              </div>
            ) : (
              <p className="mt-3 text-[11.5px] text-slate-500 dark:text-slate-400">
                {card.subtitle}
              </p>
            )}
          </div>
        );
      })}
    </section>
  );
}
