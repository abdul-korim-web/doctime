import React from "react";

const SERVICES = [
  { id: "ehr", name: "Core EHR Database", status: "12ms · Operational" },
  { id: "webrtc", name: "Telehealth WebRTC", status: "28ms · Operational" },
  { id: "messaging", name: "SMS & Email Engine", status: "Operational" },
  { id: "auth", name: "Auth & SSO", status: "Operational" },
];

// Server Component displaying live infrastructure service statuses
export default function InfrastructureServicesCard() {
  return (
    <section
      id="infrastructure-services"
      aria-label="Infrastructure and Services"
      className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
    >
      <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 dark:border-slate-800">
        <h2 className="text-[15px] font-bold text-[#0B1F3A] dark:text-white">
          Infrastructure &amp; Services
        </h2>
        <span
          className="h-2.5 w-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20"
          title="All systems operational"
        />
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {SERVICES.map((service) => (
          <div
            key={service.id}
            className="py-3 flex items-center justify-between gap-3"
          >
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              {service.name}
            </span>
            <span className="inline-flex items-center rounded-full bg-emerald-50 dark:bg-emerald-950/70 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-300">
              {service.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
