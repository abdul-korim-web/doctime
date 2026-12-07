"use client";

import React from "react";
import { FileText } from "lucide-react";

// Renders the doctor's biography and clinical care philosophy
export default function ViewDoctorAbout({ doctorData }) {
  if (!doctorData?.about) return null;

  const paragraphs = Array.isArray(doctorData.about)
    ? doctorData.about
    : [doctorData.about];

  return (
    <article
      id="about-clinical-philosophy"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-[0_2px_14px_rgba(15,23,42,0.03)] dark:shadow-none transition-colors"
    >
      {/* Section heading */}
      <div className="flex items-center gap-2.5">
        <FileText
          className="h-4 w-4 text-[#0284C7] dark:text-sky-400"
          strokeWidth={2.2}
        />
        <h2 className="text-[16px] font-bold text-[#0B1F3A] dark:text-slate-100">
          About &amp; Clinical Philosophy
        </h2>
      </div>

      {/* Biography paragraphs */}
      <div className="mt-4 space-y-3.5 text-[13.5px] leading-[1.7] text-[#475569] dark:text-slate-300">
        {paragraphs.map((text, index) => (
          <p key={index} id={`about-para-${index + 1}`}>
            {text}
          </p>
        ))}
      </div>
    </article>
  );
}