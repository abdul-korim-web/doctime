"use client";

import React, { useMemo, useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import SavedDoctorCard from "./SavedDoctorCard";

// Interactive filter bar and responsive 2-column grid for saved doctors
export default function SavedDoctorsExplorer({ initialDoctors = [] }) {
  const [doctors, setDoctors] = useState(initialDoctors);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("all");
  const [onlyAvailableThisWeek, setOnlyAvailableThisWeek] = useState(false);
  const [onlyTelehealth, setOnlyTelehealth] = useState(false);
  const [feedback, setFeedback] = useState("");

  const specialties = useMemo(() => {
    return Array.from(new Set(doctors.map((doc) => doc.specialty)));
  }, [doctors]);

  const savedOnlyDoctors = useMemo(() => {
    return doctors.filter((doc) => doc.isSaved);
  }, [doctors]);

  const filteredDoctors = useMemo(() => {
    return savedOnlyDoctors.filter((doc) => {
      if (selectedSpecialty !== "all" && doc.specialty !== selectedSpecialty) {
        return false;
      }

      if (onlyAvailableThisWeek && !doc.availableThisWeek) {
        return false;
      }

      if (onlyTelehealth && !doc.telehealthEnabled) {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const searchable = `${doc.name} ${doc.specialty} ${doc.location}`.toLowerCase();
        if (!searchable.includes(q)) return false;
      }

      return true;
    });
  }, [
    savedOnlyDoctors,
    selectedSpecialty,
    onlyAvailableThisWeek,
    onlyTelehealth,
    searchQuery,
  ]);

  const handleToggleSave = (doctorId, doctorName) => {
    setDoctors((prev) =>
      prev.map((doc) =>
        doc.id === doctorId ? { ...doc, isSaved: !doc.isSaved } : doc
      )
    );
    setFeedback(`Updated saved status for ${doctorName}.`);
  };

  return (
    <div id="saved-doctors-explorer" className="space-y-5">
      {/* Filter Toolbar */}
      <section
        id="saved-doctors-filter-bar"
        aria-label="Filter Saved Doctors"
        className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)] flex flex-col xl:flex-row xl:items-center justify-between gap-3"
      >
        <div className="flex flex-wrap items-center gap-2.5 flex-1">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[210px] sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              type="text"
              id="saved-doctors-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search saved doctors by name, s"
              aria-label="Search saved doctors"
              className="w-full rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 pl-8.5 pr-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
            />
          </div>

          {/* Specialty Select */}
          <div className="relative">
            <select
              id="saved-doctors-specialty-select"
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              aria-label="Filter by specialty"
              className="appearance-none rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 pl-3.5 pr-8 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 focus:border-sky-500 focus:outline-none cursor-pointer"
            >
              <option value="all">All Specialties</option>
              {specialties.map((spec) => (
                <option key={spec} value={spec}>
                  {spec}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          </div>

          {/* Available This Week Pill */}
          <button
            type="button"
            id="filter-available-this-week"
            onClick={() => setOnlyAvailableThisWeek((prev) => !prev)}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              onlyAvailableThisWeek
                ? "border-[#052946] bg-[#052946] text-white dark:border-sky-600 dark:bg-sky-600"
                : "border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            }`}
          >
            Available This Week
          </button>

          {/* Telehealth Enabled Pill */}
          <button
            type="button"
            id="filter-telehealth-enabled"
            onClick={() => setOnlyTelehealth((prev) => !prev)}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              onlyTelehealth
                ? "border-[#052946] bg-[#052946] text-white dark:border-sky-600 dark:bg-sky-600"
                : "border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            }`}
          >
            Telehealth Enabled
          </button>
        </div>

        {/* Saved Count Label */}
        <div className="text-xs font-bold text-[#0B1F3A] dark:text-slate-200 shrink-0 self-end xl:self-center">
          {filteredDoctors.length} Saved Doctors
        </div>
      </section>

      {feedback && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/90 dark:bg-sky-950/60 px-4 py-2.5 text-xs font-medium text-sky-900 dark:text-sky-200">
          <span>{feedback}</span>
          <button
            type="button"
            onClick={() => setFeedback("")}
            className="text-xs font-bold hover:underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Cards Grid */}
      {filteredDoctors.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-2">
          <p className="text-sm font-bold text-[#0B1F3A] dark:text-white">
            No saved doctors match your filter
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Try clearing your search query or adjusting the specialty and availability filters.
          </p>
        </div>
      ) : (
        <div
          id="saved-doctors-grid"
          className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
        >
          {filteredDoctors.map((doctor) => (
            <SavedDoctorCard
              key={doctor.id}
              doctor={doctor}
              onToggleSave={handleToggleSave}
              onActionFeedback={setFeedback}
            />
          ))}
        </div>
      )}
    </div>
  );
}