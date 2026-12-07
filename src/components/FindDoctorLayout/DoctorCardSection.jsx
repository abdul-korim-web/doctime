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
import Link from "next/link";

const DOCTORS_DATA = [
  {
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
  },
  {
    id: 2,
    slug: "dr-rajiv-mehta",
    name: "Dr. Rajiv Mehta",
    degree: "MD, FHRS",
    specialty: "Neurologist",
    departmentLine: "Director of Neurosciences - Neurology",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&auto=format&fit=crop&q=85",
    status: "Accepting New Patients",
    certificationBadge: "Board-Certified Neurologist",
    isVerified: true,
    rating: "4.9",
    reviews: "195+ Verified Patient Reviews",
    reviewsShort: "195+ Reviews",
    experience: "15+ Years Experience",
    languages: ["English", "Hindi"],
    location: {
      wing: "Neuroscience Center - Wing A",
      address: "610 Medical Center Blvd",
    },
    education: "Johns Hopkins University",
    about: [
      "Dr. Rajiv Mehta leads the Neurosciences division with over 15 years of clinical expertise in migraines, stroke recovery, seizure disorders, and neuromuscular diagnostics.",
      "He combines modern neuro-imaging with tailored outpatient care plans to help patients regain daily comfort and mobility.",
    ],
    conditionsTreated: [
      "Chronic Migraine & Headache",
      "Stroke & Transient Ischemic Attack",
      "Epilepsy & Seizure Care",
      "Neuropathy & Nerve Pain",
      "Memory & Cognitive Evaluation",
      "Tremor & Movement Disorders",
    ],
    credentials: {
      medicalSchool: "Johns Hopkins University School of Medicine (MD)",
      residency: "Johns Hopkins Hospital (Neurology)",
      boardCertifications: [
        "American Board of Psychiatry and Neurology",
        "Fellow of the Heart Rhythm Society (FHRS)",
      ],
    },
    booking: {
      visitTypes: ["In-Person Visit", "Video Telehealth"],
      nextAvailable: "Today, 03:30 PM",
      schedule: [
        {
          id: "1",
          day: "Today",
          date: "Oct 22",
          slots: ["03:30 PM", "04:15 PM", "05:00 PM"],
        },
        {
          id: "2",
          day: "Tomorrow",
          date: "Oct 23",
          slots: ["09:00 AM", "11:15 AM", "02:00 PM"],
        },
      ],
      acceptedInsurance: [
        "Medicare",
        "BlueCross BlueShield",
        "Aetna",
        "UnitedHealthcare",
      ],
      directDeskPhone: "(555) 019-4821",
    },
    patientReviews: [
      {
        id: "1",
        rating: 5,
        badge: "Verified Patient",
        comment:
          "Dr. Mehta accurately diagnosed my recurring migraines and adjusted my treatment plan without side effects.",
        author: "Arjun K.",
        date: "3 weeks ago",
      },
      {
        id: "2",
        rating: 5,
        badge: "Verified Patient",
        comment:
          "Very attentive listener and thorough during neurological exams. The staff at Wing A is super helpful.",
        author: "Hannah L.",
        date: "1 month ago",
      },
    ],
    nextAvailable: "Today, 03:30 PM",
    slots: ["03:30 PM", "04:15 PM", "Tomorrow, 09:00 AM"],
  },
  {
    id: 3,
    slug: "dr-elena-rostova",
    name: "Dr. Elena Rostova",
    degree: "MD, FAAP",
    specialty: "Pediatrician",
    departmentLine: "Senior Attending - Pediatrics",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=600&auto=format&fit=crop&q=85",
    status: "Accepting New Patients",
    certificationBadge: "Board-Certified Pediatrician",
    isVerified: true,
    rating: "5.0",
    reviews: "310+ Verified Patient Reviews",
    reviewsShort: "310+ Reviews",
    experience: "12+ Years Experience",
    languages: ["English", "Spanish"],
    location: {
      wing: "Children's Pavilion - Floor 2",
      address: "620 Medical Center Blvd",
    },
    education: "Stanford Medical School",
    about: [
      "Dr. Elena Rostova provides comprehensive pediatric care for newborns, children, and adolescents, focusing on developmental milestones, immunizations, and family education.",
      "She creates a calm, welcoming environment where kids feel at ease and parents get practical guidance.",
    ],
    conditionsTreated: [
      "Newborn & Infant Wellness",
      "Childhood Immunizations",
      "Pediatric Asthma & Allergies",
      "Developmental Screenings",
      "Acute Infections & Fever",
      "Adolescent Health",
    ],
    credentials: {
      medicalSchool: "Stanford University School of Medicine (MD)",
      residency: "Lucile Packard Children's Hospital (Pediatrics)",
      boardCertifications: [
        "American Board of Pediatrics",
        "Fellow of the American Academy of Pediatrics (FAAP)",
      ],
    },
    booking: {
      visitTypes: ["In-Person Visit", "Video Telehealth"],
      nextAvailable: "Tomorrow, 09:00 AM",
      schedule: [
        {
          id: "1",
          day: "Tomorrow",
          date: "Oct 23",
          slots: ["09:00 AM", "10:30 AM", "01:15 PM", "03:30 PM"],
        },
        {
          id: "2",
          day: "Thu",
          date: "Oct 24",
          slots: ["08:30 AM", "11:00 AM", "02:15 PM"],
        },
      ],
      acceptedInsurance: [
        "BlueCross BlueShield",
        "Aetna",
        "UnitedHealthcare",
        "Cigna",
      ],
      directDeskPhone: "(555) 019-4822",
    },
    patientReviews: [
      {
        id: "1",
        rating: 5,
        badge: "Verified Patient",
        comment:
          "Dr. Rostova is wonderful with kids! She patiently answered all our first-time parent questions.",
        author: "Sofia M.",
        date: "1 week ago",
      },
      {
        id: "2",
        rating: 5,
        badge: "Verified Patient",
        comment:
          "Quick telehealth visit when my son had a mild rash—super convenient and reassuring.",
        author: "David T.",
        date: "3 weeks ago",
      },
    ],
    nextAvailable: "Tomorrow, 09:00 AM",
    slots: ["09:00 AM", "10:30 AM", "01:15 PM"],
  },
  {
    id: 4,
    slug: "dr-marcus-vance",
    name: "Dr. Marcus Vance",
    degree: "MD, FAAOS",
    specialty: "Orthopedic Specialist",
    departmentLine: "Sports Medicine & Joint Reconstruction - Orthopedics",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&auto=format&fit=crop&q=85",
    status: "Accepting New Patients",
    certificationBadge: "Board-Certified Orthopedic Surgeon",
    isVerified: true,
    rating: "4.8",
    reviews: "175+ Verified Patient Reviews",
    reviewsShort: "175+ Reviews",
    experience: "14+ Years Experience",
    languages: ["English"],
    location: {
      wing: "Orthopedic Institute - Wing C",
      address: "630 Medical Center Blvd",
    },
    education: "Columbia University",
    about: [
      "Dr. Marcus Vance specializes in sports injuries, arthroscopic joint care, and minimally invasive knee and shoulder reconstruction.",
      "His approach prioritizes conservative rehabilitation first and precision surgery when needed to restore active living.",
    ],
    conditionsTreated: [
      "Rotator Cuff & Shoulder Injuries",
      "ACL & Meniscus Tears",
      "Osteoarthritis & Joint Pain",
      "Sports Trauma & Sprains",
      "Tendonitis & Bursitis",
      "Post-Op Mobility Recovery",
    ],
    credentials: {
      medicalSchool: "Columbia University Vagelos College of Physicians (MD)",
      residency: "Hospital for Special Surgery (Orthopedic Surgery)",
      boardCertifications: [
        "American Board of Orthopaedic Surgery",
        "Fellow of the American Academy of Orthopaedic Surgeons (FAAOS)",
      ],
    },
    booking: {
      visitTypes: ["In-Person Visit", "Video Telehealth"],
      nextAvailable: "Tomorrow, 11:00 AM",
      schedule: [
        {
          id: "1",
          day: "Tomorrow",
          date: "Oct 23",
          slots: ["11:00 AM", "02:00 PM", "03:30 PM"],
        },
        {
          id: "2",
          day: "Fri",
          date: "Oct 25",
          slots: ["09:15 AM", "11:30 AM", "01:45 PM"],
        },
      ],
      acceptedInsurance: [
        "Medicare",
        "BlueCross BlueShield",
        "UnitedHealthcare",
        "Cigna",
      ],
      directDeskPhone: "(555) 019-4823",
    },
    patientReviews: [
      {
        id: "1",
        rating: 5,
        badge: "Verified Patient",
        comment:
          "Clear explanation of my knee MRI and a structured recovery plan that got me back to running.",
        author: "Kevin B.",
        date: "2 weeks ago",
      },
      {
        id: "2",
        rating: 5,
        badge: "Verified Patient",
        comment:
          "Straightforward, knowledgeable, and focused on long-term joint health.",
        author: "Rachel W.",
        date: "1 month ago",
      },
    ],
    nextAvailable: "Tomorrow, 11:00 AM",
    slots: ["11:00 AM", "02:00 PM", "03:30 PM"],
  },
  {
    id: 5,
    slug: "dr-priya-nair",
    name: "Dr. Priya Nair",
    degree: "MD, PhD",
    specialty: "Oncologist",
    departmentLine: "Medical Oncology & Hematology - Oncology",
    image:
      "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=600&auto=format&fit=crop&q=85",
    status: "Accepting New Patients",
    certificationBadge: "Board-Certified Medical Oncologist",
    isVerified: true,
    rating: "4.9",
    reviews: "160+ Verified Patient Reviews",
    reviewsShort: "160+ Reviews",
    experience: "20+ Years Experience",
    languages: ["English", "Hindi"],
    location: {
      wing: "Cancer Care Center - Suite 400",
      address: "640 Medical Center Blvd",
    },
    education: "University of Pennsylvania",
    about: [
      "Dr. Priya Nair brings two decades of experience in targeted cancer therapies, hematology, and multidisciplinary oncology care plans.",
      "She guides patients and families through every stage of diagnostics, treatment, and survivorship with clarity and empathy.",
    ],
    conditionsTreated: [
      "Solid Tumor & Targeted Therapy",
      "Hematologic Conditions",
      "Immunotherapy & Precision Care",
      "Second-Opinion Oncology Consults",
      "Symptom & Side-Effect Support",
      "Survivorship Monitoring",
    ],
    credentials: {
      medicalSchool: "University of Pennsylvania Perelman School of Medicine (MD, PhD)",
      residency: "Hospital of the University of Pennsylvania (Internal Medicine & Oncology)",
      boardCertifications: [
        "American Board of Internal Medicine (Medical Oncology)",
        "American Board of Internal Medicine (Hematology)",
      ],
    },
    booking: {
      visitTypes: ["In-Person Visit", "Video Telehealth"],
      nextAvailable: "Thu, 10:00 AM",
      schedule: [
        {
          id: "1",
          day: "Thu",
          date: "Oct 24",
          slots: ["10:00 AM", "01:30 PM", "03:00 PM"],
        },
        {
          id: "2",
          day: "Fri",
          date: "Oct 25",
          slots: ["09:30 AM", "11:15 AM"],
        },
      ],
      acceptedInsurance: [
        "Medicare",
        "BlueCross BlueShield",
        "Aetna",
        "UnitedHealthcare",
        "Cigna",
      ],
      directDeskPhone: "(555) 019-4824",
    },
    patientReviews: [
      {
        id: "1",
        rating: 5,
        badge: "Verified Patient",
        comment:
          "Dr. Nair explained complex test results in plain terms and made us feel supported at every step.",
        author: "Deepak S.",
        date: "2 weeks ago",
      },
      {
        id: "2",
        rating: 5,
        badge: "Verified Patient",
        comment:
          "Compassionate, thorough, and well-organized care team at Suite 400.",
        author: "Neha P.",
        date: "1 month ago",
      },
    ],
    nextAvailable: "Thu, 10:00 AM",
    slots: ["Thu, 10:00 AM", "Thu, 01:30 PM", "Fri, 09:30 AM"],
  },
  {
    id: 6,
    slug: "dr-david-chen",
    name: "Dr. David Chen",
    degree: "MD",
    specialty: "Dermatologist",
    departmentLine: "Clinical & Surgical Dermatology - Dermatology",
    image:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=600&auto=format&fit=crop&q=85",
    status: "Accepting New Patients",
    certificationBadge: "Board-Certified Dermatologist",
    isVerified: true,
    rating: "4.9",
    reviews: "220+ Verified Patient Reviews",
    reviewsShort: "220+ Reviews",
    experience: "10+ Years Experience",
    languages: ["English", "Mandarin"],
    location: {
      wing: "Outpatient Plaza - Suite 210",
      address: "650 Medical Center Blvd",
    },
    education: "UCLA School of Medicine",
    about: [
      "Dr. David Chen provides medical and surgical dermatology for skin cancer screenings, inflammatory skin conditions, and procedural dermatology.",
      "He emphasizes early detection and practical, sustainable skincare routines tailored to each patient.",
    ],
    conditionsTreated: [
      "Full-Body Skin Cancer Screening",
      "Eczema, Psoriasis & Dermatitis",
      "Acne & Rosacea Management",
      "Benign Lesion & Mole Removal",
      "Contact Allergy Evaluation",
      "Hair & Scalp Conditions",
    ],
    credentials: {
      medicalSchool: "David Geffen School of Medicine at UCLA (MD)",
      residency: "Ronald Reagan UCLA Medical Center (Dermatology)",
      boardCertifications: [
        "American Board of Dermatology",
      ],
    },
    booking: {
      visitTypes: ["In-Person Visit", "Video Telehealth"],
      nextAvailable: "Today, 04:00 PM",
      schedule: [
        {
          id: "1",
          day: "Today",
          date: "Oct 22",
          slots: ["04:00 PM", "04:45 PM"],
        },
        {
          id: "2",
          day: "Tomorrow",
          date: "Oct 23",
          slots: ["10:15 AM", "11:45 AM", "02:30 PM"],
        },
      ],
      acceptedInsurance: [
        "Medicare",
        "BlueCross BlueShield",
        "Aetna",
        "UnitedHealthcare",
      ],
      directDeskPhone: "(555) 019-4825",
    },
    patientReviews: [
      {
        id: "1",
        rating: 5,
        badge: "Verified Patient",
        comment:
          "Fast, thorough skin check and very clear guidance on daily skin protection.",
        author: "Grace C.",
        date: "1 week ago",
      },
      {
        id: "2",
        rating: 5,
        badge: "Verified Patient",
        comment:
          "My rosacea improved noticeably within a few weeks following Dr. Chen's plan.",
        author: "Jason H.",
        date: "3 weeks ago",
      },
    ],
    nextAvailable: "Today, 04:00 PM",
    slots: ["04:00 PM", "04:45 PM", "Tomorrow, 10:15 AM"],
  },
  {
    id: 7,
    slug: "dr-ahmed-hassan",
    name: "Dr. Ahmed Hassan",
    degree: "MD, FACP",
    specialty: "Internal Medicine",
    departmentLine: "Primary & Preventive Care - Internal Medicine",
    image:
      "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=600&auto=format&fit=crop&q=85",
    status: "Accepting New Patients",
    certificationBadge: "Board-Certified Internist",
    isVerified: true,
    rating: "4.9",
    reviews: "185+ Verified Patient Reviews",
    reviewsShort: "142 Reviews",
    experience: "11+ Years Experience",
    languages: ["English", "Arabic"],
    location: {
      wing: "Medical Arts Building - Suite 105",
      address: "660 Medical Center Blvd",
    },
    education: "University of Michigan",
    about: [
      "Dr. Ahmed Hassan focuses on adult primary care, preventive health checks, and long-term management of metabolic and cardiovascular risk factors.",
      "He partners with patients to coordinate lab work, vaccinations, and specialist referrals smoothly.",
    ],
    conditionsTreated: [
      "Annual Preventive Physicals",
      "Hypertension & Cholesterol Care",
      "Diabetes & Metabolic Health",
      "Thyroid & Endocrine Checkups",
      "Respiratory & Seasonal Illness",
      "Adult Immunizations",
    ],
    credentials: {
      medicalSchool: "University of Michigan Medical School (MD)",
      residency: "Michigan Medicine (Internal Medicine)",
      boardCertifications: [
        "American Board of Internal Medicine",
        "Fellow of the American College of Physicians (FACP)",
      ],
    },
    booking: {
      visitTypes: ["In-Person Visit", "Video Telehealth"],
      nextAvailable: "Today, 05:00 PM",
      schedule: [
        {
          id: "1",
          day: "Today",
          date: "Oct 22",
          slots: ["05:00 PM"],
        },
        {
          id: "2",
          day: "Tomorrow",
          date: "Oct 23",
          slots: ["08:30 AM", "11:15 AM", "03:00 PM"],
        },
      ],
      acceptedInsurance: [
        "Medicare",
        "BlueCross BlueShield",
        "Aetna",
        "UnitedHealthcare",
        "Cigna",
      ],
      directDeskPhone: "(555) 019-4826",
    },
    patientReviews: [
      {
        id: "1",
        rating: 5,
        badge: "Verified Patient",
        comment:
          "Dr. Hassan reviews lab trends carefully and sets realistic health goals.",
        author: "Tariq M.",
        date: "2 weeks ago",
      },
      {
        id: "2",
        rating: 5,
        badge: "Verified Patient",
        comment:
          "Easy to talk to and never rushes appointments.",
        author: "Laura D.",
        date: "1 month ago",
      },
    ],
    nextAvailable: "Today, 05:00 PM",
    slots: ["05:00 PM", "Tomorrow, 08:30 AM", "Tomorrow, 11:15 AM"],
  },
  {
    id: 8,
    slug: "dr-claire-bennett",
    name: "Dr. Claire Bennett",
    degree: "MD, FACOG",
    specialty: "OB/GYN Specialist",
    departmentLine: "Maternal & Fetal Health - Women's Center",
    image:
      "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=600&auto=format&fit=crop&q=85",
    status: "Accepting New Patients",
    certificationBadge: "Board-Certified OB/GYN",
    isVerified: true,
    rating: "5.0",
    reviews: "265+ Verified Patient Reviews",
    reviewsShort: "265+ Reviews",
    experience: "16+ Years Experience",
    languages: ["English", "French"],
    location: {
      wing: "Women's Pavilion - Floor 3",
      address: "670 Medical Center Blvd",
    },
    education: "Yale School of Medicine",
    about: [
      "Dr. Claire Bennett offers full-spectrum obstetrics and gynecology, from routine wellness exams and family planning to prenatal and postpartum care.",
      "She emphasizes comfort, informed decision-making, and continuous support across every life stage.",
    ],
    conditionsTreated: [
      "Prenatal & Postpartum Care",
      "Annual Well-Woman Exams",
      "PCOS & Hormonal Health",
      "Minimally Invasive Gynecology",
      "Menopause & Bone Health",
      "Reproductive & Fertility Guidance",
    ],
    credentials: {
      medicalSchool: "Yale School of Medicine (MD)",
      residency: "Yale New Haven Hospital (Obstetrics & Gynecology)",
      boardCertifications: [
        "American Board of Obstetrics and Gynecology",
        "Fellow of the American College of Obstetricians and Gynecologists (FACOG)",
      ],
    },
    booking: {
      visitTypes: ["In-Person Visit", "Video Telehealth"],
      nextAvailable: "Tomorrow, 09:45 AM",
      schedule: [
        {
          id: "1",
          day: "Tomorrow",
          date: "Oct 23",
          slots: ["09:45 AM", "11:30 AM", "02:15 PM"],
        },
        {
          id: "2",
          day: "Thu",
          date: "Oct 24",
          slots: ["09:00 AM", "01:00 PM", "03:45 PM"],
        },
      ],
      acceptedInsurance: [
        "BlueCross BlueShield",
        "Aetna",
        "UnitedHealthcare",
        "Cigna",
      ],
      directDeskPhone: "(555) 019-4827",
    },
    patientReviews: [
      {
        id: "1",
        rating: 5,
        badge: "Verified Patient",
        comment:
          "Dr. Bennett made my prenatal visits feel calm and informative throughout.",
        author: "Camille V.",
        date: "1 week ago",
      },
      {
        id: "2",
        rating: 5,
        badge: "Verified Patient",
        comment:
          "Respectful, thorough, and genuinely caring physician.",
        author: "Hannah S.",
        date: "3 weeks ago",
      },
    ],
    nextAvailable: "Tomorrow, 09:45 AM",
    slots: ["09:45 AM", "11:30 AM", "02:15 PM"],
  },
  {
    id: 9,
    slug: "dr-lucas-morales",
    name: "Dr. Lucas Morales",
    degree: "MD, FACS",
    specialty: "General Surgeon",
    departmentLine: "Minimally Invasive Surgery - Surgical Unit",
    image:
      "https://images.unsplash.com/photo-1612531386530-97286d97c2d2?w=600&auto=format&fit=crop&q=85",
    status: "Accepting New Patients",
    certificationBadge: "Board-Certified General Surgeon",
    isVerified: true,
    rating: "4.8",
    reviews: "118 Reviews",
    reviewsShort: "118 Reviews",
    experience: "13+ Years Experience",
    languages: ["English", "Spanish"],
    location: {
      wing: "Surgical Tower - Wing B",
      address: "680 Medical Center Blvd",
    },
    education: "Duke University School of Medicine",
    about: [
      "Dr. Lucas Morales performs laparoscopic and minimally invasive general surgeries with a focus on smaller incisions, faster recovery, and clear pre- and post-op guidance.",
      "He works closely with primary care and specialist teams to ensure safe surgical outcomes.",
    ],
    conditionsTreated: [
      "Laparoscopic Hernia Repair",
      "Gallbladder & Biliary Care",
      "Soft Tissue & Cyst Excision",
      "Gastrointestinal Surgical Consults",
      "Pre-Op Surgical Evaluation",
      "Post-Operative Recovery Care",
    ],
    credentials: {
      medicalSchool: "Duke University School of Medicine (MD)",
      residency: "Duke University Hospital (General Surgery)",
      boardCertifications: [
        "American Board of Surgery",
        "Fellow of the American College of Surgeons (FACS)",
      ],
    },
    booking: {
      visitTypes: ["In-Person Visit", "Video Telehealth"],
      nextAvailable: "Fri, 10:30 AM",
      schedule: [
        {
          id: "1",
          day: "Fri",
          date: "Oct 25",
          slots: ["10:30 AM", "01:00 PM", "03:15 PM"],
        },
        {
          id: "2",
          day: "Mon",
          date: "Oct 28",
          slots: ["09:00 AM", "11:30 AM"],
        },
      ],
      acceptedInsurance: [
        "Medicare",
        "BlueCross BlueShield",
        "Aetna",
        "UnitedHealthcare",
      ],
      directDeskPhone: "(555) 019-4828",
    },
    patientReviews: [
      {
        id: "1",
        rating: 5,
        badge: "Verified Patient",
        comment:
          "Everything from consultation to recovery was clearly explained and well-managed.",
        author: "Mateo R.",
        date: "2 weeks ago",
      },
      {
        id: "2",
        rating: 5,
        badge: "Verified Patient",
        comment:
          "Calm, precise, and reassuring surgeon.",
        author: "Patricia N.",
        date: "1 month ago",
      },
    ],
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
            const locationText =
              typeof doctor.location === "object" && doctor.location !== null
                ? doctor.location.wing
                : doctor.location;
            const reviewsText = doctor.reviewsShort || doctor.reviews;
            const availableSlots =
              doctor.slots || doctor.booking?.schedule?.[0]?.slots || [];
            const nextAvailText =
              doctor.nextAvailable || doctor.booking?.nextAvailable;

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
                      {doctor.isVerified !== false && (
                        <span
                          title={doctor.certificationBadge || "Verified Specialist"}
                          className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#0466A6] dark:bg-sky-500 text-white ring-2 ring-white dark:ring-slate-900"
                        >
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                      )}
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
                      <span className="truncate">{locationText}</span>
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
                      ({reviewsText})
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="my-4 border-t border-slate-100 dark:border-slate-800" />

                  {/* Next Available & Time Slots */}
                  <div>
                    <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#334155] dark:text-slate-300">
                      <Clock className="h-3.5 w-3.5 text-[#1D63B8] dark:text-sky-400" />
                      <span>Next Available: {nextAvailText}</span>
                    </div>

                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {availableSlots.map((slot) => {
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
                  <Link
                    href={`/book-doctor-${doctor.slug }`}
                    className="inline-flex items-center justify-center rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 px-3 py-2.5 text-[12.5px] font-semibold text-white transition-colors"
                  >
                    Book Appointment
                  </Link>

                  <Link
                    href={`/doctors/${doctor.slug }`}
                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800 px-3 py-2.5 text-[12.5px] font-semibold text-[#0B1F3A] dark:text-slate-200 transition-colors"
                  >
                    View Profile
                  </Link>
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