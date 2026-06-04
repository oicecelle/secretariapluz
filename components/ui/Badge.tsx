import React from "react";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "danger" | "info" | "neutral";
  withDot?: boolean;
}

export function Badge({
  children,
  variant = "default",
  withDot = false,
  className = "",
  ...props
}: BadgeProps) {
  // Cores de tags estilo Notion (suaves, sem excessos de saturação)
  const variants = {
    default: "bg-[#2B6CB0]/10 text-[#2B6CB0] border-[#2B6CB0]/20",
    success: "bg-[#16A34A]/10 text-[#16A34A] border-[#16A34A]/20",
    warning: "bg-[#D97706]/10 text-[#D97706] border-[#D97706]/20",
    danger: "bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/20",
    info: "bg-[#2563EB]/10 text-[#2563EB] border-[#2563EB]/20",
    neutral: "bg-[#F1F1EF] text-[#6B6B6B] border-[#E8E8E5]",
  };

  const dotColors = {
    default: "bg-[#2B6CB0]",
    success: "bg-[#16A34A]",
    warning: "bg-[#D97706]",
    danger: "bg-[#DC2626]",
    info: "bg-[#2563EB]",
    neutral: "bg-[#6B6B6B]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 border text-xs font-semibold rounded-[4px] select-none ${variants[variant]} ${className}`}
      {...props}
    >
      {withDot && (
        <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]} flex-shrink-0`} />
      )}
      {children}
    </span>
  );
}
