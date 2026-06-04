"use client";

import React from "react";
import { Sparkles, CheckCircle2, Clock, Smartphone, CalendarDays, Bot } from "lucide-react";
import { motion } from "framer-motion";

export function PluzIASection() {
  const features = [
    {
      title: "Disponível 24 horas por dia",
      desc: "Os leads não esperam até o horário comercial. A PluzIA atende e fecha agendamentos à noite e aos finais de semana.",
      icon: Clock,
    },
    {
      title: "Conversacional Realista",
      desc: "Treinada especificamente para o nicho de estética e saúde. Conversa de forma humanizada e fluida no WhatsApp.",
      icon: Bot,
    },
    {
      title: "Integração com a Agenda",
      desc: "Verifica em tempo real os horários disponíveis de cada médico/sala e reserva a vaga imediatamente, sem conflitos.",
      icon: CalendarDays,
    },
    {
      title: "Triagem & Qualificação",
      desc: "Pergunta as informações de triagem necessárias, valida formas de pagamento e direciona casos críticos para secretárias humanas.",
      icon: Smartphone,
    },
  ];

  return (
    <section className="bg-[#1A1A2E] text-white py-20 md:py-28 relative overflow-hidden">
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 grid-pattern-dark opacity-35 pointer-events-none" />

      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent-2/20 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/15 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Esquerda: Informações da IA */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-xs font-semibold text-[#E94560] shadow-sm">
              <Sparkles className="w-3.5 h-3.5 fill-accent/20" />
              <span>Secretária Virtual com Inteligência Artificial</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-[1.15] tracking-tight">
              A recepção que nunca dorme: <br /> Conheça a <span className="text-accent">PluzIA</span>
            </h2>
            <p className="text-sm md:text-base text-white/80 leading-relaxed max-w-xl">
              Nossa assistente de inteligência artificial atende os pacientes interessados, tira dúvidas sobre procedimentos, quebra objeções e finaliza o agendamento diretamente no seu WhatsApp, sincronizando com o painel em tempo real.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {features.map((feat, index) => {
                const Icon = feat.icon;
                return (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-[6px] bg-[#E94560]/10 border border-[#E94560]/20 flex items-center justify-center text-accent">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <h4 className="text-xs font-bold text-white">{feat.title}</h4>
                    </div>
                    <p className="text-[11px] text-white/60 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Direita: Simulador de WhatsApp */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm bg-[#16213E]/90 border border-white/10 rounded-[16px] shadow-2xl overflow-hidden relative backdrop-blur-md">
              {/* Topo do WhatsApp (Simulado) */}
              <div className="bg-[#0F3460] px-4 py-3 flex items-center space-x-3 text-white border-b border-white/5">
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-xs font-bold font-mono">
                  P
                </div>
                <div>
                  <h4 className="text-xs font-bold flex items-center space-x-1">
                    <span>Clínica Estética (PluzIA)</span>
                    <span className="bg-[#10B981] w-1.5 h-1.5 rounded-full inline-block animate-pulse" />
                  </h4>
                  <p className="text-[9px] text-white/60">Atendimento Virtual Automático</p>
                </div>
              </div>

              {/* Mensagens Simuladas */}
              <div className="p-4 space-y-4 text-[10px] min-h-[300px] flex flex-col justify-end bg-[#1A1A2E]/60 select-none">
                {/* Balão Paciente */}
                <div className="self-start max-w-[80%] space-y-0.5">
                  <p className="text-[8px] text-white/40 pl-1">Paciente • 20:32</p>
                  <div className="bg-white/10 border border-white/5 text-white p-2.5 rounded-[12px] rounded-tl-none leading-relaxed">
                    Boa noite! Vi o anúncio de vocês sobre criolipólise. Queria saber se dói e se tem vaga para este sábado?
                  </div>
                </div>

                {/* Balão PluzIA */}
                <div className="self-end max-w-[85%] space-y-0.5">
                  <p className="text-[8px] text-accent pl-1 text-right font-bold flex items-center justify-end gap-1">
                    <Bot className="w-2.5 h-2.5" />
                    <span>PluzIA • 20:32</span>
                  </p>
                  <div className="bg-accent/20 border border-accent/30 text-white p-2.5 rounded-[12px] rounded-tr-none leading-relaxed text-right">
                    Olá! A criolipólise é super segura e bem tolerada. Você sente apenas uma sensação de resfriamento e leve sucção no início, mas passa rápido! 😊
                    <br /><br />
                    Temos duas vagas neste sábado, 06/06: às <b>09:00</b> ou às <b>14:30</b> com a Dra. Beatriz. Qual desses horários fica melhor para você?
                  </div>
                </div>

                {/* Balão Paciente 2 */}
                <div className="self-start max-w-[80%] space-y-0.5">
                  <p className="text-[8px] text-white/40 pl-1">Paciente • 20:33</p>
                  <div className="bg-white/10 border border-white/5 text-white p-2.5 rounded-[12px] rounded-tl-none leading-relaxed">
                    Ah, ótimo! O de 09:00 fica perfeito pra mim.
                  </div>
                </div>

                {/* Balão PluzIA 2 */}
                <div className="self-end max-w-[85%] space-y-0.5">
                  <p className="text-[8px] text-accent pl-1 text-right font-bold flex items-center justify-end gap-1">
                    <Bot className="w-2.5 h-2.5" />
                    <span>PluzIA • 20:33</span>
                  </p>
                  <div className="bg-accent/25 border border-accent/45 text-white p-2.5 rounded-[12px] rounded-tr-none leading-relaxed text-right">
                    Reservado! 🎉 Para confirmar, digite seu <b>Nome Completo</b> e seu <b>CPF</b>.
                    <br />
                    Assim que enviar, sua vaga estará confirmada no sistema e eu te mando o link de localização da clínica!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
