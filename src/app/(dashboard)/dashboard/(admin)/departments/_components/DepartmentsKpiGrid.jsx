import React from "react";
import { Building2, Hospital, TrendingUp, Stethoscope } from "lucide-react";

const ICON_MAP = {
  building: Building2,
  clinic: Hospital,
  trending: TrendingUp,
  stethoscope: Stethoscope,
};

const TONE_MAP = {
  sky: {
    icon: "bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-400",
    sub: "text-slate-500 dark:text-slate-400",
  },
  emerald: {
    icon: "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400",
    sub: "text-emerald-700 dark:text-emerald-400",
  },
  rose: {
    icon: "bg-rose-50 dark:bg-rose-950/70 text-rose-600 dark:text-rose-400",
    sub: "text-rose-600 dark:text-rose-400",
  },
  slate: {
    icon: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300",
    sub: "text-slate-500 dark:text-slate-400",
  },
};

// Server Component rendering the 4 department and clinic KPI summary cards
export default function DepartmentsKpiGrid({ cards = [] }) {
  return (
    <section
      id="departments-kpi-grid"
      aria-label="Departments Metrics"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
    >
      {cards.map((card) => {
        const Icon = ICON_MAP[card.icon] || Building2;
        const tone = TONE_MAP[card.tone] || TONE_MAP.sky;

        return (
          <div
            key={card.id}
            className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {card.label}
              </span>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${tone.icon}`}
              >
                <Icon className="h-4 w-4" />
              </span>
            </div>

            <p className="mt-3 text-2xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
              {card.value}
            </p>
            <p className={`mt-1 text-[11.5px] font-medium ${tone.sub}`}>
              {card.sub}
            </p>
          </div>
        );
      })}
    </section>
  );
}