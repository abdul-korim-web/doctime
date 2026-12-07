"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {  useRouter } from "next/navigation";
import {
  BriefcaseMedical,
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Info,
  ShieldCheck,
} from "lucide-react";
import { signUp, signIn, useSession } from "@/lib/auth-client";

// Renders the DocTime account registration card for Patients and Doctors
export default function RegisterForm() {
  const router = useRouter();
  const [accountType, setAccountType] = useState("user"); // "user" | "doctor"
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
// check is Already login 
const { data: sessionData, isPending: isSessionPending } = useSession();
  const currentUser = sessionData?.user;

  // Redirect already authenticated users away from the registration page
  useEffect(() => {
    if (!isSessionPending && currentUser) {
      router.replace("/");
    }
  }, [isSessionPending, currentUser, router]);
  if (isSessionPending) {
    return (
      <section
        id="register-loading-state"
        className="min-h-screen w-full bg-[#F4F7FC] dark:bg-slate-950 flex items-center justify-center p-4"
      >
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-sky-600 border-t-transparent" />
      </section>
    );
  }

  if (currentUser) {
    return null;
  }
  // Update text and checkbox inputs
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrorMsg("");
  };

  // Validate and submit registration payload via Better Auth signUp.email
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (formData.password !== formData.confirmPassword) {
      setErrorMsg("Passwords do not match. Please re-enter.");
      return;
    }

    if (!formData.agreeTerms) {
      setErrorMsg("Please agree to the Terms of Use and HIPAA Privacy Policy.");
      return;
    }

    setIsSubmitting(true);

    try {
      console.log("formData", formData);
      const { data, error } = await signUp.email({
        name: formData.fullName.trim(),
        email: formData.email.trim(),
        password: formData.password,
        phone: formData.phone.trim(),
        role: accountType, // "user" or "doctor"
      });

      if (error) {
        setErrorMsg(error.message || "Registration failed. Please try again.");
        setIsSubmitting(false);
        return;
      }

      setSuccessMsg(
        accountType === "doctor"
          ? "Doctor registration submitted! Your account is pending Admin Approval."
          : "Patient account created successfully! Redirecting...",
      );

      setTimeout(() => {
        router.push(accountType === "doctor" ? "/login" : "/");
      }, 1200);
    } catch (err) {
      setErrorMsg("Network or server error occurred while registering.");
      console.log("err", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Trigger Google OAuth sign-in via Better Auth
  const handleGoogleRegister = async () => {
    setErrorMsg("");
    setSuccessMsg("");

    try {
      const { error } = await signIn.social({
        provider: "google",
        callbackURL: "/",
      });

      if (error) {
        setErrorMsg(error.message || "Google authentication failed.");
      }
    } catch (err) {
      setErrorMsg("Unable to start Google sign-in.");
    }
  };

  return (
    <section
      id="register-page-section"
      className="min-h-screen w-full bg-[#F4F7FC] dark:bg-slate-950 flex flex-col items-center justify-center py-10 px-4 sm:px-6 transition-colors"
    >
      {/* Main Registration Card */}
      <div
        id="register-card"
        className="w-full max-w-[460px] rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-8 sm:px-9 sm:py-9 shadow-[0_4px_24px_rgba(15,23,42,0.04)] dark:shadow-none"
      >
        {/* Top Medical Icon Badge */}
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCEAFB] dark:bg-sky-950/80 text-[#052946] dark:text-sky-400">
          <BriefcaseMedical className="h-5 w-5" strokeWidth={2.2} />
        </div>

        {/* Title & Subtitle */}
        <div className="mt-4 text-center">
          <h1 className="text-[22px] sm:text-[24px] font-bold tracking-tight text-[#0B1F3A] dark:text-slate-100">
            Create your DocTime account
          </h1>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#64748B] dark:text-slate-400">
            Register to book appointments, access medical records, or join our
            clinical network.
          </p>
        </div>

        {/* Role Selector Tabs: Patient vs Doctor */}
        <div
          id="role-selector-tabs"
          className="mt-6 grid grid-cols-2 gap-1 rounded-xl bg-[#EEF2F7] dark:bg-slate-800 p-1"
        >
          <button
            type="button"
            id="tab-patient"
            onClick={() => {
              setAccountType("user");
              setErrorMsg("");
              setSuccessMsg("");
            }}
            className={`rounded-lg py-2 px-2.5 text-[11.5px] font-bold transition-all cursor-pointer ${
              accountType === "user"
                ? "bg-white dark:bg-slate-900 text-[#0B1F3A] dark:text-slate-100 shadow-xs"
                : "text-[#64748B] dark:text-slate-400 hover:text-[#0B1F3A] dark:hover:text-slate-200"
            }`}
          >
            Patient / General User
          </button>

          <button
            type="button"
            id="tab-doctor"
            onClick={() => {
              setAccountType("doctor");
              setErrorMsg("");
              setSuccessMsg("");
            }}
            className={`rounded-lg py-2 px-2.5 text-[11.5px] font-bold transition-all cursor-pointer ${
              accountType === "doctor"
                ? "bg-white dark:bg-slate-900 text-[#0B1F3A] dark:text-slate-100 shadow-xs"
                : "text-[#64748B] dark:text-slate-400 hover:text-[#0B1F3A] dark:hover:text-slate-200"
            }`}
          >
            Doctor (Admin Approved)
          </button>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {/* Full Name */}
          <div>
            <label
              htmlFor="fullName"
              className="block text-[11.5px] font-bold text-[#1E293B] dark:text-slate-200 mb-1.5"
            >
              Full Name
            </label>
            <div className="relative">
              <User
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]"
                strokeWidth={2}
              />
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Jane Doe"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 py-2.5 pl-10 pr-3.5 text-[13px] text-[#0B1F3A] dark:text-slate-100 placeholder:text-[#94A3B8] focus:border-[#0284C7] dark:focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 transition-colors"
              />
            </div>
          </div>

          {/* Email Address */}
          <div>
            <label
              htmlFor="email"
              className="block text-[11.5px] font-bold text-[#1E293B] dark:text-slate-200 mb-1.5"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]"
                strokeWidth={2}
              />
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="jane.doe@example.com"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 py-2.5 pl-10 pr-3.5 text-[13px] text-[#0B1F3A] dark:text-slate-100 placeholder:text-[#94A3B8] focus:border-[#0284C7] dark:focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 transition-colors"
              />
            </div>
          </div>

          {/* Phone Number */}
          <div>
            <label
              htmlFor="phone"
              className="block text-[11.5px] font-bold text-[#1E293B] dark:text-slate-200 mb-1.5"
            >
              Phone Number
            </label>
            <div className="relative">
              <Phone
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]"
                strokeWidth={2}
              />
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="(555) 234-5678"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 py-2.5 pl-10 pr-3.5 text-[13px] text-[#0B1F3A] dark:text-slate-100 placeholder:text-[#94A3B8] focus:border-[#0284C7] dark:focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 transition-colors"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-[11.5px] font-bold text-[#1E293B] dark:text-slate-200 mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]"
                strokeWidth={2}
              />
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                minLength={8}
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a strong password"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 py-2.5 pl-10 pr-10 text-[13px] text-[#0B1F3A] dark:text-slate-100 placeholder:text-[#94A3B8] focus:border-[#0284C7] dark:focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 transition-colors"
              />
              <button
                type="button"
                aria-label="Toggle password visibility"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0B1F3A] dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-[11.5px] font-bold text-[#1E293B] dark:text-slate-200 mb-1.5"
            >
              Confirm Password
            </label>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]"
                strokeWidth={2}
              />
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                required
                minLength={8}
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 py-2.5 pl-10 pr-10 text-[13px] text-[#0B1F3A] dark:text-slate-100 placeholder:text-[#94A3B8] focus:border-[#0284C7] dark:focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15 transition-colors"
              />
              <button
                type="button"
                aria-label="Toggle confirm password visibility"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0B1F3A] dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Terms & HIPAA Agreement Checkbox */}
          <div className="flex items-center gap-2.5 pt-0.5">
            <input
              id="agreeTerms"
              name="agreeTerms"
              type="checkbox"
              checked={formData.agreeTerms}
              onChange={handleChange}
              className="h-4 w-4 rounded border-slate-300 dark:border-slate-600 text-[#052946] focus:ring-[#0284C7] cursor-pointer"
            />
            <label
              htmlFor="agreeTerms"
              className="text-[11.5px] text-[#475569] dark:text-slate-400"
            >
              I agree to the{" "}
              <Link
                href="/terms"
                className="font-semibold text-[#1D63B8] dark:text-sky-400 hover:underline"
              >
                Terms of Use
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="font-semibold text-[#1D63B8] dark:text-sky-400 hover:underline"
              >
                HIPAA Privacy Policy
              </Link>
            </label>
          </div>

          {/* Validation / Status Feedback */}
          {errorMsg && (
            <p className="rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 px-3 py-2 text-[11.5px] font-semibold text-rose-700 dark:text-rose-300">
              {errorMsg}
            </p>
          )}

          {successMsg && (
            <p className="rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-3 py-2 text-[11.5px] font-semibold text-emerald-700 dark:text-emerald-300">
              {successMsg}
            </p>
          )}

          {/* Create Account Submit Button */}
          <button
            type="submit"
            id="btn-create-account"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 disabled:opacity-60 py-3 px-4 text-[13px] font-bold text-white shadow-xs transition-colors cursor-pointer"
          >
            <span>
              {isSubmitting ? "Creating Account..." : "Create Account"}
            </span>
            <ArrowRight className="h-4 w-4" strokeWidth={2.3} />
          </button>
        </form>

        {/* Divider: or register with */}
        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
          <span className="text-[11px] font-medium text-[#64748B] dark:text-slate-400">
            or register with
          </span>
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
        </div>

        {/* Continue with Google Button */}
        <button
          type="button"
          id="btn-google-register"
          onClick={handleGoogleRegister}
          className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/70 hover:bg-slate-50 dark:hover:bg-slate-800 py-2.5 px-4 text-[12.5px] font-bold text-[#0B1F3A] dark:text-slate-100 transition-colors cursor-pointer"
        >
          {/* Google Multi-Color G SVG */}
          <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.49 12.275c0-.85-.075-1.675-.215-2.475H12v4.685h6.445c-.28 1.49-1.125 2.755-2.395 3.605v2.995h3.875c2.265-2.085 3.565-5.155 3.565-8.81z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.955-1.075 7.94-2.915l-3.875-2.995c-1.075.72-2.45 1.15-4.065 1.15-3.125 0-5.77-2.11-6.715-4.945H1.28v3.09C3.255 21.31 7.31 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.285 14.295c-.24-.72-.38-1.49-.38-2.295s.14-1.575.38-2.295v-3.09H1.28C.465 8.235 0 10.065 0 12s.465 3.765 1.28 5.385l4.005-3.09z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.76 0 3.34.605 4.585 1.795l3.435-3.435C17.95 1.19 15.235 0 12 0 7.31 0 3.255 2.69 1.28 6.615l4.005 3.09C6.23 6.86 8.875 4.75 12 4.75z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        {/* Physician Admin Approval Notice Callout */}
        <div
          id="doctor-approval-notice"
          className="mt-5 flex items-start gap-2.5 rounded-xl border-l-[3px] border-l-[#0284C7] dark:border-l-sky-400 bg-[#EEF4FB] dark:bg-slate-800/80 px-3.5 py-3 text-[11.5px] leading-relaxed text-[#334155] dark:text-slate-300"
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7] dark:text-sky-400"
            strokeWidth={2.2}
          />
          <p>
            Registering as a physician? Doctor accounts require verification and{" "}
            <span className="font-bold text-[#0B1F3A] dark:text-slate-100">
              Admin Approval
            </span>{" "}
            before activation.
          </p>
        </div>

        {/* Footer Sign In Link */}
        <p className="mt-5 text-center text-[12px] text-[#64748B] dark:text-slate-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-bold text-[#1D63B8] dark:text-sky-400 hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>

      {/* Bottom Security Compliance Badge */}
      <div className="mt-5 flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#64748B] dark:text-slate-400">
        <ShieldCheck
          className="h-3.5 w-3.5 text-[#052946] dark:text-sky-400"
          strokeWidth={2.4}
        />
        <span>HIPAA-Compliant &amp; 256-Bit Encrypted</span>
      </div>
    </section>
  );
}
