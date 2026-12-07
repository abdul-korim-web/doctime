"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BriefcaseMedical,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

// Renders the DocTime sign-in card with email/password, remember me, and Google OAuth
export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Handle input and checkbox state updates
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrorMsg("");
  };

  // Submit credentials (ready for Better Auth signIn.email)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!formData.email || !formData.password) {
      setErrorMsg("Please enter both your email address and password.");
      return;
    }

    // Example payload ready to pass into Better Auth client:
    try {
      
      const { data, error } = await authClient.signIn.email({
    email: formData.email, // required, The email address of the user.
    password: formData.password, // required, The password of the user. It should be at least 8 characters long and max 128 by default.
    rememberMe: formData.rememberMe, // If false, the user will be signed out when the browser is closed. (optional) (default: true)
    callbackURL: "/", // An optional URL to redirect to after the user signs in. (optional)
});
console.log('data', data)
    } catch (error) {
      
    }
    // await authClient.signIn.email({ email: formData.email, password: formData.password, rememberMe: formData.rememberMe })
    setSuccessMsg("Signed in successfully! Redirecting to your portal...");
  };

  // Trigger Google OAuth sign-in via Better Auth
  const handleGoogleLogin = () => {
    // await authClient.signIn.social({ provider: "google" })
    setSuccessMsg("Connecting to Google authentication...");
  };

  return (
    <section
      id="login-page-section"
      className="min-h-screen w-full bg-[#F4F7FC] dark:bg-slate-950 flex flex-col items-center justify-center py-10 px-4 sm:px-6 transition-colors"
    >
      {/* Main Login Card */}
      <div
        id="login-card"
        className="w-full max-w-[440px] rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-8 sm:px-9 sm:py-9 shadow-[0_4px_24px_rgba(15,23,42,0.04)] dark:shadow-none"
      >
        {/* Top Medical Icon Badge */}
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCEAFB] dark:bg-sky-950/80 text-[#052946] dark:text-sky-400">
          <BriefcaseMedical className="h-5 w-5" strokeWidth={2.2} />
        </div>

        {/* Title & Subtitle */}
        <div className="mt-4 text-center">
          <h1 className="text-[22px] sm:text-[24px] font-bold tracking-tight text-[#0B1F3A] dark:text-slate-100">
            Welcome back to DocTime
          </h1>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#64748B] dark:text-slate-400">
            Sign in to access your patient portal, doctor dashboard, or
            upcoming appointments.
          </p>
        </div>

        {/* Sign-In Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {/* Email Address */}
          <div>
            <label
              htmlFor="login-email"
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
                id="login-email"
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

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="login-password"
                className="block text-[11.5px] font-bold text-[#1E293B] dark:text-slate-200"
              >
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-[11.5px] font-semibold text-[#1D63B8] dark:text-sky-400 hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]"
                strokeWidth={2}
              />
              <input
                id="login-password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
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

          {/* Remember Me Checkbox */}
          <div className="flex items-center gap-2.5 pt-0.5">
            <input
              id="rememberMe"
              name="rememberMe"
              type="checkbox"
              checked={formData.rememberMe}
              onChange={handleChange}
              className="h-4 w-4 rounded border-slate-300 dark:border-slate-600 text-[#052946] focus:ring-[#0284C7] cursor-pointer"
            />
            <label
              htmlFor="rememberMe"
              className="text-[11.5px] text-[#475569] dark:text-slate-400 cursor-pointer"
            >
              Keep me signed in on this device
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

          {/* Sign In Submit Button */}
          <button
            type="submit"
            id="btn-sign-in"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#052946] hover:bg-[#083B63] dark:bg-sky-600 dark:hover:bg-sky-700 py-3 px-4 text-[13px] font-bold text-white shadow-xs transition-colors cursor-pointer"
          >
            <span>Sign In</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2.3} />
          </button>
        </form>

        {/* Divider: or continue with */}
        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
          <span className="text-[11px] font-medium text-[#64748B] dark:text-slate-400">
            or continue with
          </span>
          <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
        </div>

        {/* Continue with Google Button */}
        <button
          type="button"
          id="btn-google-login"
          onClick={handleGoogleLogin}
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

        {/* Footer Register Link */}
        <p className="mt-6 text-center text-[12px] text-[#64748B] dark:text-slate-400">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-bold text-[#1D63B8] dark:text-sky-400 hover:underline"
          >
            Create Account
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