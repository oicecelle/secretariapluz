"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Check, X, ArrowRight, ShieldCheck, HeartPulse, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function PlanosPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  const plans = [
    {
      name: "Starter",
      desc: "Gestão essencial para o profissional individual.",
      priceMonthly: 149,
      priceYearly: 119,
      checkoutUrl: "https://checkout.ticto.app/OB52C3D66",
      color: "border-[#E5E7EB]",
      recommended: false,
    },
    {
      name: "Pro",
      desc: "Potencialize sua equipe e sua recepção.",
      priceMonthly: 249,
      priceYearly: 199,
      checkoutUrl: "https://checkout.ticto.app/O8CFC5574",
      color: "border-accent bg-[#1A1A2E] text-white",
      recommended: true,
    },
    {
      name: "Ultra",
      desc: "Automação total e Secretária IA 24 horas.",
      priceMonthly: 399,
      priceYearly: 319,
      checkoutUrl: "https://checkout.ticto.app/O3BE3401E",
      color: "border-[#E5E7EB]",
      recommended: false,
    },
  ];

  const featuresList = [
    {
      category: "Limites e Gerais",
      items: [
        { name: "Profissionais / Agendas ativas", starter: "1", pro: "Até 5", ultra: "Ilimitadas" },
        { name: "Número de WhatsApp conectado", starter: "1 número", pro: "1 número", ultra: "1 número (ou mais)" },
        { name: "Atendentes simultâneos no WhatsApp", starter: "1 atendente", pro: "5 atendentes", ultra: "Ilimitados" },
        { name: "Tráfego de mensagens", starter: "Ilimitado", pro: "Ilimitado", ultra: "Ilimitado" },
      ],
    },
    {
      category: "Gestão Clínica",
      items: [
        { name: "Agenda Inteligente", starter: true, pro: true, ultra: true },
        { name: "Grade médica com controle de salas", starter: true, pro: true, ultra: true },
        { name: "Prontuário Eletrônico (Padrão CFM)", starter: "Simples", pro: "Completo", ultra: "Completo" },
        { name: "Antes e Depois (Fotoevolução)", starter: false, pro: true, ultra: true },
        { name: "Controle Financeiro & Fluxo de Caixa", starter: "Básico", pro: "Completo", ultra: "Completo" },
        { name: "Cálculo automático de comissões", starter: false, pro: true, ultra: true },
        { name: "Controle de Estoque e insumos", starter: false, pro: true, ultra: true },
      ],
    },
    {
      category: "CRM & Vendas",
      items: [
        { name: "CRM e Funil Comercial (Kanban)", starter: false, pro: true, ultra: true },
        { name: "Identificação de origem dos leads", starter: false, pro: true, ultra: true },
        { name: "Distribuição automática de leads", starter: false, pro: true, ultra: true },
        { name: "Histórico de interações no card", starter: false, pro: true, ultra: true },
      ],
    },
    {
      category: "Inteligência Artificial",
      items: [
        { name: "PluzIA (Secretária IA no WhatsApp)", starter: false, pro: false, ultra: true },
        { name: "Agendamento automático via IA 24h", starter: false, pro: false, ultra: true },
        { name: "Triagem e Qualificação de Leads por IA", starter: false, pro: false, ultra: true },
        { name: "Copiloto Comercial de Respostas", starter: false, pro: true, ultra: true },
      ],
    },
    {
      category: "Módulos Adicionais",
      items: [
        { name: "PluzDocs (Termos e Assinatura Digital)", starter: false, pro: "50 envios/mês", ultra: "Envios Ilimitados" },
        { name: "PluzSite (Portal de Agendamento Online)", starter: false, pro: true, ultra: true },
        { name: "PluzNotas (Emissão fiscal automatizada)", starter: false, pro: false, ultra: true },
        { name: "Link da Bio (Árvore de Links)", starter: true, pro: true, ultra: true },
        { name: "Campanhas de disparos em massa", starter: false, pro: false, ultra: true },
      ],
    },
    {
      category: "Suporte e Sucesso",
      items: [
        { name: "Suporte por e-mail", starter: true, pro: true, ultra: true },
        { name: "Suporte por WhatsApp comercial", starter: false, pro: "Prioritário", ultra: "Super Prioritário" },
        { name: "Gerente de contas dedicado", starter: false, pro: false, ultra: true },
        { name: "Treinamento ao vivo da equipe", starter: false, pro: false, ultra: true },
      ],
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Menu Global */}
      <Navbar />

      <main className="flex-grow pt-24 pb-20">
        {/* Cabeçalho */}
        <section className="bg-[#F8F8F6] border-b border-[#E5E7EB] py-16 text-center">
          <div className="max-w-4xl mx-auto px-6 space-y-4">
            <h1 className="text-3xl md:text-5xl font-extrabold text-[#1A1A1A] tracking-tight">
              Compare nossos planos
            </h1>
            <p className="text-sm md:text-base text-text-muted max-w-xl mx-auto leading-relaxed">
              Encontre o equilíbrio perfeito de funcionalidades para impulsionar a operação da sua clínica.
            </p>

            {/* Toggle Mensal/Anual */}
            <div className="flex justify-center items-center space-x-4 pt-4 select-none">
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
                  Economize 20%
                </span>
              </span>
            </div>
          </div>
        </section>

        {/* Comparador de Preços Rápido */}
        <section className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((p, idx) => {
              const price = billingCycle === "monthly" ? p.priceMonthly : p.priceYearly;
              return (
                <div
                  key={idx}
                  className={`border rounded-xl p-6 flex flex-col justify-between ${
                    p.recommended
                      ? "border-accent bg-[#1A1A2E] text-white shadow-md"
                      : "border-[#E5E7EB] bg-white text-[#1A1A1A]"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-bold">{p.name}</h3>
                      {p.recommended && (
                        <span className="bg-accent text-white text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-accent">
                          Recomendado
                        </span>
                      )}
                    </div>
                    <p className={`text-xs ${p.recommended ? "text-white/70" : "text-text-muted"}`}>{p.desc}</p>
                    <div className="pt-4 flex items-baseline">
                      <span className="text-xs font-semibold">R$</span>
                      <span className="text-3xl font-extrabold px-1 font-mono">{price}</span>
                      <span className={`text-[10px] ${p.recommended ? "text-white/50" : "text-text-muted"}`}>/mês</span>
                    </div>
                  </div>

                  <div className="pt-6">
                    <a
                      href={p.checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-2.5 px-4 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition-all ${
                        p.recommended
                          ? "bg-accent hover:bg-accent/95 text-white"
                          : "bg-primary hover:bg-primary/95 text-white"
                      }`}
                    >
                      <span>Contratar {p.name}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Tabela de Comparação Completa */}
        <section className="max-w-7xl mx-auto px-6 py-12">
          <h2 className="text-xl font-extrabold text-[#1A1A1A] mb-8 text-center md:text-left">
            Tabela comparativa de recursos
          </h2>

          <div className="overflow-x-auto border border-[#E5E7EB] rounded-xl shadow-xs">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="bg-[#F8F8F6] border-b border-[#E5E7EB]">
                  <th className="py-4 px-6 font-bold text-[#1A1A1A] w-[40%]">Funcionalidade</th>
                  <th className="py-4 px-6 font-bold text-center text-[#1A1A1A] w-[20%]">Starter</th>
                  <th className="py-4 px-6 font-bold text-center text-[#1A1A1A] w-[20%] bg-[#0F3460]/5">Pro</th>
                  <th className="py-4 px-6 font-bold text-center text-[#1A1A1A] w-[20%]">Ultra</th>
                </tr>
              </thead>
              <tbody>
                {featuresList.map((cat, catIdx) => (
                  <React.Fragment key={catIdx}>
                    {/* Categoria Header */}
                    <tr className="bg-[#F8F8F6]/50 border-b border-[#E5E7EB]">
                      <td colSpan={4} className="py-3 px-6 font-bold text-primary uppercase tracking-wider text-[10px] border-t border-[#E5E7EB] first:border-t-0">
                        {cat.category}
                      </td>
                    </tr>
                    {cat.items.map((item, itemIdx) => (
                      <tr key={itemIdx} className="border-b border-[#E5E7EB] hover:bg-[#F8F8F6]/40 transition-colors">
                        <td className="py-3.5 px-6 font-medium text-[#4B5563]">{item.name}</td>
                        {/* Starter */}
                        <td className="py-3.5 px-6 text-center text-xs">
                          {typeof item.starter === "boolean" ? (
                            item.starter ? (
                              <Check className="w-4 h-4 text-emerald-500 mx-auto stroke-[2.5]" />
                            ) : (
                              <X className="w-4 h-4 text-red-400 mx-auto stroke-[2]" />
                            )
                          ) : (
                            <span className="text-[#4B5563] font-semibold">{item.starter}</span>
                          )}
                        </td>
                        {/* Pro */}
                        <td className="py-3.5 px-6 text-center text-xs bg-[#0F3460]/2% border-x border-[#E5E7EB]">
                          {typeof item.pro === "boolean" ? (
                            item.pro ? (
                              <Check className="w-4 h-4 text-accent mx-auto stroke-[2.5]" />
                            ) : (
                              <X className="w-4 h-4 text-red-400 mx-auto stroke-[2]" />
                            )
                          ) : (
                            <span className="text-[#1A1A1A] font-bold">{item.pro}</span>
                          )}
                        </td>
                        {/* Ultra */}
                        <td className="py-3.5 px-6 text-center text-xs">
                          {typeof item.ultra === "boolean" ? (
                            item.ultra ? (
                              <Check className="w-4 h-4 text-emerald-500 mx-auto stroke-[2.5]" />
                            ) : (
                              <X className="w-4 h-4 text-red-400 mx-auto stroke-[2]" />
                            )
                          ) : (
                            <span className="text-[#4B5563] font-semibold">{item.ultra}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ Adicional Faturamento */}
        <section className="max-w-3xl mx-auto px-6 py-12 border-t border-[#E5E7EB] mt-12">
          <h2 className="text-xl font-extrabold text-[#1A1A1A] mb-8 text-center">
            Perguntas sobre Planos e Pagamentos
          </h2>
          <div className="space-y-6 text-xs md:text-sm">
            <div className="space-y-2">
              <h4 className="font-bold text-[#1A1A1A]">Posso migrar de plano depois?</h4>
              <p className="text-text-muted leading-relaxed">
                Sim! Você pode fazer o upgrade ou downgrade de plano a qualquer momento diretamente pelo painel administrativo. A cobrança do novo plano será recalculada de forma proporcional.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-[#1A1A1A]">Como funciona o suporte técnico?</h4>
              <p className="text-text-muted leading-relaxed">
                No plano Starter, fornecemos suporte comercial e técnico via e-mail. A partir do plano Pro, você ganha acesso à nossa central de atendimento priorizada no WhatsApp. No plano Ultra, você tem um gerente de contas dedicado.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-bold text-[#1A1A1A]">Posso usar em mais de uma filial da mesma clínica?</h4>
              <p className="text-text-muted leading-relaxed">
                Cada assinatura é associada a uma única conta de clínica (tenant isolado). Se você possui filiais com faturamentos e estoques distintos, recomendamos que utilize contas separadas para manter os relatórios financeiros e contábeis isolados, ou contrate o plano Ultra e entre em contato com nosso time para atendimento multi-filial personalizado.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Rodapé Global */}
      <Footer />
    </div>
  );
}
