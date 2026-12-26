import React from "react";
import { Users, Activity, UserPlus, ShieldAlert } from "lucide-react";

const ICON_MAP = {
  users: Users,
  activity: Activity,
  userPlus: UserPlus,
  shield: ShieldAlert,
};

const TONE_MAP = {
  emerald: {
    icon: "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400",
    pill: "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400",
  },
  sky: {
    icon: "bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-400",
    pill: "bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-300",
  },
  indigo: {
    icon: "bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400",
    pill: "bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300",
  },
  rose: {
    icon: "bg-rose-50 dark:bg-rose-950/70 text-rose-600 dark:text-rose-400",
    pill: "bg-rose-50 dark:bg-rose-950/70 text-rose-600 dark:text-rose-400",
  },
};

// Server Component rendering the 4 user and patient overview KPI cards
export default function UsersKpiGrid({ metrics = [] }) {
  return (
    <section
      id="users-kpi-grid"
      aria-label="User Directory Metrics"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
    >
      {metrics.map((item) => {
        const Icon = ICON_MAP[item.icon] || Users;
        const tone = TONE_MAP[item.tone] || TONE_MAP.sky;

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
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${tone.icon}`}
              >
                <Icon className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-baseline gap-2">
              <p className="text-2xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
                {item.value}
              </p>
              {item.pill && (
                <span
                  className={`rounded-md px-2 py-0.5 text-[10.5px] font-semibold ${tone.pill}`}
                >
                  {item.pill}
                </span>
              )}
              {item.sub && (
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {item.sub}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}