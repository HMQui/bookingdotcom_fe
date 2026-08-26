"use client";
import React, { InputHTMLAttributes, useRef, useState } from "react";

interface VerificationInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "onChange"
> {
  length?: number;
  containerClassName?: string;
  onComplete?: (code: string) => void;
}

export default function VerificationInput({
  length = 6,
  containerClassName = "",
  className = "",
  onComplete,
  ...props
}: VerificationInputProps) {
  const [values, setValues] = useState<string[]>(Array(length).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>(
    Array(length).fill(null),
  );

  const handleChange = (index: number, value: string) => {
    // only digit
    if (!/^\d*$/.test(value)) return;

    const singleDigit = value.slice(-1);

    const newValues = [...values];
    newValues[index] = singleDigit;
    setValues(newValues);

    if (singleDigit && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    if (newValues.every((v) => v !== "") && onComplete) {
      onComplete(newValues.join(""));
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace") {
      if (!values[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      } else {
        const newValues = [...values];
        newValues[index] = "";
        setValues(newValues);
      }
    }
    else if (e.key === "Delete") {
      const newValues = [...values];
      newValues[index] = "";
      setValues(newValues);
    }
  };

  return (
    <div
      className={`flex justify-center items-center gap-3 w-full ${containerClassName}`}
    >
      {Array.from({ length }).map((_, idx) => (
        <input
          key={idx}
          ref={(el) => {
            inputRefs.current[idx] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={values[idx]}
          onChange={(e) => handleChange(idx, e.target.value)}
          onKeyDown={(e) => handleKeyDown(idx, e)}
          className={`w-14 h-14 p-0 bg-stone-900 rounded-lg text-white text-center text-xl font-bold outline-none border border-transparent focus:border-fuchsia-500 transition-colors hover:border-zinc-600 ${className}`}
          {...props}
        />
      ))}
    </div>
  );
}
