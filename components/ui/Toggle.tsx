"use client";

import React from "react";
import * as Switch from "@radix-ui/react-switch";

interface ToggleProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}

export function Toggle({
  checked,
  onCheckedChange,
  label,
  disabled = false,
}: ToggleProps) {
  const switchId = React.useId();

  return (
    <div className="flex items-center space-x-3 select-none">
      <Switch.Root
        id={switchId}
        checked={checked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        className={`w-9 h-5 rounded-full relative transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#2B6CB0] disabled:opacity-50 cursor-pointer ${
          checked ? "bg-[#2B6CB0]" : "bg-[#E8E8E5]"
        }`}
      >
        <Switch.Thumb
          className={`block w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-100 will-change-transform ${
            checked ? "translate-x-[18px]" : "translate-x-0.5"
          }`}
        />
      </Switch.Root>
      {label && (
        <label
          htmlFor={switchId}
          className={`text-sm font-medium cursor-pointer ${
            disabled ? "text-[#9B9B9B] pointer-events-none" : "text-[#1A1A1A]"
          }`}
        >
          {label}
        </label>
      )}
    </div>
  );
}
