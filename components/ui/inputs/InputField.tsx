import React, { InputHTMLAttributes, ReactNode } from "react";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: ReactNode;
  trailingElement?: ReactNode;
  containerClassName?: string;
}

export default function InputField({
  label,
  icon,
  trailingElement,
  containerClassName = "",
  className = "",
  ...props
}: InputFieldProps) {
  return (
    <div
      className={`relative bg-neutral-900 rounded-xl flex flex-col justify-center px-4 py-2 h-16 border border-transparent focus-within:border-primary-500 transition-colors ${containerClassName}`}
    >
      <label className="text-[11px] text-gray-500 absolute top-2 left-4 font-medium">
        {label}
      </label>

      <div className="flex items-center gap-3 mt-3">
        {icon && <div className="shrink-0">{icon}</div>}

        <input
          className={`bg-transparent outline-none text-sm w-full text-gray-200 placeholder-transparent ${className}`}
          placeholder={label}
          {...props}
        />

        {trailingElement && (
          <div className="shrink-0 text-gray-500 hover:text-gray-300 transition-colors">
            {trailingElement}
          </div>
        )}
      </div>
    </div>
  );
}
