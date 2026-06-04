import React from "react";

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function PageContainer({
  children,
  className = "",
}: PageContainerProps) {
  // Notion - fundo cinza sutil (#F7F7F5), muito espaço em branco, flexível
  return (
    <main className={`flex-1 overflow-y-auto bg-[#F7F7F5] p-6 md:p-8 ${className}`}>
      <div className="max-w-7xl mx-auto w-full h-full animate-in fade-in duration-200">
        {children}
      </div>
    </main>
  );
}
