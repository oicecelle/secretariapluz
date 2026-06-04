import React from "react";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent" | "success" | "info";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  className = "",
  ...props
}: BadgeProps) {
  const variants = {
    default: "bg-primary/5 text-primary border-primary/10",
    accent: "bg-accent/10 text-accent border-accent/20",
    success: "bg-success-green/10 text-success-green border-success-green/20",
    info: "bg-accent-2/10 text-[#0F3460] border-accent-2/20",
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full border text-[10px] font-semibold uppercase tracking-wider select-none ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
