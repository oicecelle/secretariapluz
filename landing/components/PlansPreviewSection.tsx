"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight, Sparkles, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";

export function PlansPreviewSection() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  const plans = [
    {
      name: "Starter",
      desc: "Perfeito para profissionais individuais e consultórios no início.",
      priceMonthly: 149,
      priceYearly: 119, // ~20% desc
      checkoutUrl: "https://checkout.ticto.app/OB52C3D66",
      features: [
        "1 Profissional / Agenda ativa",
        "Integração WhatsApp (1 número)",
        "Agenda inteligente básica",
        "Prontuário eletrônico simples",
        "Controle financeiro básico",
        "Suporte em horário comercial via E-mail",
      ],
      badge: null,
      recommended: false,
    },
    {
      name: "Pro",
      desc: "Ideal para clínicas em crescimento que precisam otimizar a recepção e comercial.",
      priceMonthly: 249,
      priceYearly: 199, // ~20% desc
      checkoutUrl: "https://checkout.ticto.app/O8CFC5574",
      features: [
        "Até 5 Profissionais / Agendas",
        "WhatsApp Multi-Agente (5 atendentes)",
        "CRM Comercial e Funil de Leads",
        "PluzDocs (50 assinaturas digitais/mês)",
        "PluzSite (Site da clínica + agendamento)",
        "Cálculo automático de comissão",
        "Suporte prioritário via WhatsApp",
      ],
      badge: "Mais Popular",
      recommended: true,
    },
    {
      name: "Ultra",
      desc: "Para clínicas consolidadas que querem automação completa e Inteligência Artificial.",
      priceMonthly: 399,
      priceYearly: 319, // ~20% desc
      checkoutUrl: "https://checkout.ticto.app/O3BE3401E",
      features: [
        "Profissionais e Agendas ilimitados",
        "PluzIA (Secretária IA 24h inclusa)",
        "WhatsApp Multi-Agente ilimitado",
        "PluzDocs (Assinaturas ilimitadas)",
        "PluzNotas (Emissão de Notas Fiscais)",
        "Campanhas de disparos em massa",
        "Gerente de conta e treinamento de equipe",
      ],
      badge: "Completo",
      recommended: false,
    },
  ];

  return (
    <section id="planos" className="bg-white py-20 md:py-28 relative border-t border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Cabeçalho */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/5 px-3 py-1 rounded-full border border-accent/10">
            Preços Transparentes
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#1A1A1A]">
            Escolha o plano ideal para a sua clínica
          </h2>
          <p className="text-sm text-text-muted max-w-xl mx-auto leading-relaxed">
            Sem taxas de adesão, sem multas e sem contratos de fidelidade. Cancele quando quiser.
          </p>
        </div>

        {/* Toggle Mensal/Anual */}
        <div className="flex justify-center items-center space-x-4 mb-16 select-none">
          <span className={`text-xs font-semibold ${billingCycle === "monthly" ? "text-[#1A1A1A]" : "text-text-muted"}`}>
            Mensal
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
            className="w-12 h-6 bg-[#E5E7EB] hover:bg-[#D1D5DB] rounded-full p-1 transition-colors duration-200 focus:outline-none flex items-center cursor-pointer"
          >
            <div
              className={`w-4 h-4 bg-primary rounded-full transition-transform duration-200 ${
                billingCycle === "yearly" ? "translate-x-6 bg-accent" : ""
              }`}
            />
          </button>
          <span className={`text-xs font-semibold flex items-center space-x-1.5 ${billingCycle === "yearly" ? "text-[#1A1A1A]" : "text-text-muted"}`}>
            <span>Anual</span>
            <span className="bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/25 text-[8px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              20% desconto
            </span>
          </span>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => {
            const price = billingCycle === "monthly" ? plan.priceMonthly : plan.priceYearly;
            return (
              <div
                key={idx}
                className={`border rounded-[16px] p-8 flex flex-col justify-between relative transition-all duration-300 ${
                  plan.recommended
                    ? "border-accent bg-[#1A1A2E] text-white shadow-lg lg:scale-[1.03]"
                    : "border-[#E5E7EB] bg-white text-[#1A1A1A] hover:border-[#D1D5DB] shadow-xs"
                }`}
              >
                {/* Badge Superior */}
                {plan.badge && (
                  <span
                    className={`absolute -top-3 left-6 px-3 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border ${
                      plan.recommended
                        ? "bg-accent border-accent text-white"
                        : "bg-[#F8F8F6] border-[#E5E7EB] text-[#1A1A1A]"
                    }`}
                  >
                    {plan.badge}
                  </span>
                )}

                {/* Nome do Plano */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold tracking-tight">{plan.name}</h3>
                    <p className={`text-xs ${plan.recommended ? "text-white/70" : "text-text-muted"} leading-relaxed min-h-[40px]`}>
                      {plan.desc}
                    </p>
                  </div>

                  {/* Preço */}
                  <div className="py-4 border-y border-[#E5E7EB]/10 flex items-baseline">
                    <span className="text-xs font-semibold">R$</span>
                    <span className="text-4xl md:text-5xl font-extrabold tracking-tight px-1 font-mono">
                      {price}
                    </span>
                    <span className={`text-[10px] ${plan.recommended ? "text-white/60" : "text-text-muted"}`}>/mês</span>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3.5 pt-4 text-xs">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start space-x-2.5">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            plan.recommended ? "text-accent stroke-[3]" : "text-accent-2 stroke-[2.5]"
                          }`}
                        />
                        <span className={plan.recommended ? "text-white/90" : "text-[#4B5563]"}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Botão de Checkout */}
                <div className="pt-8">
                  <a
                    href={plan.checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3 px-4 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition-all duration-200 hover:scale-[1.02] ${
                      plan.recommended
                        ? "bg-accent hover:bg-accent/95 text-white shadow-[0_4px_15px_rgba(233,69,96,0.3)]"
                        : "bg-primary hover:bg-primary/95 text-white shadow-xs"
                    }`}
                  >
                    <span>Contratar {plan.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <p className={`text-[9px] text-center mt-2.5 ${plan.recommended ? "text-white/40" : "text-text-muted"}`}>
                    Pagamento seguro via Ticto • Cancelamento instantâneo
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Link para Tabela Completa */}
        <div className="text-center mt-12">
          <Link
            href="/planos"
            className="inline-flex items-center text-xs font-bold text-[#0F3460] hover:text-accent transition-colors space-x-1"
          >
            <span>Ver tabela comparativa completa de recursos</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
