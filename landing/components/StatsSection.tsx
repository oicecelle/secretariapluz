"use client";

import React from "react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Calendar, Users, TrendingUp, Clock } from "lucide-react";

export function StatsSection() {
  const stats = [
    {
      value: 15400,
      suffix: "+",
      prefix: "",
      label: "Agendamentos automáticos",
      desc: "Consultas marcadas via WhatsApp sem intervenção humana.",
      icon: Calendar,
      color: "text-accent bg-accent/5 border-accent/10",
    },
    {
      value: 38,
      suffix: "%",
      prefix: "-",
      label: "Redução de faltas",
      desc: "Com confirmações automatizadas de consultas via WhatsApp.",
      icon: Users,
      color: "text-emerald-600 bg-emerald-500/5 border-emerald-500/10",
    },
    {
      value: 18,
      suffix: "h",
      prefix: "",
      label: "Economia de tempo semanal",
      desc: "Menos trabalho operacional para suas recepcionistas.",
      icon: Clock,
      color: "text-accent-2 bg-accent-2/5 border-accent-2/10",
    },
    {
      value: 27,
      suffix: "%",
      prefix: "+",
      label: "Aumento em conversões",
      desc: "Retomada ativa de leads e lembretes automáticos.",
      icon: TrendingUp,
      color: "text-primary bg-primary/5 border-primary/10",
    },
  ];

  return (
    <section className="bg-white py-16 md:py-24 border-y border-[#E5E7EB] relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-accent uppercase tracking-widest">Resultados Comprovados</h2>
          <p className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#1A1A1A]">
            O impacto real da Secretária Pluz no dia a dia das clínicas
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-[#F8F8F6] border border-[#E5E7EB] rounded-[12px] p-6 space-y-4 shadow-sm hover:shadow-md transition-all hover:border-[#D1D5DB]"
              >
                <div className={`w-10 h-10 rounded-[8px] border flex items-center justify-center ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#1A1A1A] flex items-baseline">
                    <AnimatedCounter
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      duration={1.8}
                    />
                  </div>
                  <h3 className="text-xs font-bold text-[#1A1A1A]">{stat.label}</h3>
                </div>
                <p className="text-xs text-text-muted leading-relaxed">
                  {stat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
