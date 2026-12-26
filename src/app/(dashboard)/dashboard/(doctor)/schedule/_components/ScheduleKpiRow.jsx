import React from "react";
import { CalendarCheck, Building2, Video, Clock } from "lucide-react";

const TONE_STYLES = {
  sky: {
    icon: CalendarCheck,
    badge: "bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-400",
  },
  indigo: {
    icon: Building2,
    badge: "bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400",
  },
  emerald: {
    icon: Video,
    badge: "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400",
  },
  amber: {
    icon: Clock,
    badge: "bg-amber-50 dark:bg-amber-950/70 text-amber-600 dark:text-amber-400",
  },
};

// Server Component rendering daily schedule KPI summary cards
export default function ScheduleKpiRow({ metrics = [] }) {
  return (
    <section
      id="schedule-kpi-row"
      aria-label="Schedule Summary Metrics"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
    >
      {metrics.map((item) => {
        const style = TONE_STYLES[item.tone] || TONE_STYLES.sky;
        const Icon = style.icon;

        return (
          <div
            key={item.id}
            className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {item.label}
              </span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${style.badge}`}
              >
                <Icon className="h-4 w-4" />
              </span>
            </div>

            <p className="mt-3 text-2xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
              {item.value}
            </p>
            <p className="mt-1 text-[11.5px] text-slate-500 dark:text-slate-400">
              {item.sub}
            </p>
          </div>
        );
      })}
    </section>
  );
}