"use client";

import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { PageContainer } from "@/components/layout/PageContainer";
import { useClinic } from "@/hooks/useClinic";
import { Zap } from "lucide-react";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoading, user } = useClinic();

  if (isLoading) {
    return (
      <div className="h-screen w-screen bg-[#FBFBFA] flex flex-col items-center justify-center select-none font-sans">
        <div className="flex flex-col items-center space-y-4 animate-pulse">
          <Zap className="w-8 h-8 text-[#2B6CB0] fill-[#2B6CB0]/15" />
          <span className="text-sm font-semibold tracking-wider text-[#6B6B6B]">
            Carregando Secretária Pluz...
          </span>
        </div>
      </div>
    );
  }

  // Se a sessão terminou ou o usuário não está logado,
  // o middleware redirecionará para /login, mas renderizamos vazio para evitar flashes
  if (!user) {
    return null;
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white font-sans antialiased text-[#1A1A1A]">
      {/* Menu Lateral Notion */}
      <Sidebar />
      
      {/* Área Direita de Conteúdo */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Cabeçalho */}
        <Header />
        
        {/* Visualização de Páginas Internas */}
        <PageContainer>{children}</PageContainer>
      </div>
    </div>
  );
}
