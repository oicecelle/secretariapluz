import React, { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className = "", id, ...props }, ref) => {
    const inputId = id || React.useId();

    return (
      <div className="flex flex-col space-y-1.5 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-[#6B6B6B]"
          >
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {icon && (
            <div className="absolute left-3 text-[#9B9B9B] pointer-events-none select-none">
              {icon}
            </div>
          )}
          <input
            id={inputId}
            ref={ref}
            className={`w-full text-sm text-[#1A1A1A] bg-white border rounded-[6px] px-3 py-2 outline-none transition-all placeholder:text-[#9B9B9B] focus:ring-1 focus:ring-[#2B6CB0] focus:border-[#2B6CB0] disabled:bg-[#F7F7F5] disabled:text-[#6B6B6B] ${
              icon ? "pl-9" : ""
            } ${
              error
                ? "border-[#DC2626] focus:ring-[#DC2626] focus:border-[#DC2626]"
                : "border-[#E8E8E5]"
            } ${className}`}
            {...props}
          />
        </div>
        {error && (
          <span className="text-xs text-[#DC2626] font-medium leading-none animate-in fade-in duration-150">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
