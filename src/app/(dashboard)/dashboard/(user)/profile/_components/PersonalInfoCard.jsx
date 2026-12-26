"use client";

import React, { useRef, useState } from "react";
import { User, Camera } from "lucide-react";

// Derive 1-2 uppercase initials for avatar fallback
function getInitials(name) {
  if (!name) return "JD";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

// Personal information form card with avatar upload preview and fallback initials
export default function PersonalInfoCard({ initialData }) {
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: initialData?.name || "Jane Doe",
    dateOfBirth: initialData?.dateOfBirth || "May 14, 1990",
    email: initialData?.email || "jane.doe@example.com",
    phone: initialData?.phone || "(555) 234-5678",
    address: initialData?.address || "",
    image: initialData?.image || "",
  });
  const [imgError, setImgError] = useState(false);
  const [savedNotice, setSavedNotice] = useState("");

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setSavedNotice("Image size must be 5MB or smaller.");
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    setImgError(false);
    setFormData((prev) => ({ ...prev, image: previewUrl }));
    setSavedNotice(`Selected photo "${file.name}". Click Save Changes to apply.`);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSavedNotice("Personal information updated.");
  };

  const hasPhoto = Boolean(formData.image) && !imgError;

  return (
    <section
      id="personal-information-card"
      aria-label="Personal Information"
      className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-[#1D63B8] dark:text-sky-400" />
          <h2 className="text-sm sm:text-[15px] font-bold text-[#0B1F3A] dark:text-white">
            Personal Information
          </h2>
        </div>

        <span className="rounded-full bg-emerald-50 dark:bg-emerald-950/70 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
          Verified Patient
        </span>
      </div>

      <form onSubmit={handleSave} className="mt-5 space-y-4">
        {/* Avatar & Change Photo Row */}
        <div className="flex items-center gap-4">
          {hasPhoto ? (
            <img
              src={formData.image}
              alt={formData.name}
              onError={() => setImgError(true)}
              className="h-14 w-14 shrink-0 rounded-full object-cover border border-slate-200 dark:border-slate-700"
            />
          ) : (
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#052946] dark:bg-sky-600 text-sm font-bold text-white shadow-xs">
              {getInitials(formData.name)}
            </span>
          )}

          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg"
              onChange={handlePhotoChange}
              className="hidden"
            />
            <button
              type="button"
              id="change-photo-btn"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-[#0B1F3A] dark:text-slate-100 transition-colors cursor-pointer"
            >
              <Camera className="h-3.5 w-3.5 text-slate-500 dark:text-slate-300" />
              <span>Change Photo</span>
            </button>
            <p className="mt-1 text-[11px] text-slate-400">
              JPG or PNG, max 5MB.
            </p>
          </div>
        </div>

        {/* Full Name & Date of Birth */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="profile-full-name"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
            >
              Full Name
            </label>
            <input
              id="profile-full-name"
              type="text"
              value={formData.name}
              onChange={(e) => handleFieldChange("name", e.target.value)}
              className="w-full rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="profile-dob"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
            >
              Date of Birth
            </label>
            <input
              id="profile-dob"
              type="text"
              value={formData.dateOfBirth}
              onChange={(e) => handleFieldChange("dateOfBirth", e.target.value)}
              className="w-full rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 focus:border-sky-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Email & Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="profile-email"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
            >
              Email Address
            </label>
            <input
              id="profile-email"
              type="email"
              value={formData.email}
              onChange={(e) => handleFieldChange("email", e.target.value)}
              className="w-full rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="profile-phone"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
            >
              Phone Number
            </label>
            <input
              id="profile-phone"
              type="text"
              value={formData.phone}
              onChange={(e) => handleFieldChange("phone", e.target.value)}
              className="w-full rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 focus:border-sky-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Address */}
        <div>
          <label
            htmlFor="profile-address"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
          >
            Address
          </label>
          <input
            id="profile-address"
            type="text"
            value={formData.address}
            onChange={(e) => handleFieldChange("address", e.target.value)}
            className="w-full rounded-xl border border-slate-200/90 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-[#0B1F3A] dark:text-slate-100 focus:border-sky-500 focus:outline-none"
          />
        </div>

        {savedNotice && (
          <p className="rounded-lg bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 px-3 py-2 text-[11.5px] font-medium text-sky-900 dark:text-sky-200">
            {savedNotice}
          </p>
        )}

        <div className="pt-1 flex justify-end">
          <button
            type="submit"
            id="save-personal-info-btn"
            className="rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors cursor-pointer"
          >
            Save Changes
          </button>
        </div>
      </form>
    </section>
  );
}