"use client";

import React, { FormEvent, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api/auth";
import LetterIcon from "@/components/icons/message_conservation/LetterIcon";
import LockIcon from "@/components/icons/sercurity/LockIcon";
import EyeIcon from "@/components/icons/sercurity/EyeIcon";
import EyeCloseIcon from "@/components/icons/sercurity/EyeCloseIcon";
import InputField from "@/components/ui/inputs/InputField";
import Button from "@/components/ui/buttons/Button";
import { useAuthStore } from "@/stores/useAuthStore";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [helperText, setHelperText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHelperText("");

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      setHelperText("Please enter your email");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setHelperText("Please enter a valid email");
      return;
    }

    if (password.length < 6) {
      setHelperText("Password must be at least 6 characters");
      return;
    }

    try {
      setIsSubmitting(true);
      const data = await authApi.login({ email: trimmedEmail, password });
      setAuth(data.data.user);
      router.push("/");
    } catch (error) {
      const message = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message || error.message
        : "Login failed. Please try again.";

      setHelperText(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col items-center relative overflow-hidden font-sans">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-96 bg-primary-900/20 blur-3xl rounded-full pointer-events-none"></div>

      <div className="mt-32 z-10 text-center flex flex-col items-center">
        <h1
          className="text-5xl text-white mb-3"
          style={{ fontFamily: "'Dancing Script', cursive" }}
        >
          BookingDotCom
        </h1>
        <p className="text-gray-400 text-sm">
          Please enter your email to login
        </p>
      </div>

      <form
        noValidate
        onSubmit={handleSubmit}
        className="w-full max-w-sm mt-10 z-10 flex flex-col gap-5 px-6"
      >
        <InputField
          label="Email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (helperText) setHelperText("");
          }}
          icon={<LetterIcon color="white" />}
        />

        <InputField
          label="Password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            if (helperText) setHelperText("");
          }}
          icon={<LockIcon color="white" />}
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

        {helperText && (
          <p className="text-sm text-red-400 -mt-2">{helperText}</p>
        )}

        <Button
          type="submit"
          className="mt-4 hover:bg-primary-300 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Logging in..." : "Log in"}
        </Button>

        <div className="text-center text-xs text-gray-500 mt-2">
          New to BookingDotCom?{" "}
          <Link
            href="/signup"
            className="text-primary-500 hover:text-primary-400 font-medium ml-1"
          >
            Create account
          </Link>
        </div>
      </form>
    </div>
  );
}
