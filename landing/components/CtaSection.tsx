"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, MessageCircle } from "lucide-react";
import { LINKS } from "@/lib/constants";

export function CtaSection() {
  return (
    <section className="bg-[#1A1A2E] text-white py-20 md:py-28 relative overflow-hidden">
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 grid-pattern-dark opacity-30 pointer-events-none" />

      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/20 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center space-y-8">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-xs font-semibold text-[#E94560] shadow-sm mx-auto">
          <Sparkles className="w-3.5 h-3.5 fill-accent/20" />
          <span>Faça o teste prático</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight max-w-3xl mx-auto leading-tight">
          Simplifique o atendimento e multiplique os agendamentos da sua clínica
        </h2>

        <p className="text-sm md:text-base text-white/80 max-w-xl mx-auto leading-relaxed font-medium">
          Crie sua conta em 2 minutos e experimente gratuitamente por 7 dias. Não pedimos cartão de crédito e a configuração inicial leva menos de 5 minutos.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Link
            href={LINKS.signup}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-accent hover:bg-accent/95 text-white font-bold px-8 py-4 rounded-lg flex items-center justify-center space-x-2 shadow-[0_4px_20px_rgba(233,69,96,0.45)] hover:scale-[1.02] transition-all"
          >
            <span>Começar Teste Grátis</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={LINKS.whatsapp_sales}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-lg flex items-center justify-center space-x-2 transition-all"
          >
            <MessageCircle className="w-4.5 h-4.5 text-emerald-400 fill-emerald-400/20" />
            <span>Falar com um Consultor</span>
          </a>
        </div>

        <div className="text-[10px] text-white/50 font-medium">
          Dúvidas? Entre em contato pelo e-mail <span className="text-white font-semibold">suporte@secretariapluz.com.br</span>
        </div>
      </div>
    </section>
  );
}
