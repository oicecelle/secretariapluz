"use client";

import React from "react";
import { FileText, Globe, Receipt, Link as LinkIcon, ArrowRight } from "lucide-react";
import Link from "next/link";

export function AddonsSection() {
  const addons = [
    {
      title: "PluzDocs",
      desc: "Gestão e assinatura digital de termos de consentimento, contratos de tratamento e fichas de anamnese por WhatsApp com total validade legal.",
      icon: FileText,
      badge: "Assinatura Digital",
      slug: "pluzdocs",
    },
    {
      title: "PluzSite",
      desc: "Um site institucional completo para o seu consultório, integrado à agenda. O paciente pesquisa procedimentos, escolhe o horário e agenda sozinho.",
      icon: Globe,
      badge: "Portal do Paciente",
      slug: "pluzsite",
    },
    {
      title: "PluzNotas",
      desc: "Emissão de notas fiscais de serviço (NFS-e) de forma automatizada com um único clique a partir da tela de faturamento da consulta.",
      icon: Receipt,
      badge: "Módulo Fiscal",
      slug: "pluznotas",
    },
    {
      title: "Link da Bio",
      desc: "Uma árvore de links profissional para as suas redes sociais (Instagram/TikTok), unindo links institucionais e o botão de agendamento online.",
      icon: LinkIcon,
      badge: "Marketing Médico",
      slug: "link-da-bio",
    },
  ];

  return (
    <section className="bg-[#F8F8F6] py-20 md:py-28 border-t border-[#E5E7EB] relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Cabeçalho */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-accent-2 uppercase tracking-widest bg-accent-2/5 px-3 py-1 rounded-full border border-accent-2/10">
            Família de Módulos Pluz
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#1A1A1A]">
            Ferramentas adicionais para escalar sua clínica
          </h2>
          <p className="text-sm text-text-muted max-w-xl mx-auto leading-relaxed">
            Ative recursos extras de acordo com a necessidade da sua clínica e centralize todo o ecossistema digital em um único lugar.
          </p>
        </div>

        {/* Addons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {addons.map((addon, index) => {
            const Icon = addon.icon;
            return (
              <div
                key={index}
                className="bg-white border border-[#E5E7EB] rounded-[16px] p-8 space-y-6 shadow-sm hover:shadow-md transition-all hover:border-[#D1D5DB] flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-[10px] bg-[#0F3460]/5 border border-[#0F3460]/10 flex items-center justify-center text-[#0F3460] group-hover:bg-[#0F3460] group-hover:text-white transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-[#0F3460] uppercase tracking-wider bg-[#0F3460]/5 px-2.5 py-1 rounded-full border border-[#0F3460]/10">
                      {addon.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#1A1A1A] group-hover:text-accent transition-colors duration-200">
                    {addon.title}
                  </h3>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {addon.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5E7EB]">
                  <Link
                    href={`/recursos/${addon.slug}`}
                    className="inline-flex items-center text-xs font-bold text-[#0F3460] group-hover:text-accent transition-colors space-x-1"
                  >
                    <span>Saber mais sobre {addon.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
