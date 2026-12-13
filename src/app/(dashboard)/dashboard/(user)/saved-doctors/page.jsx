import React from "react";
import SavedDoctorsExplorer from "./_components/SavedDoctorsExplorer";
import SpecialistDirectoryBanner from "./_components/SpecialistDirectoryBanner";

const INITIAL_SAVED_DOCTORS = [
  {
    id: 1,
    name: "Dr. Sarah Jenkins, MD, FACC",
    initials: "SJ",
    avatarUrl: "",
    specialty: "Cardiology",
    location: "Pavilion Wing B, Main Campus",
    rating: "4.9",
    reviews: 128,
    badges: ["In-Person", "Video Telehealth", "Accepting Patients"],
    availableThisWeek: true,
    telehealthEnabled: true,
    nextAvailable: "Today, 04:30 PM",
    isSaved: true,
  },
  {
    id: 2,
    name: "Dr. Emily Chen, MD",
    initials: "EC",
    avatarUrl: "",
    specialty: "Internal Medicine (Primary Care Physician)",
    location: "Outpatient Clinic A",
    rating: "4.8",
    reviews: 94,
    badges: ["Primary Care", "In-Person", "Video Telehealth"],
    availableThisWeek: true,
    telehealthEnabled: true,
    nextAvailable: "Tomorrow, 09:00 AM",
    isSaved: true,
  },
  {
    id: 3,
    name: "Dr. Rajiv Mehta, MD",
    initials: "RM",
    avatarUrl: "",
    specialty: "Neurology",
    location: "Neurosciences Center",
    rating: "4.9",
    reviews: 76,
    badges: ["Video Telehealth", "In-Person"],
    availableThisWeek: false,
    telehealthEnabled: true,
    nextAvailable: "Oct 30, 11:15 AM",
    isSaved: true,
  },
  {
    id: 4,
    name: "Dr. Marcus Vance, MD",
    initials: "MV",
    avatarUrl: "",
    specialty: "Orthopedics & Sports Medicine",
    location: "Surgical Pavilion",
    rating: "4.7",
    reviews: 62,
    badges: ["In-Person"],
    availableThisWeek: false,
    telehealthEnabled: false,
    nextAvailable: "Nov 02, 02:00 PM",
    isSaved: true,
  },
];

// Server Component rendering the Saved Doctors dashboard page
export default function SavedDoctorsPage() {
  return (
    <div
      id="saved-doctors-page"
      className="mx-auto max-w-6xl space-y-6 text-[#0B1F3A] dark:text-slate-100"
    >
      <SavedDoctorsExplorer initialDoctors={INITIAL_SAVED_DOCTORS} />
      <SpecialistDirectoryBanner />
    </div>
  );
}