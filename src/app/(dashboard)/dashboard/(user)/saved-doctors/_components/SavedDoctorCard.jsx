"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, Star } from "lucide-react";

const BADGE_STYLES = {
  "Accepting Patients":
    "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400",
  "Primary Care":
    "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400",
  "In-Person":
    "bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-300",
  "Video Telehealth":
    "bg-sky-50 dark:bg-sky-950/80 text-[#1D63B8] dark:text-sky-300",
};

// Individual saved doctor card with avatar fallback, rating, badges, and booking actions
export default function SavedDoctorCard({
  doctor,
  onToggleSave,
  onActionFeedback,
}) {
  const [imgError, setImgError] = useState(false);
  const showAvatarImg = Boolean(doctor.avatarUrl) && !imgError;

  return (
    <article
      id={`saved-doctor-card-${doctor.id}`}
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] flex flex-col justify-between gap-4 transition-colors hover:border-sky-200 dark:hover:border-slate-700"
    >
      <div className="space-y-3.5">
        {/* Top Row: Avatar, Name, Specialty/Location, Rating & Heart */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3.5 min-w-0">
            {showAvatarImg ? (
              <img
                src={doctor.avatarUrl}
                alt={doctor.name}
                onError={() => setImgError(true)}
                className="h-12 w-12 shrink-0 rounded-xl object-cover border border-slate-200 dark:border-slate-700"
              />
            ) : (
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-50 dark:bg-sky-950/80 text-sm font-bold text-[#1D63B8] dark:text-sky-400 border border-sky-100 dark:border-sky-900">
                {doctor.initials}
              </span>
            )}

            <div className="min-w-0">
              <h3 className="text-sm sm:text-[15px] font-bold text-[#0B1F3A] dark:text-white leading-snug">
                {doctor.name}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                {doctor.specialty} · {doctor.location}
              </p>

              <div className="mt-1.5 inline-flex items-center gap-1 text-xs">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span className="font-bold text-[#0B1F3A] dark:text-white">
                  {doctor.rating}
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  ({doctor.reviews} reviews)
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            id={`toggle-save-doctor-${doctor.id}`}
            onClick={() => onToggleSave?.(doctor.id, doctor.name)}
            aria-label={`Remove ${doctor.name} from saved doctors`}
            className="rounded-lg p-1.5 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer shrink-0"
          >
            <Heart
              className={`h-4 w-4 ${
                doctor.isSaved ? "fill-rose-600 dark:fill-rose-500" : ""
              }`}
            />
          </button>
        </div>

        {/* Capability & Status Badges */}
        <div className="flex flex-wrap items-center gap-1.5">
          {doctor.badges.map((badge) => (
            <span
              key={badge}
              className={`rounded-md px-2.5 py-1 text-[11px] font-semibold ${
                BADGE_STYLES[badge] ||
                "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              }`}
            >
              {badge}
            </span>
          ))}
        </div>
      </div>

      {/* Footer: Next Available & Action Buttons */}
      <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="leading-tight">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Next Available
          </p>
          <p className="mt-0.5 text-xs font-bold text-[#0B1F3A] dark:text-white">
            {doctor.nextAvailable}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/doctors/${doctor.id}`}
            onClick={() =>
              onActionFeedback?.(`Opening profile for ${doctor.name}.`)
            }
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 transition-colors"
          >
            View Profile
          </Link>

          <Link
            href={`/doctors/${doctor.id}#book`}
            onClick={() =>
              onActionFeedback?.(`Starting appointment booking with ${doctor.name}.`)
            }
            className="rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors"
          >
            Book Appointment
          </Link>
        </div>
      </div>
    </article>
  );
}