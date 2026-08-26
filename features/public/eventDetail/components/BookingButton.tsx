"use client";

import React from "react";
import Button from "@/components/ui/buttons/Button";

export type BookingStatus = "WAITING" | "ON_SALE" | "ENDED";

interface BookingButtonProps {
  status: BookingStatus;
  onClick?: () => void;
}

export const BookingButton = ({ status, onClick }: BookingButtonProps) => {
  // Render button based on status
  if (status === "ENDED") {
    return (
      <Button
        variant="default"
        disabled
        className="opacity-50 cursor-not-allowed bg-neutral-800"
      >
        Sale Ended
      </Button>
    );
  }

  if (status === "WAITING") {
    return (
      <Button
        variant="default"
        onClick={onClick}
        className="opacity-90 hover:opacity-100"
      >
        View Layout Details
      </Button>
    );
  }

  return (
    <Button
      variant="primary"
      onClick={onClick}
      className="animate-pulse shadow-[0_0_15px_rgba(222,112,255,0.6)]"
    >
      🔥 Booking Now
    </Button>
  );
};
