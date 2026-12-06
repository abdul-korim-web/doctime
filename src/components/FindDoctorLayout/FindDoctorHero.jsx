"use client";

import React, { useState } from "react";
import {
  ChevronRight,
  ShieldCheck,
  Search,
  ChevronDown,
  FilterX,
} from "lucide-react";
import Link from "next/link";

const QUICK_SPECIALTIES = [
  { id: "1", label: "All Specialties" },
  { id: "2", label: "Cardiology" },
  { id: "3", label: "Neurology" },
  { id: "4", label: "Pediatrics" },
  { id: "5", label: "Orthopedics" },
  { id: "6", label: "Oncology" },
  { id: "7", label: "Dermatology" },
  { id: "8", label: "Primary Care" },
];

const FILTER_DROPDOWNS = [
  {
    id: "1",
    key: "specialty",
    label: "Specialty",
    options: [
      "All Specialties",
      "Cardiology",
      "Neurology",
      "Pediatrics",
      "Orthopedics",
      "Oncology",
      "Dermatology",
      "Primary Care",
    ],
  },
  {
    id: "2",
    key: "availability",
    label: "Availability",
    options: ["Any Time", "Today", "Next 3 Days", "This Week", "Weekends"],
  },
  {
    id: "3",
    key: "visitType",
    label: "Visit Type",
    options: ["In-Person & Video", "In-Person Only", "Telehealth / Video"],
  },
  {
    id: "4",
    key: "gender",
    label: "Gender",
    options: ["Any", "Female", "Male"],
  },
  {
    id: "5",
    key: "language",
    label: "Language",
    options: ["All Languages", "English", "Spanish", "Bengali", "Arabic", "Mandarin"],
  },
];

export default function FindDoctorHero() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    specialty: "All Specialties",
    availability: "Any Time",
    visitType: "In-Person & Video",
    gender: "Any",
    language: "All Languages",
  });

  const handleQuickSpecialty = (label) => {
    setFilters((prev) => ({ ...prev, specialty: label }));
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setFilters({
      specialty: "All Specialties",
      availability: "Any Time",
      visitType: "In-Person & Video",
      gender: "Any",
      language: "All Languages",
    });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
  
  };

  return (
    <section className="w-full bg-[#F4F7FC] dark:bg-slate-950 transition-colors">
      {/* Top Hero & Search Area */}
      <div className="mx-auto max-w-[1320px] px-4 pt-8 pb-10 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-[12.5px] font-medium text-[#52647A] dark:text-slate-400"
        >
          <Link
            href="/"
            className="hover:text-[#0B1F3A] dark:hover:text-slate-200 transition-colors"
          >
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="font-semibold text-[#0B1F3A] dark:text-slate-200">
            Find a Doctor
          </span>
        </nav>

        {/* Directory Badge */}
        <div className="mt-6">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#DCEAFB] dark:bg-sky-950/70 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.07em] text-[#1D63B8] dark:text-sky-400">
            <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.2} />
            <span>DOCTIME PHYSICIAN DIRECTORY</span>
          </span>
        </div>

        {/* Heading & Subheading */}
        <div className="mt-3 max-w-2xl">
          <h1 className="text-3xl font-bold tracking-tight text-[#0B1F3A] dark:text-slate-100 sm:text-[36px] leading-tight">
            Find a Doctor &amp; Specialist
          </h1>
          <p className="mt-3 text-[14.5px] leading-relaxed text-[#52647A] dark:text-slate-400">
            Search board-certified physicians, view real-time appointment
            availability, and book in-person or telehealth consultations.
          </p>
        </div>

        {/* Search Bar Card */}
        <form
          onSubmit={handleSearchSubmit}
          className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5 shadow-[0_4px_20px_rgba(15,23,42,0.04)]"
        >
          <div className="relative flex flex-1 items-center rounded-xl bg-[#F8FAFC] dark:bg-slate-800/70 px-3.5 py-2.5">
            <Search
              className="h-4 w-4 shrink-0 text-[#64748B] dark:text-slate-400"
              strokeWidth={2.2}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by doctor name, specialty, condition, or symptom (e.g., Cardiologist, Dr. Jenkins, Migraine)..."
              className="w-full bg-transparent pl-3 pr-2 text-[13.5px] text-[#0B1F3A] dark:text-slate-100 placeholder-[#64748B] dark:placeholder-slate-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 px-6 py-3 text-[13.5px] font-semibold text-white transition-colors shrink-0 cursor-pointer"
          >
            <Search className="h-4 w-4" strokeWidth={2.2} />
            <span>Search Doctors</span>
          </button>
        </form>

        {/* Quick Specialties Row */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="mr-1.5 text-[12.5px] font-semibold text-[#52647A] dark:text-slate-400">
            Quick Specialties:
          </span>

          {QUICK_SPECIALTIES.map((item) => {
            const isActive = filters.specialty === item.label;
            return (
              <button
                key={item.id}
                id={item.id}
                type="button"
                onClick={() => handleQuickSpecialty(item.label)}
                className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#052946] text-white dark:bg-sky-600 dark:text-white shadow-sm"
                    : "border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#334155] dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Filter Panel Wrapper */}
      <div className="w-full border-t border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/50 py-8">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
            {/* 5 Dropdown Filters Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {FILTER_DROPDOWNS.map((filter) => (
                <div key={filter.id} id={filter.id} className="flex flex-col">
                  <label
                    htmlFor={`select-${filter.id}`}
                    className="mb-1.5 text-[11.5px] font-semibold text-[#52647A] dark:text-slate-400"
                  >
                    {filter.label}
                  </label>
                  <div className="relative">
                    <select
                      id={`select-${filter.id}`}
                      value={filters[filter.key]}
                      onChange={(e) =>
                        handleFilterChange(filter.key, e.target.value)
                      }
                      className="w-full appearance-none rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 py-2.5 pl-3.5 pr-9 text-[13px] font-medium text-[#0B1F3A] dark:text-slate-100 focus:border-[#1D63B8] dark:focus:border-sky-400 focus:outline-none transition-colors cursor-pointer"
                    >
                      {filter.options.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B] dark:text-slate-400"
                      strokeWidth={2}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Results Count & Clear Filters */}
            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800 pt-4">
              <p className="text-[13px] font-bold text-[#0B1F3A] dark:text-slate-200">
                Showing 128 Board-Certified Specialists
              </p>

              <button
                type="button"
                onClick={handleClearFilters}
                className="inline-flex items-center gap-1.5 self-start sm:self-auto text-[12.5px] font-semibold text-[#1D63B8] dark:text-sky-400 hover:underline cursor-pointer"
              >
                <FilterX className="h-3.5 w-3.5" strokeWidth={2.2} />
                <span>Clear Filters</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}