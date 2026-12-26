import React from "react";

const BADGE_TONE = {
  emerald: "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400",
  sky: "bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-300",
  slate: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300",
  indigo: "bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300",
};

// Server Component showing exam room occupancy and preparation status
export default function ExamRoomStatusCard({ subtitle, rooms = [] }) {
  return (
    <aside
      id="exam-room-status-card"
      aria-label="Exam Room Status"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-4"
    >
      <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
        <h2 className="text-sm font-bold text-[#0B1F3A] dark:text-white">
          Exam Room Status
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          {subtitle}
        </p>
      </div>

      <div className="space-y-2.5">
        {rooms.map((room) => (
          <div
            key={room.id}
            className="rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 px-3.5 py-2.5 flex items-center justify-between gap-2"
          >
            <div className="min-w-0 leading-tight">
              <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
                {room.name}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                {room.detail}
              </p>
            </div>

            <span
              className={`shrink-0 rounded-md px-2 py-1 text-[10.5px] font-semibold ${
                BADGE_TONE[room.badgeTone] || BADGE_TONE.slate
              }`}
            >
              {room.badge}
            </span>
          </div>
        ))}
      </div>
    </aside>
  );
}