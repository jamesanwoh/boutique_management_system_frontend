
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import AuthLayout from "@/components/AuthLayout";

export default function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const inputClass =
    "w-full rounded-lg border border-[#e5e2df] bg-white px-4 py-3 text-sm text-[#171717] outline-none transition placeholder:text-[#aaa39e] focus:border-[#b27bb1] focus:ring-2 focus:ring-[#b27bb1]/15";

  const errorClass = "mt-1.5 text-xs text-red-600";

  function validateForm() {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Please enter your password.";
    }

    return newErrors;
  }

  
async function handleSubmit(event) {
  event.preventDefault();
  setMessage("");

  const validationErrors = validateForm();
  setErrors(validationErrors);

  if (Object.keys(validationErrors).length > 0) return;

  setIsLoading(true);

  try {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email.trim(),
        password,
      }),
    });

    const text = await response.text();

    let result;

    try {
      result = JSON.parse(text);
    } catch {
      console.error("Invalid server response:", text);
      setMessage("The server returned an invalid response.");
      return;
    }

    if (!response.ok) {
      setMessage(result.message || "Login failed. Please try again.");
      return;
    }

    setMessage("Login successful! Redirecting...");

    window.location.replace("/");
  } catch (error) {
    console.error("Login error:", error);
    setMessage("Unable to connect to the server. Please try again.");
  } finally {
    setIsLoading(false);
  }
}


  function handleGoogleLogin() {
    setMessage("Google sign-in has not been connected yet.");
    setErrors({});
  }

  return (
    <AuthLayout mode="login">
      <div className="w-full">
        <div className="mb-8">
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#ae79ad]">
            WELCOME BACK
          </p>

          <h1 className="text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl">
            Sign in to Atelier
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#77716e]">
            Enter your details to access your boutique dashboard.
          </p>
        </div>

        {/* Google button */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="flex w-full items-center justify-center gap-3 rounded-lg border border-[#e5e2df] bg-white px-4 py-3 text-sm font-medium text-[#292524] transition hover:bg-[#f8f6f4]"
        >
          <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" />
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.73 7.18l7.28 5.65c4.25-3.92 7.49-9.71 7.49-17.3Z" />
            <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19Z" />
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.79l-7.28-5.65c-2.02 1.36-4.6 2.17-8.63 2.17-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
          </svg>

          Continue with Google
        </button>

        <div className="my-6 flex items-center gap-4">
          <div className="h-px flex-1 bg-[#e5e2df]" />
          <span className="text-xs text-[#9b9591]">
            OR CONTINUE WITH EMAIL
          </span>
          <div className="h-px flex-1 bg-[#e5e2df]" />
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Email */}
          <div>
            <label
              htmlFor="login-email"
              className="mb-2 block text-sm font-medium text-[#292524]"
            >
              Email address
            </label>

            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((previous) => ({ ...previous, email: "" }));
                setMessage("");
              }}
              placeholder="you@example.com"
              className={inputClass}
              aria-invalid={!!errors.email}
            />

            {errors.email && (
              <p className={errorClass}>{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="mb-2 flex items-center justify-between gap-3">
              <label
                htmlFor="login-password"
                className="text-sm font-medium text-[#292524]"
              >
                Password
              </label>

              <Link
                href="/forgot-password"
                className="text-xs font-medium text-[#ae79ad] hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrors((previous) => ({
                    ...previous,
                    password: "",
                  }));
                  setMessage("");
                }}
                placeholder="Enter your password"
                className={`${inputClass} pr-12`}
                aria-invalid={!!errors.password}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8b8580]"
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>

            {errors.password && (
              <p className={errorClass}>{errors.password}</p>
            )}
          </div>

          {/* Message */}
          {message && (
            <p
              role="status"
              className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700"
            >
              {message}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg bg-[#171717] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#303030] disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-[#b27bb1] focus:ring-offset-2"
          >
            {isLoading ? "Signing in..." : "Sign in to your account"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-[#77716e]">
          New to Atelier?{" "}
          <Link
            href="/signup"
            className="font-semibold text-[#ae79ad] hover:underline"
          >
            Register your boutique
          </Link>
        </p>

        <p className="mt-8 text-center text-xs leading-5 text-[#a29b96]">
          By continuing, you agree to Atelier's{" "}
          <Link href="/terms" className="underline hover:text-[#171717]">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline hover:text-[#171717]">
            Privacy Policy
          </Link>.
        </p>
      </div>
    </AuthLayout>
  );
}
