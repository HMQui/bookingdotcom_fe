"use client";

import React, { useEffect, useMemo, useState } from "react";

interface CountdownTimerProps {
  targetTime: string;
  className?: string;
  onExpire?: () => void;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const calculateTimeLeft = (targetTime: string): TimeLeft | null => {
  const difference = new Date(targetTime).getTime() - Date.now();

  if (difference <= 0) {
    return null;
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
};

export const CountdownTimer = ({
  targetTime,
  className = "",
  onExpire,
}: CountdownTimerProps) => {
  const initialTimeLeft = useMemo(
    () => calculateTimeLeft(targetTime),
    [targetTime],
  );

  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(initialTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = calculateTimeLeft(targetTime);

      setTimeLeft(remaining);

      if (!remaining) {
        clearInterval(timer);
        onExpire?.();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetTime, onExpire]);

  if (!timeLeft) {
    return null;
  }

  return (
    <div className={`font-mono flex gap-2 ${className}`}>
      <span>{timeLeft.days}d</span>:<span>{timeLeft.hours}h</span>:
      <span>{timeLeft.minutes}m</span>:<span>{timeLeft.seconds}s</span>
    </div>
  );
};
