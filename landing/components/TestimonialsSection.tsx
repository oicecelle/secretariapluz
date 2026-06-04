"use client";

import React from "react";
import { Star, Quote } from "lucide-react";

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Dra. Mariana Rocha",
      role: "Dermatologista & Proprietária da Clínica Rocha",
      location: "São Paulo - SP",
      avatarText: "MR",
      text: "O CRM comercial da Secretária Pluz mudou nossa conversão. Antes perdíamos dezenas de leads no WhatsApp porque as secretárias não davam conta de responder e registrar tudo. Hoje, tudo fica organizado no funil de vendas.",
      rating: 5,
    },
    {
      name: "Dr. Ricardo Albuquerque",
      role: "Cirurgião Plástico",
      location: "Rio de Janeiro - RJ",
      avatarText: "RA",
      text: "A confirmação de consultas automática da PluzIA reduziu nosso tempo gasto no telefone. As faltas de pacientes caíram em 35% logo no primeiro mês, o que pagou o sistema inteiro várias vezes.",
      rating: 5,
    },
    {
      name: "Roberta Martins",
      role: "Gestora da Clínica Bellavita",
      location: "Belo Horizonte - MG",
      avatarText: "RM",
      text: "Ter uma única conta de WhatsApp com 5 secretárias atendendo ao mesmo tempo resolveu nosso principal gargalo de comunicação. Consigo ver o histórico de todas as conversas e saber quem atendeu quem.",
      rating: 5,
    },
  ];

  return (
    <section className="bg-white py-20 md:py-28 border-t border-[#E5E7EB] relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Cabeçalho */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/5 px-3 py-1 rounded-full border border-accent/10">
            Depoimentos reais
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#1A1A1A]">
            O que dizem os gestores de clínicas
          </h2>
          <p className="text-sm text-text-muted max-w-xl mx-auto leading-relaxed">
            Profissionais de saúde e estética que saíram do caos das conversas soltas e alcançaram previsibilidade.
          </p>
        </div>

        {/* Depoimentos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-[#F8F8F6] border border-[#E5E7EB] rounded-[16px] p-8 space-y-6 relative hover:shadow-md transition-all duration-200"
            >
              {/* Ícone de Aspas Gigante */}
              <Quote className="absolute top-6 right-8 w-10 h-10 text-[#1A1A2E]/5 stroke-[1.5]" />

              {/* Estrelas */}
              <div className="flex space-x-1">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                ))}
              </div>

              {/* Texto do depoimento */}
              <p className="text-xs md:text-sm text-[#4B5563] leading-relaxed italic">
                "{t.text}"
              </p>

              {/* Perfil */}
              <div className="flex items-center space-x-3 pt-2 border-t border-[#E5E7EB]">
                <div className="w-10 h-10 rounded-full bg-[#1A1A2E] text-white flex items-center justify-center font-bold text-xs">
                  {t.avatarText}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#1A1A1A]">{t.name}</h4>
                  <p className="text-[10px] text-text-muted">{t.role}</p>
                  <p className="text-[9px] text-accent font-semibold">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
