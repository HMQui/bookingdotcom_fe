import React, { InputHTMLAttributes } from "react";

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  containerClassName?: string;
}

export default function Checkbox({
  label,
  containerClassName = "",
  className = "",
  ...props
}: CheckboxProps) {
  return (
    <label
      className={`flex items-center gap-2 cursor-pointer group ${containerClassName}`}
    >
      <div className="relative flex items-center justify-center">
        <input
          type="checkbox"
          className={`w-4 h-4 rounded bg-neutral-900 border border-gray-700 appearance-none checked:bg-primary-500 checked:border-primary-500 transition-colors cursor-pointer ${className}`}
          {...props}
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="10"
          height="10"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute pointer-events-none opacity-0 check-icon"
        >
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <style jsx>{`
          input:checked + svg {
            opacity: 1;
          }
        `}</style>
      </div>
      <span className="text-gray-400 group-hover:text-gray-300 transition-colors text-xs">
        {label}
      </span>
    </label>
  );
}
