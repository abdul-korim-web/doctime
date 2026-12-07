"use client";

import React from "react";
import Link from "next/link";
import {
  ChevronRight,
  Star,
  Award,
  Languages,
  MapPin,
  BadgeCheck,
} from "lucide-react";

export default function ViewDoctorHero({ doctorData }) {
  if (!doctorData) return null;

  const {
    name,
    degree,
    specialty,
    departmentLine,
    image,
    status,
    certificationBadge,
    isVerified = true,
    rating,
    reviews,
    experience,
    languages,
    location,
  } = doctorData;

  const locationWing =
    typeof location === "object" && location !== null
      ? location.wing
      : location;
  const locationAddress =
    typeof location === "object" && location !== null
      ? location.address
      : "";

  const languagesText = Array.isArray(languages)
    ? languages.join(", ")
    : languages;

  return (
    <section
      id={`doctor-hero-${doctorData.id || "profile"}`}
      className="w-full bg-[#F4F7FC] dark:bg-slate-950 pt-6 pb-4 px-4 sm:px-6 lg:px-8 transition-colors"
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-1.5 text-[12px] font-medium text-[#52647A] dark:text-slate-400"
        >
          <Link
            href="/"
            className="hover:text-[#0B1F3A] dark:hover:text-slate-200 transition-colors"
          >
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
          <Link
            href="/find-doctor"
            className="hover:text-[#0B1F3A] dark:hover:text-slate-200 transition-colors"
          >
            Find a Doctor
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
          <span className="font-semibold text-[#0B1F3A] dark:text-slate-200">
            {name}, {degree}
          </span>
        </nav>

        {/* Main Profile Hero Card */}
        <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 shadow-[0_2px_14px_rgba(15,23,42,0.03)] dark:shadow-none">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Avatar with Verified Badge */}
            <div className="relative h-28 w-28 sm:h-32 sm:w-32 shrink-0">
              <img
                src={image}
                alt={`${name}, ${degree}`}
                className="h-full w-full rounded-xl object-cover border border-slate-100 dark:border-slate-700"
              />
              {isVerified && (
                <span
                  title={certificationBadge || "Verified Specialist"}
                  className="absolute -bottom-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#0466A6] dark:bg-sky-500 text-white ring-4 ring-white dark:ring-slate-900 shadow-sm"
                >
                  <BadgeCheck className="h-4 w-4" strokeWidth={2.5} />
                </span>
              )}
            </div>

            {/* Right Doctor Details */}
            <div className="flex-1 min-w-0">
              {/* Status & Certification Pills */}
              <div className="flex flex-wrap items-center gap-2.5">
                {status && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B7F4E2] dark:bg-emerald-950/80 px-3 py-1 text-[11px] font-bold text-[#065F46] dark:text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#059669] dark:bg-emerald-400" />
                    <span>{status}</span>
                  </span>
                )}

                {certificationBadge && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCEAFB] dark:bg-sky-950/80 px-3 py-1 text-[11px] font-bold text-[#1D63B8] dark:text-sky-300">
                    <BadgeCheck className="h-3.5 w-3.5" strokeWidth={2.3} />
                    <span>{certificationBadge}</span>
                  </span>
                )}
              </div>

              {/* Doctor Name & Degree */}
              <h1 className="mt-3 text-2xl sm:text-[28px] font-bold tracking-tight text-[#0B1F3A] dark:text-slate-100 leading-tight">
                {name}, {degree}
              </h1>

              {/* Department / Specialty Subtitle */}
              <p className="mt-1 text-[13.5px] sm:text-[14px] font-medium text-[#52647A] dark:text-slate-400">
                {departmentLine || specialty}
              </p>

              {/* Metadata Row 1: Rating, Experience, Languages */}
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-[#334155] dark:text-slate-300">
                <div className="flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-[#0284C7] text-[#0284C7] dark:fill-sky-400 dark:text-sky-400" />
                  <span className="font-bold text-[#0B1F3A] dark:text-slate-100">
                    {rating}
                  </span>
                  <span className="text-[#52647A] dark:text-slate-400">
                    ({reviews})
                  </span>
                </div>

                {experience && (
                  <div className="flex items-center gap-1.5">
                    <Award
                      className="h-4 w-4 text-[#0284C7] dark:text-sky-400"
                      strokeWidth={2}
                    />
                    <span className="font-semibold text-[#0B1F3A] dark:text-slate-200">
                      {experience}
                    </span>
                  </div>
                )}

                {languagesText && (
                  <div className="flex items-center gap-1.5">
                    <Languages
                      className="h-4 w-4 text-[#52647A] dark:text-slate-400"
                      strokeWidth={2}
                    />
                    <span className="text-[#52647A] dark:text-slate-400">
                      Languages:
                    </span>
                    <span className="font-semibold text-[#0B1F3A] dark:text-slate-200">
                      {languagesText}
                    </span>
                  </div>
                )}
              </div>

              {/* Metadata Row 2: Campus Wing & Address */}
              {(locationWing || locationAddress) && (
                <div className="mt-2.5 flex items-center gap-1.5 text-[12.5px] text-[#334155] dark:text-slate-300">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[#0284C7] dark:text-sky-400"
                    strokeWidth={2}
                  />
                  <span className="font-semibold text-[#0B1F3A] dark:text-slate-200">
                    {locationWing}
                  </span>
                  {locationAddress && (
                    <span className="text-[#64748B] dark:text-slate-400">
                      ({locationAddress})
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}