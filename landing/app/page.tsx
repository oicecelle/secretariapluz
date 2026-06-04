import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { StatsSection } from "@/components/StatsSection";
import { ValuePropsSection } from "@/components/ValuePropsSection";
import { FeatureTabsSection } from "@/components/FeatureTabsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { AddonsSection } from "@/components/AddonsSection";
import { PluzIASection } from "@/components/PluzIASection";
import { PlansPreviewSection } from "@/components/PlansPreviewSection";
import { FaqSection } from "@/components/FaqSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Menu Global */}
      <Navbar />

      {/* Seção Principal / Hero */}
      <main className="flex-1">
        {/* Banner Hero */}
        <HeroSection />

        {/* Estatísticas e Métricas de Impacto */}
        <StatsSection />

        {/* Propostas de Valor Centradas na Clínica */}
        <ValuePropsSection />

        {/* Visão de Funcionalidades em Ação por Abas */}
        <FeatureTabsSection />

        {/* Depoimentos de Médicos e Gestores */}
        <TestimonialsSection />

        {/* Apresentação do Ecossistema Pluz (Addons) */}
        <AddonsSection />

        {/* Visão da Inteligência Artificial / Robô de WhatsApp */}
        <PluzIASection />

        {/* Prévia de Preços e Planos */}
        <PlansPreviewSection />

        {/* Perguntas Frequentes (FAQ) */}
        <FaqSection />

        {/* Banner Final de Conversão */}
        <CtaSection />
      </main>

      {/* Rodapé Legal e de Navegação */}
      <Footer />
    </div>
  );
}
