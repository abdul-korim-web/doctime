"use client";

import React from "react";
import { MessageSquareQuote, Star } from "lucide-react";

// Renders overall rating badge and verified patient review cards
export default function ViewDoctorReviews({ doctorData }) {
  const reviewsList = doctorData?.patientReviews || [];
  if (!doctorData) return null;

  return (
    <article
      id="patient-reviews"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-[0_2px_14px_rgba(15,23,42,0.03)] dark:shadow-none transition-colors"
    >
      {/* Header and rating summary pill */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <MessageSquareQuote
            className="h-4 w-4 text-[#0284C7] dark:text-sky-400"
            strokeWidth={2.2}
          />
          <h2 className="text-[16px] font-bold text-[#0B1F3A] dark:text-slate-100">
            Patient Reviews &amp; Ratings
          </h2>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/70 px-3 py-1.5 text-[12px]">
          <span className="font-bold text-[#0B1F3A] dark:text-slate-100">
            {doctorData.rating}
          </span>
          <span className="text-[#64748B] dark:text-slate-400">/ 5.0</span>
          <Star className="h-3.5 w-3.5 fill-[#0284C7] text-[#0284C7] dark:fill-sky-400 dark:text-sky-400" />
          <span className="text-[11px] text-[#64748B] dark:text-slate-400">
            ({doctorData.reviews})
          </span>
        </div>
      </div>

      {/* Patient review cards */}
      <div className="mt-5 space-y-4">
        {reviewsList.map((review) => (
          <div
            key={review.id}
            id={`review-${review.id}`}
            className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/50 p-4"
          >
            {/* Star rating and verified badge */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                {Array.from({ length: review.rating || 5 }).map((_, sIdx) => (
                  <Star
                    key={sIdx}
                    className="h-3.5 w-3.5 fill-[#0284C7] text-[#0284C7] dark:fill-sky-400 dark:text-sky-400"
                  />
                ))}
              </div>

              <span className="rounded-full bg-[#B7F4E2] dark:bg-emerald-950/80 px-2.5 py-0.5 text-[10.5px] font-bold text-[#065F46] dark:text-emerald-300">
                {review.badge || "Verified Patient"}
              </span>
            </div>

            {/* Review quote */}
            <p className="mt-2.5 text-[12.5px] leading-[1.6] text-[#334155] dark:text-slate-300">
              &ldquo;{review.comment}&rdquo;
            </p>

            {/* Reviewer attribution */}
            <p className="mt-2.5 text-[11px] font-medium text-[#64748B] dark:text-slate-400">
              &mdash; {review.author} &bull; {review.date}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}