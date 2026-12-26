import React from "react";
import { Hourglass, DoorOpen, Asterisk, CheckCircle2 } from "lucide-react";

const TONE_MAP = {
  sky: {
    icon: Hourglass,
    iconBg: "bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-400",
    pill: "bg-sky-50 dark:bg-sky-950/70 text-[#1D63B8] dark:text-sky-300",
  },
  indigo: {
    icon: DoorOpen,
    iconBg: "bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400",
    pill: "bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300",
  },
  rose: {
    icon: Asterisk,
    iconBg: "bg-rose-50 dark:bg-rose-950/70 text-rose-600 dark:text-rose-400",
    pill: "bg-rose-50 dark:bg-rose-950/70 text-rose-600 dark:text-rose-400",
  },
  emerald: {
    icon: CheckCircle2,
    iconBg: "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400",
    pill: "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400",
  },
};

// Server Component rendering the 4 patient queue KPI cards
export default function QueueKpiGrid({ metrics = [] }) {
  return (
    <section
      id="queue-kpi-grid"
      aria-label="Queue Metrics"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
    >
      {metrics.map((item) => {
        const tone = TONE_MAP[item.tone] || TONE_MAP.sky;
        const Icon = tone.icon;

        return (
          <div
            key={item.id}
            className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${tone.iconBg}`}
              >
                <Icon className="h-4 w-4" strokeWidth={2.2} />
              </span>

              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${tone.pill}`}
              >
                {item.pill}
              </span>
            </div>

            <p className="mt-3.5 text-2xl font-bold tracking-tight text-[#0B1F3A] dark:text-white">
              {item.value}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {item.label}
            </p>
          </div>
        );
      })}
    </section>
  );
}