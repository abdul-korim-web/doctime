"use client";

import React from "react";
import {
  GraduationCap,
  Landmark,
  Hospital,
  ShieldCheck,
} from "lucide-react";

// Renders medical school, residency, and board certification details
export default function ViewDoctorCredentials({ doctorData }) {
  const credentials = doctorData?.credentials;
  if (!credentials) return null;

  const boardCertifications = credentials.boardCertifications || [];

  return (
    <article
      id="education-credentials"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-[0_2px_14px_rgba(15,23,42,0.03)] dark:shadow-none transition-colors"
    >
      {/* Section heading */}
      <div className="flex items-center gap-2.5">
        <GraduationCap
          className="h-4 w-4 text-[#0284C7] dark:text-sky-400"
          strokeWidth={2.2}
        />
        <h2 className="text-[16px] font-bold text-[#0B1F3A] dark:text-slate-100">
          Education, Board Certifications &amp; Credentials
        </h2>
      </div>

      <div className="mt-5 space-y-5">
        {/* Medical school block */}
        {credentials.medicalSchool && (
          <div id="credential-medical-school" className="flex items-start gap-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EBF4FF] dark:bg-sky-950/80 text-[#0284C7] dark:text-sky-400">
              <Landmark className="h-4 w-4" strokeWidth={2.1} />
            </div>
            <div>
              <p className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#64748B] dark:text-slate-400">
                MEDICAL SCHOOL
              </p>
              <p className="mt-0.5 text-[13.5px] font-bold text-[#0B1F3A] dark:text-slate-100">
                {credentials.medicalSchool}
              </p>
            </div>
          </div>
        )}

        {/* Residency and fellowship block */}
        {credentials.residency && (
          <div id="credential-residency" className="flex items-start gap-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EBF4FF] dark:bg-sky-950/80 text-[#0284C7] dark:text-sky-400">
              <Hospital className="h-4 w-4" strokeWidth={2.1} />
            </div>
            <div>
              <p className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#64748B] dark:text-slate-400">
                RESIDENCY &amp; FELLOWSHIP
              </p>
              <p className="mt-0.5 text-[13.5px] font-bold text-[#0B1F3A] dark:text-slate-100">
                {credentials.residency}
              </p>
            </div>
          </div>
        )}

        {/* Board certifications list */}
        {boardCertifications.length > 0 && (
          <div id="credential-board-certifications" className="flex items-start gap-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EBF4FF] dark:bg-sky-950/80 text-[#0284C7] dark:text-sky-400">
              <ShieldCheck className="h-4 w-4" strokeWidth={2.1} />
            </div>
            <div>
              <p className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#64748B] dark:text-slate-400">
                BOARD CERTIFICATIONS
              </p>
              <ul className="mt-1.5 space-y-1 text-[13px] font-semibold text-[#1E293B] dark:text-slate-200">
                {boardCertifications.map((cert, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0284C7] dark:bg-sky-400" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}