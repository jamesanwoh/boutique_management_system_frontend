
"use client";

import { useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  ShieldCheck,
  LockKeyhole,
  Save,
  Eye,
  EyeOff,
  Settings as SettingsIcon,
} from "lucide-react";

import Sidebar from "@/components/Sidebar";

export default function ProfilePage() {
  // ========================================
  // PROFILE INFORMATION
  // ========================================

  const [profile, setProfile] = useState({
    name: "Amara Okafor",
    email: "amara@atelier.ng",
    phone: "",
    role: "Owner",
  });

  // ========================================
  // PASSWORD INFORMATION
  // ========================================

  const [passwords, setPasswords] = useState({
    current: "",
    next: "",
    confirm: "",
  });

  const [showPasswords, setShowPasswords] = useState(false);
  const [message, setMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");

  // ========================================
  // HANDLE PROFILE INPUTS
  // ========================================

  function handleProfileChange(event) {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
  }

  // ========================================
  // SAVE PROFILE
  // ========================================

  function saveProfile(event) {
    event.preventDefault();

    if (!profile.name.trim()) {
      setMessage("Please enter your display name.");
      return;
    }

    setMessage(
      "Your changes are ready. Connect your database to save them permanently."
    );
  }

  // ========================================
  // HANDLE PASSWORD INPUTS
  // ========================================

  function handlePasswordChange(event) {
    const { name, value } = event.target;

    setPasswords((previous) => ({
      ...previous,
      [name]: value,
    }));

    setPasswordMessage("");
  }

  // ========================================
  // UPDATE PASSWORD
  // ========================================

  function updatePassword(event) {
    event.preventDefault();

    if (
      !passwords.current ||
      !passwords.next ||
      !passwords.confirm
    ) {
      setPasswordMessage(
        "Please complete all password fields."
      );
      return;
    }

    if (passwords.next.length < 8) {
      setPasswordMessage(
        "Your new password must contain at least 8 characters."
      );
      return;
    }

    if (passwords.next !== passwords.confirm) {
      setPasswordMessage(
        "Your new passwords do not match."
      );
      return;
    }

    setPasswordMessage(
      "Validation passed. Connect your authentication system to update your password securely."
    );
  }

  // ========================================
  // REUSABLE INPUT STYLES
  // ========================================

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#e9e5e2] bg-white px-4 py-3 text-sm text-[#292524] outline-none transition placeholder:text-[#a8a29e] focus:border-[#a77aa5] focus:ring-2 focus:ring-[#a77aa5]/10";

  const labelClass =
    "text-sm font-medium text-[#44403c]";

  // ========================================
  // AUTOMATIC AVATAR INITIALS
  // ========================================

  const initials =
    profile.name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("") || "U";

  // ========================================
  // PAGE LAYOUT
  // ========================================

  return (
    <div className="flex min-h-screen bg-[#f8f7f5] text-[#292524]">

      {/* SIDEBAR */}

      <Sidebar />

      {/* MAIN PROFILE CONTENT */}

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">

          {/* PAGE HEADING */}

          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm text-[#8c8580]">
                <SettingsIcon size={16} />
                <span>Account</span>
              </div>

              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                My profile
              </h1>

              <p className="mt-2 text-sm text-[#817a75]">
                Your personal details and sign-in security.
              </p>
            </div>

            <div className="hidden items-center gap-2 rounded-xl border border-[#e9e5e2] bg-white px-4 py-2.5 text-sm text-[#625b56] sm:flex">
              <ShieldCheck
                size={17}
                className="text-[#a77aa5]"
              />
              Account settings
            </div>
          </div>

          {/* PROFILE SUMMARY */}

          <section className="mb-6 rounded-2xl border border-[#ece8e4] bg-white p-5 shadow-sm sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

              {/* AVATAR */}

              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#f0e7ef] text-2xl font-semibold text-[#91648f]">
                {initials}
              </div>

              {/* USER DETAILS */}

              <div className="min-w-0 flex-1">
                <h2 className="text-xl font-semibold">
                  {profile.name || "Your name"}
                </h2>

                <p className="mt-1 break-all text-sm text-[#817a75]">
                  {profile.email}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#f0e7ef] px-3 py-1 text-xs font-medium text-[#875d84]">
                    {profile.role}
                  </span>

                  <span className="rounded-full bg-[#f5f3f0] px-3 py-1 text-xs text-[#716a64]">
                    Atelier Boutique
                  </span>
                </div>
              </div>

              {/* ACCOUNT STATUS */}

              <div className="flex items-center gap-2 self-start rounded-xl border border-[#ece8e4] px-3 py-2 text-sm text-[#625b56] sm:self-center">
                <UserRound size={16} />
                Account owner
              </div>
            </div>
          </section>

          {/* PERSONAL INFORMATION */}

          <section className="mb-6 rounded-2xl border border-[#ece8e4] bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6">
              <h2 className="text-lg font-semibold">
                Personal information
              </h2>

              <p className="mt-1 text-sm text-[#817a75]">
                Visible to your team.
              </p>
            </div>

            <form onSubmit={saveProfile}>
              <div className="grid gap-5 md:grid-cols-2">

                {/* DISPLAY NAME */}

                <div>
                  <label
                    htmlFor="display-name"
                    className={labelClass}
                  >
                    Display name
                  </label>

                  <div className="relative">
                    <UserRound
                      size={17}
                      className="absolute left-3 top-[25px] text-[#a8a29e]"
                    />

                    <input
                      id="display-name"
                      name="name"
                      type="text"
                      value={profile.name}
                      onChange={handleProfileChange}
                      className={`${inputClass} pl-10`}
                      placeholder="Enter your name"
                      autoComplete="name"
                      required
                    />
                  </div>
                </div>

                {/* EMAIL ADDRESS */}

                <div>
                  <label
                    htmlFor="email"
                    className={labelClass}
                  >
                    Email address
                  </label>

                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-3 top-[25px] text-[#a8a29e]"
                    />

                    <input
                      id="email"
                      type="email"
                      value={profile.email}
                      readOnly
                      className={`${inputClass} cursor-not-allowed bg-[#faf9f8] pl-10 text-[#8c8580]`}
                    />
                  </div>

                  <p className="mt-2 text-xs text-[#96908a]">
                    Email is your sign-in and can't be changed here.
                  </p>
                </div>

                {/* PHONE NUMBER */}

                <div>
                  <label
                    htmlFor="phone"
                    className={labelClass}
                  >
                    Phone number
                  </label>

                  <div className="relative">
                    <Phone
                      size={17}
                      className="absolute left-3 top-[25px] text-[#a8a29e]"
                    />

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={profile.phone}
                      onChange={handleProfileChange}
                      className={`${inputClass} pl-10`}
                      placeholder="Enter phone number"
                      autoComplete="tel"
                    />
                  </div>
                </div>

                {/* ROLE */}

                <div>
                  <label
                    htmlFor="role"
                    className={labelClass}
                  >
                    Role
                  </label>

                  <input
                    id="role"
                    value={profile.role}
                    readOnly
                    className={`${inputClass} cursor-not-allowed bg-[#faf9f8]`}
                  />
                </div>
              </div>

              {/* PROFILE FEEDBACK */}

              {message && (
                <p
                  role="status"
                  className="mt-5 rounded-xl bg-[#f5eef5] p-3 text-sm text-[#80547e]"
                >
                  {message}
                </p>
              )}

              {/* SAVE PROFILE BUTTON */}

              <div className="mt-7 flex justify-end border-t border-[#f0edea] pt-5">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#292524] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#44403c]"
                >
                  <Save size={16} />
                  Save changes
                </button>
              </div>
            </form>
          </section>

          {/* CHANGE PASSWORD */}

          <section className="rounded-2xl border border-[#ece8e4] bg-white p-5 shadow-sm sm:p-7">

            {/* SECTION HEADING */}

            <div className="mb-6 flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f0e7ef] text-[#91648f]">
                <LockKeyhole size={20} />
              </div>

              <div>
                <h2 className="text-lg font-semibold">
                  Change password
                </h2>

                <p className="mt-1 text-sm text-[#817a75]">
                  Use at least 8 characters.
                </p>
              </div>
            </div>

            <form onSubmit={updatePassword}>
              <div className="grid gap-5 md:grid-cols-2">

                {/* CURRENT PASSWORD */}

                <div className="md:col-span-2">
                  <label
                    htmlFor="current-password"
                    className={labelClass}
                  >
                    Current password
                  </label>

                  <input
                    id="current-password"
                    name="current"
                    type={showPasswords ? "text" : "password"}
                    autoComplete="current-password"
                    value={passwords.current}
                    onChange={handlePasswordChange}
                    className={inputClass}
                    placeholder="Enter current password"
                    required
                  />
                </div>

                {/* NEW PASSWORD */}

                <div>
                  <label
                    htmlFor="new-password"
                    className={labelClass}
                  >
                    New password
                  </label>

                  <input
                    id="new-password"
                    name="next"
                    type={showPasswords ? "text" : "password"}
                    autoComplete="new-password"
                    value={passwords.next}
                    onChange={handlePasswordChange}
                    className={inputClass}
                    placeholder="At least 8 characters"
                    minLength={8}
                    required
                  />
                </div>

                {/* CONFIRM PASSWORD */}

                <div>
                  <label
                    htmlFor="confirm-password"
                    className={labelClass}
                  >
                    Confirm new password
                  </label>

                  <input
                    id="confirm-password"
                    name="confirm"
                    type={showPasswords ? "text" : "password"}
                    autoComplete="new-password"
                    value={passwords.confirm}
                    onChange={handlePasswordChange}
                    className={inputClass}
                    placeholder="Re-enter new password"
                    minLength={8}
                    required
                  />
                </div>
              </div>

              {/* SHOW/HIDE PASSWORDS */}

              <button
                type="button"
                onClick={() =>
                  setShowPasswords((previous) => !previous)
                }
                className="mt-4 inline-flex items-center gap-2 text-sm text-[#716a64] hover:text-[#292524]"
              >
                {showPasswords ? (
                  <EyeOff size={16} />
                ) : (
                  <Eye size={16} />
                )}

                {showPasswords
                  ? "Hide passwords"
                  : "Show passwords"}
              </button>

              {/* PASSWORD FEEDBACK */}

              {passwordMessage && (
                <p
                  role="status"
                  className="mt-4 rounded-xl bg-[#f5eef5] p-3 text-sm text-[#80547e]"
                >
                  {passwordMessage}
                </p>
              )}

              {/* UPDATE PASSWORD BUTTON */}

              <div className="mt-7 flex justify-end border-t border-[#f0edea] pt-5">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#292524] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#44403c]"
                >
                  <LockKeyhole size={16} />
                  Update password
                </button>
              </div>
            </form>
          </section>

          {/* PAGE FOOTER */}

          <p className="mt-6 text-center text-xs text-[#a8a29e]">
            ATELIER · Victoria Island
          </p>

        </div>
      </main>
    </div>
  );
}
