import React from "react";
import ViewDoctorHero from "@/components/FindDoctorLayout/ViewDoctorProfile/ViewDoctorHero";
import ViewDoctorAbout from "@/components/FindDoctorLayout/ViewDoctorProfile/ViewDoctorAbout";
import ViewDoctorConditions from "@/components/FindDoctorLayout/ViewDoctorProfile/ViewDoctorConditions";
import ViewDoctorCredentials from "@/components/FindDoctorLayout/ViewDoctorProfile/ViewDoctorCredentials";
import ViewDoctorReviews from "@/components/FindDoctorLayout/ViewDoctorProfile/ViewDoctorReviews";
import ViewDoctorBookingSidebar from "@/components/FindDoctorLayout/ViewDoctorProfile/ViewDoctorBookingSidebar";

export default function page() {
  const doctorData = {
    id: 1,
    slug: "dr-sarah-jenkins",
    name: "Dr. Sarah Johnson",
    degree: "MD, FACC",
    specialty: "Senior Cardiologist",
    departmentLine: "Chief of Cardiovascular Medicine - Cardiology",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&auto=format&fit=crop&q=85",
    status: "Accepting New Patients",
    certificationBadge: "Board-Certified Cardiologist",
    isVerified: true,
    rating: "4.9",
    reviews: "240+ Verified Patient Reviews",
    reviewsShort: "128 Reviews",
    experience: "15+ Years Experience",
    languages: ["English", "Spanish"],
    location: {
      wing: "Pavilion Wing B - Main Campus",
      address: "600 Medical Center Blvd",
    },
    education: "Harvard Medical School",
    about: [
      "Dr. Sarah Johnson serves as the Chief of Cardiovascular Medicine at DocTime Health Network, bringing specialized clinical leadership in preventive cardiology, complex arrhythmia management, and minimally invasive interventional procedures.",
      "Her clinical philosophy centers on collaborative, patient-first care with clear communication around diagnostic findings and long-term heart health.",
    ],
    conditionsTreated: [
      "Coronary Artery Disease",
      "Arrhythmia & AFib",
      "Preventive Cardiology",
      "Echocardiography",
      "Heart Failure Management",
      "Hypertension",
    ],
    credentials: {
      medicalSchool: "Harvard Medical School (MD)",
      residency: "Massachusetts General Hospital (Cardiology)",
      boardCertifications: [
        "American Board of Internal Medicine (Cardiovascular Disease)",
        "Fellow of the American College of Cardiology (FACC)",
      ],
    },
    booking: {
      visitTypes: ["In-Person Visit", "Video Telehealth"],
      nextAvailable: "Today, 02:15 PM",
      schedule: [
        {
          id: "1",
          day: "Today",
          date: "Oct 22",
          slots: ["02:15 PM", "03:45 PM", "04:30 PM", "05:15 PM"],
        },
        {
          id: "2",
          day: "Tomorrow",
          date: "Oct 23",
          slots: ["09:00 AM", "10:30 AM", "01:15 PM", "03:00 PM"],
        },
      ],
      acceptedInsurance: [
        "Medicare",
        "BlueCross BlueShield",
        "Aetna",
        "UnitedHealthcare",
        "Cigna",
      ],
      directDeskPhone: "(555) 019-4820",
    },
    patientReviews: [
      {
        id: "1",
        rating: 5,
        badge: "Verified Patient",
        comment:
          "Dr. Johnson took the time to walk me through my echocardiogram results line by line. I never felt rushed, and her preventive care plan gave me peace of mind.",
        author: "Michael R.",
        date: "2 weeks ago",
      },
      {
        id: "2",
        rating: 5,
        badge: "Verified Patient",
        comment:
          "After my AFib diagnosis, Dr. Johnson and her team at Pavilion Wing B coordinated everything seamlessly.",
        author: "Elena G.",
        date: "1 month ago",
      },
    ],
    nextAvailable: "Today, 02:15 PM",
    slots: ["02:15 PM", "03:45 PM", "04:30 PM"],
  };

  return (
    <main className="w-full min-h-screen bg-[#F4F7FC] dark:bg-slate-950 pb-14 transition-colors">
      {/* Top Doctor Hero Section */}
      <ViewDoctorHero doctorData={doctorData} />

      {/* Main 12-Column Profile Content & Sticky Booking Sidebar */}
      <div className="mx-auto max-w-[1320px] px-4 pt-2 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          {/* Left Column: About, Conditions, Credentials & Reviews */}
          <div className="lg:col-span-8 space-y-6">
            <ViewDoctorAbout doctorData={doctorData} />
            <ViewDoctorConditions doctorData={doctorData} />
            <ViewDoctorCredentials doctorData={doctorData} />
            <ViewDoctorReviews doctorData={doctorData} />
          </div>

          {/* Right Column: Sticky Appointment Booking Sidebar */}
          <div className="lg:col-span-4 lg:sticky lg:top-6">
            <ViewDoctorBookingSidebar doctorData={doctorData} />
          </div>
        </div>
      </div>
    </main>
  );
}