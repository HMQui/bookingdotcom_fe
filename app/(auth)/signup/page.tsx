"use client";

import { FormEvent, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api/auth";
import LetterIcon from "@/components/icons/message_conservation/LetterIcon";
import LockIcon from "@/components/icons/sercurity/LockIcon";
import EyeIcon from "@/components/icons/sercurity/EyeIcon";
import EyeCloseIcon from "@/components/icons/sercurity/EyeCloseIcon";
import UserRoundedIcon from "@/components/icons/users/UserRoundedIcon";
import PhoneRoundedIcon from "@/components/icons/call/PhoneRoundedIcon";
import InputField from "@/components/ui/inputs/InputField";
import Button from "@/components/ui/buttons/Button";
import { validateRegistrationForm } from "@/common/validate";

export default function SignUpPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);
  const [helperText, setHelperText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    password: "",
    repeatPassword: "",
  });

  const handleFieldChange =
    (field: keyof typeof form) =>
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = event.target.value;
      setForm((prev) => ({ ...prev, [field]: value }));
      if (helperText) setHelperText("");
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHelperText("");

    const validationError = validateRegistrationForm(form);
    if (validationError) {
      setHelperText(validationError);
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await authApi.initiateRegistration({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phoneNumber: form.phoneNumber.trim(),
        password: form.password,
      });

      const token = response?.data?.token ?? response?.token;

      if (response?.success && token) {
        router.push(`/verify-email?token=${encodeURIComponent(token)}`);
        return;
      }

      setHelperText(
        response?.message || "Registration failed. Please try again.",
      );
    } catch (error) {
      const message = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message || error.message
        : "Registration failed. Please try again.";

      setHelperText(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col items-center relative overflow-hidden font-sans">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-96 bg-primary-900/20 blur-3xl rounded-full pointer-events-none"></div>

      <div className="mt-20 z-10 text-center flex flex-col items-center">
        <h1
          className="text-5xl text-white mb-3"
          style={{ fontFamily: "'Dancing Script', cursive" }}
        >
          BookingDotCom
        </h1>
        <p className="text-gray-400 text-sm">
          Please enter your details to sign up
        </p>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit}
        className="w-full max-w-sm mt-10 z-10 flex flex-col gap-5 px-6 pb-10"
      >
        <InputField
          label="Full Name"
          type="text"
          value={form.fullName}
          onChange={handleFieldChange("fullName")}
          icon={<UserRoundedIcon color="white" height="15" width="15" />}
          required
        />

        <InputField
          label="Email"
          type="email"
          value={form.email}
          onChange={handleFieldChange("email")}
          icon={<LetterIcon color="white" height="15" width="15" />}
          required
        />

        <InputField
          label="Phone Number"
          type="tel"
          value={form.phoneNumber}
          onChange={handleFieldChange("phoneNumber")}
          icon={<PhoneRoundedIcon color="white" height="15" width="15" />}
          required
        />

        <InputField
          label="Password"
          type={showPassword ? "text" : "password"}
          value={form.password}
          onChange={handleFieldChange("password")}
          icon={<LockIcon color="white" height="15" width="15" />}
          required
          trailingElement={
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="flex items-center justify-center"
            >
              {showPassword ? <EyeIcon /> : <EyeCloseIcon />}
            </button>
          }
        />

        <InputField
          label="Repeat Password"
          type={showRepeatPassword ? "text" : "password"}
          value={form.repeatPassword}
          onChange={handleFieldChange("repeatPassword")}
          icon={<LockIcon color="white" height="15" width="15" />}
          required
          trailingElement={
            <button
              type="button"
              onClick={() => setShowRepeatPassword((value) => !value)}
              className="flex items-center justify-center"
            >
              {showRepeatPassword ? <EyeIcon /> : <EyeCloseIcon />}
            </button>
          }
        />

        {helperText && (
          <p className="text-sm text-red-400 -mt-2">{helperText}</p>
        )}

        <Button
          type="submit"
          className="mt-4 hover:bg-primary-300 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Signing up..." : "Sign up"}
        </Button>

        <div className="text-center text-xs text-gray-500 mt-2">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-primary-500 hover:text-primary-400 font-medium ml-1"
          >
            Log in
          </Link>
        </div>
      </form>
    </div>
  );
}
