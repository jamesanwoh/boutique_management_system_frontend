
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [apiError, setApiError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function validateForm() {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Please enter your name.";
    } else if (name.trim().length < 2) {
      newErrors.name = "Name must contain at least 2 characters.";
    }

    if (!email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Please create a password.";
    } else if (password.length < 8) {
      newErrors.password = "Password must contain at least 8 characters.";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Your passwords do not match.";
    }

    if (!acceptedTerms) {
      newErrors.terms = "You must accept the Terms of Service and Privacy Policy.";
    }

    return newErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setSuccess("");
    setApiError("");

    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            password,
            password_confirmation: confirmPassword,
          }),
        }
      );

      const router = useRouter();
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        const backendErrors = result.errors || {};
        const fieldErrors = {};

        if (backendErrors.name) {
          fieldErrors.name = backendErrors.name[0];
        }

        if (backendErrors.email) {
          fieldErrors.email = backendErrors.email[0];
        }

        if (backendErrors.password) {
          fieldErrors.password = backendErrors.password[0];
        }

        if (backendErrors.password_confirmation) {
          fieldErrors.confirmPassword =
            backendErrors.password_confirmation[0];
        }

        setErrors((previous) => ({
          ...previous,
          ...fieldErrors,
        }));

        setApiError(
          result.message || "Registration failed. Please check your details."
        );

        return;
      }

    if (response.ok) {
      setSuccess("Registration successful!");

      router.push("/");
router.refresh();
    }

      setSuccess(
        result.message || "Your account has been created successfully!"
      );

      setErrors({});
    } catch (error) {
      console.error("Registration error:", error);

      setApiError(
        "Unable to connect to the server. Please check your internet connection and try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleChange(field, value, setter) {
    setter(value);

    setErrors((previous) => ({
      ...previous,
      [field]: "",
      ...(field === "password" ? { confirmPassword: "" } : {}),
    }));

    setSuccess("");
    setApiError("");
  }

  const inputClass =
    "w-full rounded-lg border border-[#e5e2df] bg-white px-4 py-3 text-sm text-[#171717] outline-none transition placeholder:text-[#aaa39e] focus:border-[#b27bb1] focus:ring-2 focus:ring-[#b27bb1]/15";

  const errorClass = "mt-1.5 text-xs text-red-600";

  

  return (
    <AuthLayout mode="signup">
      <div className="w-full">
        <div className="mb-7">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#ae79ad]">
            GET STARTED
          </p>

          <h1 className="text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl">
            Create your account
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#77716e]">
            Set up your boutique workspace in just a few steps.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">

          {/* Name */}
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-[#292524]">
              Name
            </label>

            <input
              id="name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => handleChange("name", e.target.value, setName)}
              placeholder="Enter your name"
              className={inputClass}
              aria-invalid={!!errors.name}
            />

            {errors.name && <p className={errorClass}>{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="signup-email" className="mb-2 block text-sm font-medium text-[#292524]">
              Email address
            </label>

            <input
              id="signup-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => handleChange("email", e.target.value, setEmail)}
              placeholder="you@example.com"
              className={inputClass}
              aria-invalid={!!errors.email}
            />

            {errors.email && <p className={errorClass}>{errors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="signup-password" className="mb-2 block text-sm font-medium text-[#292524]">
              Password
            </label>

            <div className="relative">
              <input
                id="signup-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={password}
                onChange={(e) => handleChange("password", e.target.value, setPassword)}
                placeholder="At least 8 characters"
                className={`${inputClass} pr-12`}
                aria-invalid={!!errors.password}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8b8580]"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            {errors.password && <p className={errorClass}>{errors.password}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirmPassword" className="mb-2 block text-sm font-medium text-[#292524]">
              Confirm password
            </label>

            <div className="relative">
              <input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => handleChange("confirmPassword", e.target.value, setConfirmPassword)}
                placeholder="Enter your password again"
                className={`${inputClass} pr-12`}
                aria-invalid={!!errors.confirmPassword}
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8b8580]"
              >
                {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>

            {errors.confirmPassword && (
              <p className={errorClass}>{errors.confirmPassword}</p>
            )}
          </div>

          {/* Terms */}
          <div>
            <label className="flex cursor-pointer items-start gap-3 pt-1 text-sm leading-6 text-[#77716e]">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => {
                  setAcceptedTerms(e.target.checked);
                  setErrors((previous) => ({ ...previous, terms: "" }));
                  setSuccess("");
                }}
                className="mt-1 h-4 w-4 shrink-0 accent-[#ae79ad]"
              />

              <span>
                I agree to the{" "}
                <Link href="/terms" className="font-medium text-[#ae79ad] hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="font-medium text-[#ae79ad] hover:underline">
                  Privacy Policy
                </Link>.
              </span>
            </label>

            {errors.terms && <p className={errorClass}>{errors.terms}</p>}
          </div>

          {/* API Error */}
          {apiError && (
            <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {apiError}
            </p>
          )}

          {/* Success */}
          {success && (
            <p role="status" className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              {success}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg bg-[#171717] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#303030] disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-[#b27bb1] focus:ring-offset-2"
          >
            {isLoading ? "Creating account..." : "Create boutique account"}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-[#77716e]">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-[#ae79ad] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
