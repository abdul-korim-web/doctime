import React from "react";

const ROOM_TONE = {
  Available:
    "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400",
  Occupied:
    "bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-300",
  Active:
    "bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300",
};

// Server Component listing consultation and telehealth room allocations
export default function RoomAllocationCard({ rooms = [] }) {
  return (
    <aside
      id="room-allocation-card"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] space-y-3"
    >
      <h2 className="text-sm font-bold text-[#0B1F3A] dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
        Room Allocation
      </h2>

      <div className="space-y-2.5">
        {rooms.map((room) => (
          <div
            key={room.id}
            className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 dark:border-slate-800 px-3.5 py-2.5"
          >
            <div className="leading-tight">
              <p className="text-xs font-bold text-[#0B1F3A] dark:text-white">
                {room.name}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                {room.meta}
              </p>
            </div>
            <span
              className={`rounded-md px-2 py-0.5 text-[10.5px] font-semibold ${
                ROOM_TONE[room.status] || ROOM_TONE.Available
              }`}
            >
              {room.status}
            </span>
          </div>
        ))}
      </div>
    </aside>
  );
}