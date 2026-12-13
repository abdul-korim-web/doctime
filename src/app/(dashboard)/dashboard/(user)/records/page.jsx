import React from "react";
import MedicalRecordsExplorer from "./_components/MedicalRecordsExplorer";
import HealthProfileSidebarCard from "./_components/HealthProfileSidebarCard";


const INITIAL_RECORDS = [
  {
    id: 1,
    category: "lab",
    categoryLabel: "Lab Result",
    status: "Normal · Reviewed",
    statusVariant: "emerald",
    title: "Complete Blood Count (CBC) Panel",
    date: "Oct 18, 2025",
    provider: "Dr. Sarah Jenkins, MD, FACC",
    location: "",
    supplyMeta: "",
    windowKey: "6m",
    primaryAction: "View Report",
    secondaryAction: "Download PDF",
  },
  {
    id: 2,
    category: "prescription",
    categoryLabel: "Prescription",
    status: "Active",
    statusVariant: "emerald",
    title: "Lisinopril 10mg Oral Tablet",
    date: "Oct 10, 2025",
    provider: "Dr. Sarah Jenkins, MD, FACC",
    location: "",
    supplyMeta: "30-day supply · 2 refills remaining",
    windowKey: "6m",
    primaryAction: "Request Refill",
    secondaryAction: "View Rx",
  },
  {
    id: 3,
    category: "summary",
    categoryLabel: "Visit Summary",
    status: "",
    statusVariant: "none",
    title: "Cardiology Consultation Summary",
    date: "Oct 10, 2025",
    provider: "Dr. Sarah Jenkins, MD, FACC",
    location: "Pavilion Wing B",
    supplyMeta: "",
    windowKey: "6m",
    primaryAction: "View Summary",
    secondaryAction: "Download PDF",
  },
  {
    id: 4,
    category: "imaging",
    categoryLabel: "Imaging & Scan",
    status: "Reviewed",
    statusVariant: "emerald",
    title: "Echocardiogram (TTE) Report",
    date: "Oct 05, 2025",
    provider: "Dr. Sarah Jenkins, MD, FACC",
    location: "",
    supplyMeta: "",
    windowKey: "6m",
    primaryAction: "View Images",
    secondaryAction: "Download PDF",
  },
  {
    id: 5,
    category: "lab",
    categoryLabel: "Lab Result",
    status: "Normal",
    statusVariant: "emerald",
    title: "Lipid Panel & Cholesterol",
    date: "Sep 18, 2025",
    provider: "Dr. Emily Chen, MD",
    location: "",
    supplyMeta: "",
    windowKey: "6m",
    primaryAction: "View Report",
    secondaryAction: "Download PDF",
  },
];

const HEALTH_PROFILE_SUMMARY = {
  bloodType: "O+",
  allergies: ["Penicillin"],
  activeMedications: 2,
  primaryCare: {
    initials: "EC",
    name: "Dr. Emily Chen, MD",
    specialty: "Internal Medicine",
  },
  securityNote: "HIPAA Compliant & 256 Bit Encrypted",
};

// Server Component entry rendering medical records and health profile sidebar
export default function MedicalRecordsPage() {
  return (
    <div
    
      className="mx-auto max-w-6xl text-[#0B1F3A] dark:text-slate-100"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 min-w-0">
          <MedicalRecordsExplorer initialRecords={INITIAL_RECORDS} />   
        </div>

        <div className="lg:col-span-4 min-w-0">
          <HealthProfileSidebarCard profile={HEALTH_PROFILE_SUMMARY} />
        </div>
      </div>
    </div>
  );
}