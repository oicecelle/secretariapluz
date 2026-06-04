"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageSquare, CheckCircle, Sparkles, Zap, MessageCircle } from "lucide-react";
import { LINKS } from "@/lib/constants";
import { Badge } from "@/components/ui/Badge";

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section className="relative bg-[#1A1A2E] text-white pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden min-h-screen flex flex-col justify-center">
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 grid-pattern-dark opacity-40 pointer-events-none" />

      {/* Decorative Glow elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/15 rounded-full filter blur-[100px] pointer-events-none animate-pulse duration-5000" />
      <div className="absolute bottom-10 left-1/4 w-80 h-80 bg-accent-2/20 rounded-full filter blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Lado Esquerdo: Conteúdo */}
          <motion.div
            className="lg:col-span-6 space-y-6 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge de Lançamento */}
            <motion.div variants={itemVariants} className="inline-block">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-xs font-semibold text-[#E94560] shadow-sm">
                <Sparkles className="w-3.5 h-3.5 fill-accent/20" />
                <span>PluzIA Integrada</span>
              </span>
            </motion.div>

            {/* Título Principal */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight"
            >
              A secretária inteligente para sua <span className="text-accent">clínica</span>
            </motion.h1>

            {/* Subtexto */}
            <motion.p
              variants={itemVariants}
              className="text-base md:text-lg text-white/80 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium"
            >
              Automatize agendamentos pelo WhatsApp, organize prontuários, controle o financeiro e gerencie leads. Tudo em uma plataforma minimalista, inspirada no Notion.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <Link
                href={LINKS.signup}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-accent hover:bg-accent/95 text-white font-bold px-7 py-3.5 rounded-lg flex items-center justify-center space-x-2 shadow-[0_4px_20px_rgba(233,69,96,0.3)] hover:scale-[1.02] transition-all"
              >
                <span>Experimentar Grátis</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={LINKS.whatsapp_sales}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 text-white font-semibold px-7 py-3.5 rounded-lg flex items-center justify-center space-x-2 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
                <span>Conversar com Consultor</span>
              </Link>
            </motion.div>

            {/* Pequenos bullets de proposta rápida */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-white/60 font-semibold pt-4"
            >
              <span className="flex items-center space-x-1">
                <CheckCircle className="w-3.5 h-3.5 text-accent" />
                <span>Sem cartão de crédito</span>
              </span>
              <span className="flex items-center space-x-1">
                <CheckCircle className="w-3.5 h-3.5 text-accent" />
                <span>Teste grátis por 7 dias</span>
              </span>
              <span className="flex items-center space-x-1">
                <CheckCircle className="w-3.5 h-3.5 text-accent" />
                <span>Configuração em 5 min</span>
              </span>
            </motion.div>
          </motion.div>

          {/* Lado Direito: Mockup 3D */}
          <motion.div
            className="lg:col-span-6 flex justify-center items-center perspective-3d"
            initial={{ opacity: 0, scale: 0.95, rotateY: 10 }}
            animate={{ opacity: 1, scale: 1, rotateY: -8 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as const, delay: 0.3 }}
          >
            <div className="relative w-full max-w-lg aspect-[16/10] bg-[#16213E]/80 border border-white/10 rounded-[12px] shadow-2xl p-2.5 overflow-hidden rotate-3d-left group backdrop-blur-md">
              {/* Header do Mockup (estilo janela Mac) */}
              <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-3">
                <div className="flex space-x-1.5 pl-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                </div>
                <div className="h-4 w-40 bg-white/5 rounded-md text-[9px] text-white/40 flex items-center justify-center font-mono">
                  app.secretariapluz.com.br
                </div>
                <div className="w-10" />
              </div>

              {/* Corpo do Mockup: Agenda de Clínica */}
              <div className="h-full flex flex-col space-y-3 pb-8 select-none">
                {/* Navbar Interna Mockup */}
                <div className="flex justify-between items-center text-[10px] text-white/70 px-1">
                  <div className="flex items-center space-x-2 font-bold">
                    <span className="w-4 h-4 rounded bg-accent flex items-center justify-center text-[8px] text-white">S</span>
                    <span>Secretária Pluz</span>
                  </div>
                  <div className="flex items-center space-x-1 bg-white/5 px-2 py-0.5 rounded border border-white/5 text-[9px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-white/60">Clínica Estética Pluz</span>
                  </div>
                </div>

                {/* Grid Agenda */}
                <div className="grid grid-cols-4 gap-2 flex-1 text-[8px]">
                  {/* Sidebar Mockup */}
                  <div className="bg-white/5 rounded-lg p-2 space-y-2 border border-white/5">
                    <div className="h-2 w-12 bg-white/20 rounded" />
                    <div className="space-y-1">
                      <div className="h-3.5 bg-accent/20 border-l-2 border-accent rounded px-1 flex items-center text-white/80 font-semibold">
                        Agenda
                      </div>
                      <div className="h-3.5 rounded px-1 flex items-center text-white/40 hover:bg-white/5 transition-colors">
                        Leads CRM
                      </div>
                      <div className="h-3.5 rounded px-1 flex items-center text-white/40 hover:bg-white/5 transition-colors">
                        Prontuários
                      </div>
                      <div className="h-3.5 rounded px-1 flex items-center text-white/40 hover:bg-white/5 transition-colors">
                        Financeiro
                      </div>
                    </div>
                  </div>

                  {/* Tabela de Horários Mockup */}
                  <div className="col-span-3 bg-white/5 rounded-lg p-2 border border-white/5 flex flex-col space-y-2">
                    <div className="flex justify-between items-center pb-1 border-b border-white/5">
                      <span className="font-bold text-[9px]">Agenda Diária — 04 Jun</span>
                      <span className="bg-white/10 px-1.5 py-0.5 rounded text-[8px] text-accent font-semibold">Hoje</span>
                    </div>

                    <div className="space-y-1.5 overflow-hidden flex-1">
                      {/* Evento 1 */}
                      <div className="bg-accent-2/30 border-l-2 border-accent-2 p-1.5 rounded flex justify-between items-center">
                        <div className="space-y-0.5">
                          <p className="font-bold text-white">09:00 - Mariana Costa</p>
                          <p className="text-white/60 text-[7px]">Preenchimento Labial • Dr. Ricardo</p>
                        </div>
                        <span className="bg-emerald-500/20 text-emerald-400 text-[6px] px-1 py-0.2 rounded font-bold uppercase">Confirmado</span>
                      </div>

                      {/* Evento 2 (Autocall/Agendado por IA) */}
                      <div className="bg-[#E94560]/10 border-l-2 border-[#E94560] p-1.5 rounded flex justify-between items-center relative overflow-hidden">
                        <div className="space-y-0.5">
                          <p className="font-bold text-white flex items-center space-x-1">
                            <span>10:30 - Roberta Alencar</span>
                            <span className="bg-[#E94560] text-white text-[5px] px-1 rounded-sm uppercase tracking-widest scale-[0.8]">PluzIA</span>
                          </p>
                          <p className="text-white/60 text-[7px]">Toxina Botulínica • Dra. Beatriz</p>
                        </div>
                        <span className="bg-[#E94560]/20 text-[#E94560] text-[6px] px-1 py-0.2 rounded font-bold uppercase">Via WhatsApp</span>
                      </div>

                      {/* Evento 3 */}
                      <div className="bg-white/5 border-l-2 border-white/20 p-1.5 rounded flex justify-between items-center opacity-60">
                        <div className="space-y-0.5">
                          <p className="font-bold text-white">12:00 - Carlos Mendes</p>
                          <p className="text-white/60 text-[7px]">Consulta de Retorno</p>
                        </div>
                        <span className="bg-white/10 text-white/55 text-[6px] px-1 py-0.2 rounded font-bold uppercase">Bloqueado</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Elemento flutuante de Notificação no Mockup */}
              <motion.div
                className="absolute bottom-4 right-4 bg-white text-[#1A1A1A] p-2.5 rounded-[8px] shadow-lg border border-[#E5E7EB] max-w-[180px] flex items-center space-x-2 text-[8px] pointer-events-none"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.5 }}
              >
                <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-white text-[8px] font-bold">
                  WA
                </div>
                <div>
                  <p className="font-bold text-[#E94560]">Nova Consulta Marcada!</p>
                  <p className="text-text-muted">Roberta Alencar via WhatsApp</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Faixa de Integrações */}
        <div className="mt-16 md:mt-24 pt-8 border-t border-white/5 text-center space-y-4">
          <p className="text-xs text-white/40 uppercase tracking-widest font-bold">
            Integrado nativamente com as melhores ferramentas e checkouts
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-50 grayscale hover:opacity-85 transition-opacity duration-300">
            <span className="text-sm font-bold tracking-wider text-white">WHATSAPP CLOUD</span>
            <span className="text-sm font-extrabold text-white">TICTO</span>
            <span className="text-sm font-semibold tracking-tight text-white">STRIPE</span>
            <span className="text-sm font-medium text-white">GOOGLE CALENDAR</span>
            <span className="text-sm font-bold text-white">SUPABASE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
