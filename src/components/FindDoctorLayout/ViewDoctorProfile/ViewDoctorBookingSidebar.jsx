"use client";

import React, { useState } from "react";
import {
  CalendarDays,
  Clock,
  Phone,
  Video,
  Building2,
} from "lucide-react";

// Renders interactive visit type, date, time slot picker, insurance, and clinic phone
export default function ViewDoctorBookingSidebar({ doctorData }) {
  

  const scheduleDays =
    doctorData?.booking?.schedule?.length > 0
      ? doctorData.booking.schedule
      : defaultSchedule;

  const visitTypes = doctorData?.booking?.visitTypes || [
    "In-Person Visit",
    "Video Telehealth",
  ];

  const acceptedInsurance = doctorData?.booking?.acceptedInsurance || [
    "Medicare",
    "BlueCross BlueShield",
    "Aetna",
    "UnitedHealthcare",
    "Cigna",
  ];

  const directDeskPhone =
    doctorData?.booking?.directDeskPhone || "";

  const [selectedVisitType, setSelectedVisitType] = useState(visitTypes[0]);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState(
    scheduleDays[0]?.slots?.[0] || ""
  );
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  if (!doctorData) return null;

  const activeDayObj = scheduleDays[selectedDayIndex] || scheduleDays[0];
  const activeSlots = activeDayObj?.slots || [];

  // Update available slots when user picks a different date
  const handleDaySelect = (index) => {
    setSelectedDayIndex(index);
    const slotsForDay = scheduleDays[index]?.slots || [];
    setSelectedSlot(slotsForDay[0] || "");
    setBookingConfirmed(false);
  };

  // Handle appointment form submission
  const handleBookSubmit = (e) => {
    e.preventDefault();
    setBookingConfirmed(true);
  };

  return (
    <aside
      id="book-appointment-sidebar"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-[0_2px_14px_rgba(15,23,42,0.03)] dark:shadow-none transition-colors"
    >
      <h2 className="text-[17px] font-bold text-[#0B1F3A] dark:text-slate-100">
        Book an Appointment
      </h2>
      <p className="mt-1 text-[12px] text-[#64748B] dark:text-slate-400">
        Select visit type, date, and available time
      </p>

      <form onSubmit={handleBookSubmit} className="mt-5 space-y-5">
        {/* Visit type toggle */}
        <div>
          <label className="block text-[11.5px] font-bold text-[#334155] dark:text-slate-300 mb-2">
            Visit Type
          </label>
          <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#F1F5F9] dark:bg-slate-800 p-1">
            {visitTypes.map((type) => {
              const isActive = selectedVisitType === type;
              const isVideo = type.toLowerCase().includes("video");
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setSelectedVisitType(type);
                    setBookingConfirmed(false);
                  }}
                  className={`flex items-center justify-center gap-1.5 rounded-lg py-2 px-2.5 text-[11.5px] font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#052946] text-white dark:bg-sky-600 dark:text-white shadow-xs"
                      : "text-[#475569] dark:text-slate-300 hover:text-[#0B1F3A] dark:hover:text-white"
                  }`}
                >
                  {isVideo ? (
                    <Video className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <Building2 className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span className="truncate">{type}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Date selection buttons */}
        <div>
          <div className="flex items-center gap-1.5 text-[11.5px] font-bold text-[#334155] dark:text-slate-300 mb-2">
            <CalendarDays className="h-3.5 w-3.5 text-[#0284C7] dark:text-sky-400" />
            <span>Select Date</span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {scheduleDays.map((item, idx) => {
              const isSelected = selectedDayIndex === idx;
              return (
                <button
                  key={item.id || idx}
                  type="button"
                  onClick={() => handleDaySelect(idx)}
                  className={`flex flex-col items-center justify-center rounded-xl border py-2 px-1.5 text-center transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#0284C7] bg-[#EBF4FF] dark:border-sky-500 dark:bg-sky-950/70 text-[#052946] dark:text-sky-200 ring-1 ring-[#0284C7]/40"
                      : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 text-[#334155] dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  <span className="text-[11px] font-bold">{item.day}</span>
                  <span className="mt-0.5 text-[10px] text-[#64748B] dark:text-slate-400">
                    {item.date}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Available time slots */}
        <div>
          <div className="flex items-center gap-1.5 text-[11.5px] font-bold text-[#334155] dark:text-slate-300 mb-2">
            <Clock className="h-3.5 w-3.5 text-[#0284C7] dark:text-sky-400" />
            <span>Available Time Slots</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {activeSlots.map((slot) => {
              const isSelected = selectedSlot === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => {
                    setSelectedSlot(slot);
                    setBookingConfirmed(false);
                  }}
                  className={`rounded-xl border py-2 px-3 text-[11.5px] font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#0284C7] bg-[#EBF4FF] dark:border-sky-500 dark:bg-sky-950/70 text-[#052946] dark:text-sky-200 ring-1 ring-[#0284C7]/40"
                      : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 text-[#334155] dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>

        {/* Primary booking action */}
        <button
          type="submit"
          className="w-full rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 py-3 px-4 text-[13px] font-bold text-white shadow-xs transition-colors cursor-pointer"
        >
          Book Appointment
        </button>

        {/* Selection confirmation banner */}
        {bookingConfirmed && (
          <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 p-3 text-[12px] font-semibold text-emerald-800 dark:text-emerald-300">
            Selected: {selectedVisitType} on {activeDayObj?.day} (
            {activeDayObj?.date}) at {selectedSlot}.
          </div>
        )}
      </form>

      {/* Divider */}
      <div className="my-5 border-t border-slate-100 dark:border-slate-800" />

      {/* Accepted insurance providers */}
      <div>
        <p className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#64748B] dark:text-slate-400">
          ACCEPTED INSURANCE
        </p>
        <p className="mt-1.5 text-[12px] leading-relaxed text-[#475569] dark:text-slate-300">
          {acceptedInsurance.join(", ")}
        </p>
      </div>

      {/* Direct clinic phone box */}
      <a
        href={`tel:${directDeskPhone.replace(/[^0-9]/g, "")}`}
        className="mt-4 flex items-center gap-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/60 p-3 hover:border-[#0284C7]/50 transition-colors"
      >
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EBF4FF] dark:bg-sky-950/80 text-[#0284C7] dark:text-sky-400">
          <Phone className="h-4 w-4" strokeWidth={2.2} />
        </div>
        <div>
          <p className="text-[10.5px] font-medium text-[#64748B] dark:text-slate-400">
            Direct Clinic Desk
          </p>
          <p className="text-[12.5px] font-bold text-[#0B1F3A] dark:text-slate-100">
            {directDeskPhone}
          </p>
        </div>
      </a>
    </aside>
  );
}