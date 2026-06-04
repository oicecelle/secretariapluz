"use client";

import React from "react";
import { MessageSquare, Calendar, FolderHeart, ShieldCheck, BarChart3, Users } from "lucide-react";

export function ValuePropsSection() {
  const props = [
    {
      title: "Atendimento WhatsApp Multi-Agente",
      desc: "Conecte seu WhatsApp comercial e permita que toda a recepção e comercial atendam simultaneamente pelo mesmo número.",
      icon: MessageSquare,
    },
    {
      title: "Agenda com Prevenção de Conflitos",
      desc: "Gestão inteligente de salas e equipamentos. Impeça marcações duplicadas do mesmo aparelho ou médico em salas diferentes.",
      icon: Calendar,
    },
    {
      title: "Prontuário e Fichas Digitais",
      desc: "Histórico completo do paciente, evolução com fotos de antes/depois, anamneses pré-prontas e receitas configuráveis.",
      icon: FolderHeart,
    },
    {
      title: "Assinatura Digital (PluzDocs)",
      desc: "Envie contratos, termos de consentimento e fichas para o paciente assinar digitalmente pelo WhatsApp antes do atendimento.",
      icon: ShieldCheck,
    },
    {
      title: "CRM e Funil Comercial Integrado",
      desc: "Não perca nenhum lead que vem do Instagram ou tráfego pago. Arraste os leads em colunas para acompanhar a conversão.",
      icon: Users,
    },
    {
      title: "Financeiro & Comissões de Profissionais",
      desc: "Controle fluxo de caixa, emita notas e calcule comissões automáticas para médicos e esteticistas baseados em vendas ou sessões.",
      icon: BarChart3,
    },
  ];

  return (
    <section className="bg-[#F8F8F6] py-20 md:py-28 relative">
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/5 px-3 py-1 rounded-full border border-accent/10">
            Tudo o que sua clínica precisa
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#1A1A1A]">
            Chega de sistemas complexos e planilhas desconectadas
          </h2>
          <p className="text-sm text-text-muted max-w-xl mx-auto leading-relaxed">
            Uma única plataforma que une gestão administrativa, prontuários clínicos, funil comercial e robô de agendamento WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {props.map((prop, idx) => {
            const Icon = prop.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-[#E5E7EB] rounded-[12px] p-6 space-y-4 shadow-sm hover:shadow-md transition-all hover:border-[#D1D5DB] group"
              >
                <div className="w-10 h-10 rounded-[8px] bg-[#1A1A2E]/5 border border-[#1A1A2E]/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-sm font-bold text-[#1A1A1A] group-hover:text-accent transition-colors duration-200">
                    {prop.title}
                  </h3>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {prop.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
