import React, { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  fullWidth?: boolean;
  variant?: "default" | "category" | "primary";
}

export default function Button({
  children,
  fullWidth = true,
  variant = "default",
  className = "",
  ...props
}: ButtonProps) {
  const widthClass = fullWidth ? "w-full" : "";

  const baseClasses = "transition-all flex justify-center items-center gap-2";

  const variants = {
    default:
      "bg-neutral-900 hover:bg-neutral-800 text-neutral-200 hover:text-white py-4 rounded-xl font-medium",

    category:
      "px-6 py-3 rounded-3xl hover:bg-white/5 whitespace-nowrap text-white text-lg font-normal font-['Inter']",

    primary:
      "px-6 py-3 bg-primary-500 hover:bg-primary-600 rounded-lg outline-1 outline-offset-1 outline-primary-500 text-white",
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
