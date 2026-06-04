"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CheckCircle, Calendar, Sparkles, Send } from "lucide-react";

export default function DemoPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#1A1A1A]">
      <Navbar />

      <main className="flex-grow pt-24 pb-20">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mt-8 md:mt-12">
          {/* Lado Esquerdo: Info da Demo */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-center">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/5 px-3 py-1 rounded-full border border-accent/10 self-start">
              Demonstração Gratuita
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Veja a Secretária Pluz em ação na sua clínica
            </h1>
            <p className="text-xs md:text-sm text-text-muted leading-relaxed">
              Agende uma apresentação de 15 minutos com um especialista comercial para ver como automatizar seu atendimento e integrar a IA.
            </p>

            <ul className="space-y-4 pt-2">
              <li className="flex items-start space-x-3 text-xs md:text-sm">
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>Simulação ao vivo da PluzIA respondendo e agendando pelo WhatsApp.</span>
              </li>
              <li className="flex items-start space-x-3 text-xs md:text-sm">
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>Como configurar o Funil Comercial e integrar com campanhas de tráfego pago.</span>
              </li>
              <li className="flex items-start space-x-3 text-xs md:text-sm">
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span>Demonstração de comissões, faturamento e prontuários CFM.</span>
              </li>
            </ul>
          </div>

          {/* Lado Direito: Formulário */}
          <div className="lg:col-span-7 bg-[#F8F8F6] border border-[#E5E7EB] rounded-2xl p-8 shadow-sm flex flex-col justify-center">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-500 mb-2">
                  <Calendar className="w-6 h-6 animate-bounce" />
                </div>
                <h3 className="text-lg font-bold">Solicitação Recebida!</h3>
                <p className="text-xs text-text-muted max-w-sm mx-auto leading-relaxed">
                  Um de nossos especialistas comerciais entrará em contato via WhatsApp nas próximas 2 horas para agendar o melhor horário para sua demonstração.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs md:text-sm">
                <h3 className="text-base font-bold text-[#1A1A1A]">Preencha os dados abaixo</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-[#4B5563]">Nome completo</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg bg-white focus:outline-none focus:border-accent text-xs"
                      placeholder="Ex: Dra. Juliana Souza"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-[#4B5563]">E-mail corporativo</label>
                    <input
                      type="email"
                      className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg bg-white focus:outline-none focus:border-accent text-xs"
                      placeholder="Ex: contato@clinicajuliana.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-bold text-[#4B5563]">WhatsApp de contato</label>
                    <input
                      type="tel"
                      className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg bg-white focus:outline-none focus:border-accent text-xs"
                      placeholder="Ex: (11) 99999-9999"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold text-[#4B5563]">Nome da Clínica / Consultório</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg bg-white focus:outline-none focus:border-accent text-xs"
                      placeholder="Ex: Clínica Inova Estética"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-[#4B5563]">Quantos profissionais atendem na clínica?</label>
                  <select
                    className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg bg-white focus:outline-none focus:border-accent text-xs"
                    required
                  >
                    <option value="">Selecione uma opção</option>
                    <option value="1">Apenas eu (1 profissional)</option>
                    <option value="2-5">De 2 a 5 profissionais</option>
                    <option value="6-10">De 6 a 10 profissionais</option>
                    <option value="more">Mais de 10 profissionais</option>
                  </select>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#1A1A2E] hover:bg-primary/95 text-white font-bold rounded-lg flex items-center justify-center space-x-2 transition-all cursor-pointer text-xs"
                  >
                    <span>Solicitar Demonstração</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
