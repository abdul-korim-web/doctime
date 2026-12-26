import React from "react";

// Server Component rendering live utilization across clinical departments
export default function DepartmentCapacityCard({ departments = [] }) {
  return (
    <section
      id="department-capacity"
      aria-label="Department and Clinic Capacity"
      className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
        <h2 className="text-[15px] font-bold text-[#0B1F3A] dark:text-white">
          Department &amp; Clinic Capacity
        </h2>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Live Network Utilization
        </span>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {departments.map((dept) => {
          const isHighLoad = dept.status === "High Load";

          return (
            <div
              key={dept.id}
              className="py-4 grid grid-cols-1 sm:grid-cols-12 items-center gap-3"
            >
              <div className="sm:col-span-4 min-w-0">
                <p className="text-xs sm:text-[13px] font-bold text-[#0B1F3A] dark:text-white">
                  {dept.name}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {dept.doctors} Active Doctors · {dept.bookings} Bookings
                </p>
              </div>

              <div className="sm:col-span-5 flex items-center gap-3">
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-[#052946] dark:bg-sky-500 transition-all"
                    style={{ width: `${dept.utilization}%` }}
                  />
                </div>
              </div>

              <div className="sm:col-span-3 flex items-center justify-between sm:justify-end gap-2.5">
                <span className="text-xs font-bold text-[#0B1F3A] dark:text-slate-200">
                  {dept.utilization}%
                </span>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${
                    isHighLoad
                      ? "bg-rose-50 dark:bg-rose-950/70 text-rose-600 dark:text-rose-300"
                      : "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300"
                  }`}
                >
                  {dept.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
