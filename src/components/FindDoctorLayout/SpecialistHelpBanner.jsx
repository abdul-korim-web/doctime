
import React from "react";
import { Stethoscope, PhoneCall, BriefcaseMedical } from "lucide-react";

export default function SpecialistHelpBanner() {
  return (
    <section
      id="specialist-help-banner"
      className="w-full bg-[#F4F7FC] dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8 transition-colors"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="rounded-2xl bg-[#063256] dark:bg-slate-900 border border-[#0A406C] dark:border-slate-800 px-6 py-8 sm:px-10 sm:py-9 shadow-[0_10px_30px_rgba(6,50,86,0.14)] dark:shadow-none">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">
            {/* Left Content */}
            <div className="max-w-2xl">
              {/* Top Pill Badge */}
              <div className="inline-flex items-center gap-2 rounded-md bg-[#0A253D] dark:bg-slate-800 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#7DD3FC] dark:text-sky-400">
                <Stethoscope className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
                <span>24/7 NURSE TRIAGE &amp; CARE NAVIGATION</span>
              </div>

              {/* Heading */}
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-[28px] leading-snug">
                Not Sure Which Specialist You Need?
              </h2>

              {/* Description */}
              <p className="mt-2.5 text-[13.5px] sm:text-[14px] leading-[1.65] text-[#CBD5E1] dark:text-slate-300">
                Speak with our 24/7 Nurse Triage hotline at{" "}
                <a
                  href="tel:5550194800"
                  className="font-bold text-white underline decoration-sky-400/70 underline-offset-4 hover:text-sky-300 transition-colors"
                >
                  (555) 019-4800
                </a>{" "}
                for immediate guidance, or use our clinical symptom checker to
                match with the right board-certified physician.
              </p>
            </div>

            {/* Right Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              <a
                href="tel:5550194800"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#0466A6] hover:bg-[#0577C2] dark:bg-sky-600 dark:hover:bg-sky-500 px-5 py-3 text-[13px] font-semibold text-white shadow-sm transition-colors"
              >
                <PhoneCall className="h-4 w-4 shrink-0" strokeWidth={2.2} />
                <span>Speak with Care Coordinator</span>
              </a>

              <a
                href="#symptom-checker"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 px-5 py-3 text-[13px] font-semibold text-[#063256] dark:text-slate-100 border border-transparent dark:border-slate-700 shadow-sm transition-colors"
              >
                <BriefcaseMedical
                  className="h-4 w-4 shrink-0 text-[#063256] dark:text-sky-400"
                  strokeWidth={2.2}
                />
                <span>Symptom Checker</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}