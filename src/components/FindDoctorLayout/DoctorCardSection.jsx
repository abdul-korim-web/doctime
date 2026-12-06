"use client";

import React, { useState } from "react";
import {
  Check,
  MapPin,
  GraduationCap,
  Languages,
  Star,
  Clock,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const DOCTORS_DATA = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    degree: "MD, FACC",
    specialty: "Senior Cardiologist",
    experience: "15+ Years Experience",
    rating: "4.9",
    reviews: "128 Reviews",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&auto=format&fit=crop&q=85",
    departmentLine: "Chief of Cardiovascular Medicine - Cardiology",
    location: "Pavilion Wing B - Main Campus",
    education: "Harvard Medical School",
    languages: ["English", "Spanish"],
    status: "Accepting New Patients",
    nextAvailable: "Today, 02:15 PM",
    slots: ["02:15 PM", "03:45 PM", "04:30 PM"],
  },
  {
    id: 2,
    name: "Dr. Rajiv Mehta",
    degree: "MD, FHRS",
    specialty: "Neurologist",
    experience: "15+ Years Experience",
    rating: "4.9",
    reviews: "195+ Reviews",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&auto=format&fit=crop&q=85",
    departmentLine: "Director of Neurosciences - Neurology",
    location: "Neuroscience Center - Wing A",
    education: "Johns Hopkins University",
    languages: ["English", "Hindi"],
    status: "Accepting New Patients",
    nextAvailable: "Today, 03:30 PM",
    slots: ["03:30 PM", "04:15 PM", "Tomorrow, 09:00 AM"],
  },
  {
    id: 3,
    name: "Dr. Elena Rostova",
    degree: "MD, FAAP",
    specialty: "Pediatrician",
    experience: "12+ Years Experience",
    rating: "5.0",
    reviews: "310+ Reviews",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&auto=format&fit=crop&q=85",
    departmentLine: "Senior Attending - Pediatrics",
    location: "Children's Pavilion - Floor 2",
    education: "Stanford Medical School",
    languages: ["English", "Spanish"],
    status: "Accepting New Patients",
    nextAvailable: "Tomorrow, 09:00 AM",
    slots: ["09:00 AM", "10:30 AM", "01:15 PM"],
  },
  {
    id: 4,
    name: "Dr. Marcus Vance",
    degree: "MD, FAAOS",
    specialty: "Orthopedic Specialist",
    experience: "14+ Years Experience",
    rating: "4.8",
    reviews: "175+ Reviews",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&auto=format&fit=crop&q=85",
    departmentLine: "Sports Medicine & Joint Reconstruction - Orthopedics",
    location: "Orthopedic Institute - Wing C",
    education: "Columbia University",
    languages: ["English"],
    status: "Accepting New Patients",
    nextAvailable: "Tomorrow, 11:00 AM",
    slots: ["11:00 AM", "02:00 PM", "03:30 PM"],
  },
  {
    id: 5,
    name: "Dr. Priya Nair",
    degree: "MD, PhD",
    specialty: "Oncologist",
    experience: "20+ Years Experience",
    rating: "4.9",
    reviews: "160+ Reviews",
    image:
      "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=600&auto=format&fit=crop&q=85",
    departmentLine: "Medical Oncology & Hematology - Oncology",
    location: "Cancer Care Center - Suite 400",
    education: "University of Pennsylvania",
    languages: ["English", "Hindi"],
    status: "Accepting New Patients",
    nextAvailable: "Thu, 10:00 AM",
    slots: ["Thu, 10:00 AM", "Thu, 01:30 PM", "Fri, 09:30 AM"],
  },
  {
    id: 6,
    name: "Dr. David Chen",
    degree: "MD",
    specialty: "Dermatologist",
    experience: "10+ Years Experience",
    rating: "4.9",
    reviews: "220+ Reviews",
    image:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=600&auto=format&fit=crop&q=85",
    departmentLine: "Clinical & Surgical Dermatology - Dermatology",
    location: "Outpatient Plaza - Suite 210",
    education: "UCLA School of Medicine",
    languages: ["English", "Mandarin"],
    status: "Accepting New Patients",
    nextAvailable: "Today, 04:00 PM",
    slots: ["04:00 PM", "04:45 PM", "Tomorrow, 10:15 AM"],
  },
  {
    id: 7,
    name: "Dr. Ahmed Hassan",
    degree: "MD, FACP",
    specialty: "Internal Medicine",
    experience: "11+ Years Experience",
    rating: "4.9",
    reviews: "142 Reviews",
    image:
      "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&auto=format&fit=crop&q=85",
    departmentLine: "Primary & Preventive Care - Internal Medicine",
    location: "Medical Arts Building - Suite 105",
    education: "University of Michigan",
    languages: ["English", "Arabic"],
    status: "Accepting New Patients",
    nextAvailable: "Today, 05:00 PM",
    slots: ["05:00 PM", "Tomorrow, 08:30 AM", "Tomorrow, 11:15 AM"],
  },
  {
    id: 8,
    name: "Dr. Claire Bennett",
    degree: "MD, FACOG",
    specialty: "OB/GYN Specialist",
    experience: "16+ Years Experience",
    rating: "5.0",
    reviews: "265+ Reviews",
    image:
      "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=600&auto=format&fit=crop&q=85",
    departmentLine: "Maternal & Fetal Health - Women's Center",
    location: "Women's Pavilion - Floor 3",
    education: "Yale School of Medicine",
    languages: ["English", "French"],
    status: "Accepting New Patients",
    nextAvailable: "Tomorrow, 09:45 AM",
    slots: ["09:45 AM", "11:30 AM", "02:15 PM"],
  },
  {
    id: 9,
    name: "Dr. Lucas Morales",
    degree: "MD, FACS",
    specialty: "General Surgeon",
    experience: "13+ Years Experience",
    rating: "4.8",
    reviews: "118 Reviews",
    image:
      "https://images.unsplash.com/photo-1612531386530-97286d97c2d2?w=600&auto=format&fit=crop&q=85",
    departmentLine: "Minimally Invasive Surgery - Surgical Unit",
    location: "Surgical Tower - Wing B",
    education: "Duke University School of Medicine",
    languages: ["English", "Spanish"],
    status: "Accepting New Patients",
    nextAvailable: "Fri, 10:30 AM",
    slots: ["Fri, 10:30 AM", "Fri, 01:00 PM", "Fri, 03:15 PM"],
  },
];

const ITEMS_PER_PAGE = 6;

export default function DoctorCardSection() {
  const [selectedSlots, setSelectedSlots] = useState({});
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(DOCTORS_DATA.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentDoctors = DOCTORS_DATA.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleSelectSlot = (doctorId, slot) => {
    setSelectedSlots((prev) => ({
      ...prev,
      [doctorId]: prev[doctorId] === slot ? null : slot,
    }));
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <section className="w-full bg-[#F4F7FC] dark:bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="mx-auto max-w-[1320px]">
        {/* 3-Column Doctor Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {currentDoctors.map((doctor) => {
            const activeSlot = selectedSlots[doctor.id];

            return (
              <div
                key={doctor.id}
                id={String(doctor.id)}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-[0_2px_14px_rgba(15,23,42,0.03)] dark:shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(15,23,42,0.06)] dark:hover:border-slate-700"
              >
                <div>
                  {/* Top Row: Avatar + Verified Badge & Status Pill */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="relative h-14 w-14 shrink-0">
                      <img
                        src={doctor.image}
                        alt={doctor.name}
                        className="h-14 w-14 rounded-xl object-cover border border-slate-100 dark:border-slate-700"
                      />
                      <span
                        title="Verified Specialist"
                        className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#0466A6] dark:bg-sky-500 text-white ring-2 ring-white dark:ring-slate-900"
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                    </div>

                    <span className="rounded-full bg-[#9EF0D8]/70 dark:bg-emerald-950/80 px-3 py-1 text-[11px] font-bold text-[#054A37] dark:text-emerald-300">
                      {doctor.status}
                    </span>
                  </div>

                  {/* Name, Degree & Specialty */}
                  <h3 className="mt-4 text-[17px] font-bold text-[#0B1F3A] dark:text-slate-100 leading-snug">
                    {doctor.name}, {doctor.degree}
                  </h3>
                  <p className="mt-1 text-[12.5px] font-semibold text-[#1D63B8] dark:text-sky-400 leading-snug">
                    {doctor.departmentLine || doctor.specialty}
                  </p>

                  {/* Location, Experience & Languages */}
                  <div className="mt-4 space-y-2 text-[12px] text-[#52647A] dark:text-slate-400">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#64748B] dark:text-slate-500" />
                      <span className="truncate">{doctor.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#64748B] dark:text-slate-500" />
                      <span className="truncate">
                        {doctor.education} • {doctor.experience}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Languages className="h-3.5 w-3.5 shrink-0 text-[#64748B] dark:text-slate-500" />
                      <span>
                        {Array.isArray(doctor.languages)
                          ? doctor.languages.join(", ")
                          : doctor.languages}
                      </span>
                    </div>
                  </div>

                  {/* Rating & Reviews */}
                  <div className="mt-3.5 flex items-center gap-1.5 text-[12.5px]">
                    <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
                    <span className="font-bold text-[#0B1F3A] dark:text-slate-100">
                      {doctor.rating}
                    </span>
                    <span className="text-[11.5px] text-[#64748B] dark:text-slate-400">
                      ({doctor.reviews})
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="my-4 border-t border-slate-100 dark:border-slate-800" />

                  {/* Next Available & Time Slots */}
                  <div>
                    <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#334155] dark:text-slate-300">
                      <Clock className="h-3.5 w-3.5 text-[#1D63B8] dark:text-sky-400" />
                      <span>Next Available: {doctor.nextAvailable}</span>
                    </div>

                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {doctor.slots.map((slot) => {
                        const isSelected = activeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => handleSelectSlot(doctor.id, slot)}
                            className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                              isSelected
                                ? "bg-[#052946] text-white dark:bg-sky-600 dark:text-white"
                                : "bg-[#F1F5F9] dark:bg-slate-800 text-[#334155] dark:text-slate-300 hover:bg-[#E2E8F0] dark:hover:bg-slate-700"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Bottom Action Buttons */}
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <a
                    href={`#book-doctor-${doctor.id}`}
                    className="inline-flex items-center justify-center rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 px-3 py-2.5 text-[12.5px] font-semibold text-white transition-colors"
                  >
                    Book Appointment
                  </a>

                  <a
                    href={`#profile-doctor-${doctor.id}`}
                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800 px-3 py-2.5 text-[12.5px] font-semibold text-[#0B1F3A] dark:text-slate-200 transition-colors"
                  >
                    View Profile
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pagination UI */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-4 shadow-[0_2px_12px_rgba(15,23,42,0.03)]">
          <p className="text-[12.5px] font-medium text-[#52647A] dark:text-slate-400">
            Showing{" "}
            <span className="font-bold text-[#0B1F3A] dark:text-slate-100">
              {startIndex + 1}
            </span>{" "}
            to{" "}
            <span className="font-bold text-[#0B1F3A] dark:text-slate-100">
              {Math.min(startIndex + ITEMS_PER_PAGE, DOCTORS_DATA.length)}
            </span>{" "}
            of{" "}
            <span className="font-bold text-[#0B1F3A] dark:text-slate-100">
              {DOCTORS_DATA.length}
            </span>{" "}
            specialists
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 px-3.5 py-2 text-[12.5px] font-semibold text-[#0B1F3A] dark:text-slate-200 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-45 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <div className="flex items-center gap-1.5">
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                (page) => {
                  const isActive = currentPage === page;
                  return (
                    <button
                      key={page}
                      type="button"
                      onClick={() => handlePageChange(page)}
                      className={`h-9 w-9 rounded-xl text-[12.5px] font-bold transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#052946] text-white dark:bg-sky-600 dark:text-white shadow-sm"
                          : "border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 text-[#334155] dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                      }`}
                    >
                      {page}
                    </button>
                  );
                }
              )}
            </div>

            <button
              type="button"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 px-3.5 py-2 text-[12.5px] font-semibold text-[#0B1F3A] dark:text-slate-200 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-45 disabled:pointer-events-none cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}