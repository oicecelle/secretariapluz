import React from "react";

interface AvatarProps {
  name: string;
  color?: string | null;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

export function Avatar({
  name,
  color,
  size = "md",
  className = "",
}: AvatarProps) {
  // Obter as iniciais (ex: "Marcelle Profissional" -> "MP")
  const getInitials = (fullName: string) => {
    const parts = fullName.trim().split(" ");
    if (parts.length === 0 || !parts[0]) return "?";
    
    const first = parts[0].charAt(0).toUpperCase();
    const last = parts.length > 1 ? parts[parts.length - 1].charAt(0).toUpperCase() : "";
    return `${first}${last}`;
  };

  const sizes = {
    xs: "w-6 h-6 text-[10px]",
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-12 h-12 text-base",
  };

  // Se não houver cor fornecida, gerar uma baseada no nome
  const getFallbackBgColor = (text: string) => {
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      hash = text.charCodeAt(i) + ((hash << 5) - hash);
    }
    // Paleta de cores pasteis/Notion
    const colors = [
      "#E2E8F0", // Slate
      "#FEE2E2", // Red
      "#FEF3C7", // Yellow
      "#D1FAE5", // Green
      "#DBEAFE", // Blue
      "#E0F2FE", // Light Blue
      "#F3E8FF", // Purple
      "#FCE7F3", // Pink
    ];
    const index = Math.abs(hash) % colors.length;
    return colors[index];
  };

  const initials = getInitials(name);
  const bgColor = color || getFallbackBgColor(name);

  // Paleta de cores de texto baseada no background pastel
  const getTextColor = (bg: string) => {
    // Para cores claras/pastéis, usa texto escuro do Notion
    return "#1A1A1A";
  };

  return (
    <div
      className={`rounded-full flex items-center justify-center font-bold tracking-wider select-none border border-[#E8E8E5] flex-shrink-0 ${sizes[size]} ${className}`}
      style={{ backgroundColor: bgColor, color: getTextColor(bgColor) }}
    >
      {initials}
    </div>
  );
}
