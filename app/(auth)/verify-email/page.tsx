"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import VerificationInput from "@/components/ui/inputs/VerificationInput";
import Button from "@/components/ui/buttons/Button";
import SuccessPopup from "@/components/ui/popups/SuccessPopup";
import { authApi } from "@/lib/api/auth";

const CODE_EXPIRY_SECONDS = 10 * 60;

export default function EmailVerificationPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [isCheckingSession, setIsCheckingSession] = useState(false);
  const [isValidSession, setIsValidSession] = useState(false);
  const [helperText, setHelperText] = useState("");
  const [otp, setOtp] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [timeLeft, setTimeLeft] = useState(CODE_EXPIRY_SECONDS);

  useEffect(() => {
    if (!token) {
      router.push("/");
      return;
    }

    let isMounted = true;

    const verifySession = async () => {
      try {
        setIsCheckingSession(true);
        setHelperText("");

        const response = await authApi.verifySession(token);

        if (!isMounted) return;

        if (response?.success) {
          setIsValidSession(true);
          return;
        }

        setIsValidSession(false);
        router.push("/");
      } catch (error) {
        if (!isMounted) return;

        const message = axios.isAxiosError<{ message?: string }>(error)
          ? error.response?.data?.message || error.message
          : "Verification session failed.";

        setIsValidSession(false);
        setHelperText(message);
        router.push("/");
      } finally {
        if (isMounted) {
          setIsCheckingSession(false);
        }
      }
    };

    verifySession();

    return () => {
      isMounted = false;
    };
  }, [router, token]);

  useEffect(() => {
    if (!isValidSession) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push("/");
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isValidSession, router]);

  const formattedTime = useMemo(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0",
    )}`;
  }, [timeLeft]);

  const handleConfirm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!token) {
      router.push("/");
      return;
    }

    if (!otp || otp.length !== 6) {
      setHelperText("Please enter the 6-digit verification code.");
      return;
    }

    try {
      setIsSubmitting(true);
      setHelperText("");

      const response = await authApi.verifyEmail({ token, otp });

      if (response?.success) {
        setShowSuccessPopup(true);
        return;
      }

      setHelperText(
        response?.message || "Verification failed. Please try again.",
      );
    } catch (error) {
      const message = axios.isAxiosError<{ message?: string }>(error)
        ? error.response?.data?.message || error.message
        : "Verification failed. Please try again.";

      setHelperText(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (!showSuccessPopup) return;

    const redirectTimer = setTimeout(() => {
      router.push("/login");
    }, 3000);

    return () => clearTimeout(redirectTimer);
  }, [router, showSuccessPopup]);

  if (!token) {
    return null;
  }

  if (isCheckingSession) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center px-6">
        <div className="text-center text-gray-300">
          <p className="text-lg">Verifying your session...</p>
        </div>
      </div>
    );
  }

  if (!isValidSession) {
    return null;
  }

  return (
    <>
      <SuccessPopup
        open={showSuccessPopup}
        title="Registration successful"
        message="Registration successful. Redirecting to login..."
        durationMs={3000}
        onClose={() => setShowSuccessPopup(false)}
      />

      <div className="min-h-screen bg-neutral-950 flex flex-col justify-center items-center relative overflow-hidden font-sans">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-96 bg-primary-900/20 blur-3xl rounded-full pointer-events-none"></div>

        <div className="w-full max-w-lg p-10 relative z-10 rounded-3xl flex flex-col justify-center items-center gap-12 overflow-hidden backdrop-blur-sm">
          <div className="w-full flex flex-col justify-start items-center gap-6">
            <div className="text-center">
              <h1
                className="text-5xl text-white mb-3"
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                BookingDotCom
              </h1>
            </div>
            <div className="w-full flex flex-col justify-center items-center gap-3">
              <h1 className="w-full text-center text-zinc-400 text-2xl font-medium font-['Inter']">
                Email Verification Code
              </h1>
              <p className="w-full text-center text-neutral-400 text-sm font-normal font-['Inter']">
                We&apos;ve sent a 6-digit confirmation code to your email
                address. Please enter the code in the box below to verify your
                account.
              </p>
              <div className="flex items-center justify-center gap-2 text-sm text-neutral-400">
                <span>Code expires in</span>
                <span className="font-semibold text-white">
                  {formattedTime}
                </span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleConfirm}
            className="w-full flex flex-col justify-start items-center gap-14"
          >
            <div className="w-full flex flex-col justify-center items-center gap-6">
              <VerificationInput
                length={6}
                onComplete={(value) => setOtp(value)}
              />

              {helperText && (
                <p className="text-sm text-red-400">{helperText}</p>
              )}
            </div>

            <Button
              type="submit"
              className="mt-4 hover:bg-primary-300 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Verifying..." : "Confirm"}
            </Button>
          </form>
        </div>
      </div>
    </>
  );
}
