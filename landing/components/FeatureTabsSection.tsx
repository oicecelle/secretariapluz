"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Users, MessageSquare, HeartPulse, Check, Sparkles } from "lucide-react";

export function FeatureTabsSection() {
  const tabs = [
    {
      id: "agenda",
      label: "Agenda Inteligente",
      icon: Calendar,
      title: "Planejamento clínico sem esforço",
      subtitle: "Organize salas, especialistas e horários de forma totalmente intuitiva.",
      bullets: [
        "Confirmação por WhatsApp: O paciente responde SIM ou NÃO e o status atualiza sozinho.",
        "Múltiplas salas e equipamentos: Vincule laser, salas de massagem ou ultrassom aos horários.",
        "Link de Agendamento Online: Permita que o paciente marque de acordo com sua disponibilidade real.",
        "Lista de Espera automática: Avise pacientes interessados se um horário for cancelado.",
      ],
      mockupType: "agenda",
    },
    {
      id: "crm",
      label: "Funil & CRM de Leads",
      icon: Users,
      title: "Venda mais procedimentos todos os dias",
      subtitle: "Gerencie os leads vindos do tráfego pago ou Instagram e converta-os em consultas.",
      bullets: [
        "Arrastar e Soltar: Quadro Kanban integrado ao seu funil comercial.",
        "Origem do Lead: Saiba exatamente qual campanha ou anúncio trouxe o paciente.",
        "Distribuição inteligente: Envie leads automaticamente para cada vendedora do comercial.",
        "Histórico de conversas: Tudo o que foi falado no WhatsApp fica salvo no card do lead.",
      ],
      mockupType: "crm",
    },
    {
      id: "pluzchat",
      label: "PluzChat (WhatsApp)",
      icon: MessageSquare,
      title: "Uma única conta de WhatsApp para toda a clínica",
      subtitle: "Multi-atendimento integrado, com organização de conversas e supervisão comercial.",
      bullets: [
        "Multi-Agentes: Várias recepcionistas usando o mesmo número comercial.",
        "Distribuição de conversas: Enfileire atendimentos ou delegue para atendentes específicos.",
        "Mensagens rápidas e atalhos: Responda perguntas frequentes com apenas um comando.",
        "Copiloto comercial com IA: Auxílio nas respostas e contorno de objeções.",
      ],
      mockupType: "chat",
    },
    {
      id: "prontuario",
      label: "Prontuários & Anamnese",
      icon: HeartPulse,
      title: "Fichas completas e seguras no padrão CFM",
      subtitle: "Prontuários eletrônicos completos e personalizáveis de acordo com a especialidade.",
      bullets: [
        "Assinatura digital: Paciente assina documentos com validade jurídica via celular.",
        "Evolução de fotos: Compare lado a lado imagens de antes e depois dos procedimentos.",
        "Campos customizáveis: Crie fichas específicas para preenchimento, toxina botulínica ou peelings.",
        "Segurança LGPD: Criptografia de ponta a ponta e controle estrito de acessos.",
      ],
      mockupType: "prontuario",
    },
  ];

  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <section className="bg-white py-20 md:py-28 relative border-t border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Cabeçalho da Seção */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/5 px-3 py-1 rounded-full border border-accent/10">
            Funcionalidades em Ação
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#1A1A1A]">
            Como funciona por dentro?
          </h2>
          <p className="text-sm text-text-muted max-w-xl mx-auto leading-relaxed">
            Uma interface pensada para ser rápida, limpa e produtiva. Desenvolvida para que sua equipe aprenda em minutos.
          </p>
        </div>

        {/* Abas de Navegação */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 select-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab.id === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-lg border text-xs font-bold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#1A1A2E] text-white border-[#1A1A2E] shadow-sm"
                    : "bg-white text-[#4B5563] border-[#E5E7EB] hover:bg-[#F8F8F6] hover:border-[#D1D5DB]"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Painel de Conteúdo com Animação */}
        <div className="bg-[#F8F8F6] border border-[#E5E7EB] rounded-[16px] p-6 md:p-10 shadow-sm overflow-hidden min-h-[480px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Esquerda: Informações e Benefícios */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-3">
                  <h3 className="text-xl md:text-2xl font-extrabold text-[#1A1A1A] leading-tight">
                    {activeTab.title}
                  </h3>
                  <p className="text-xs md:text-sm text-text-muted leading-relaxed">
                    {activeTab.subtitle}
                  </p>
                </div>

                <ul className="space-y-3">
                  {activeTab.bullets.map((bullet, index) => (
                    <li key={index} className="flex items-start space-x-2.5 text-xs text-[#4B5563]">
                      <div className="w-4 h-4 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mt-0.5 shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direita: Mockup Visual */}
              <div className="lg:col-span-6 flex justify-center">
                <div className="relative w-full max-w-md aspect-[4/3] bg-white border border-[#E5E7EB] rounded-[12px] shadow-md p-4 overflow-hidden select-none">
                  {/* Janela Simulação */}
                  <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2 mb-3">
                    <div className="flex space-x-1 pl-1">
                      <div className="w-2 h-2 rounded-full bg-red-400" />
                      <div className="w-2 h-2 rounded-full bg-yellow-400" />
                      <div className="w-2 h-2 rounded-full bg-green-400" />
                    </div>
                    <div className="text-[8px] font-mono text-text-muted">secretariapluz.com.br/{activeTab.id}</div>
                    <div className="w-6" />
                  </div>

                  {/* Renderizar Mockup correspondente */}
                  {activeTab.mockupType === "agenda" && (
                    <div className="space-y-2 text-[8px]">
                      <div className="flex justify-between items-center bg-[#F8F8F6] p-2 rounded border border-[#E5E7EB]">
                        <span className="font-bold text-[#1A1A1A]">Filtros: Dr. Ricardo • Sala de Botox</span>
                        <span className="text-[7px] text-[#4B5563]">Semana • Junho 2026</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <div className="bg-[#10B981]/5 border border-[#10B981]/25 p-2 rounded">
                          <p className="font-bold text-[#10B981]">09:00 - Alice Lima</p>
                          <p className="text-text-muted mt-0.5 text-[7px]">Preenchimento Labial</p>
                          <span className="mt-1 inline-block bg-[#10B981] text-white text-[5px] px-1 rounded-sm">CONFIRMADO</span>
                        </div>
                        <div className="bg-accent/5 border border-accent/25 p-2 rounded">
                          <p className="font-bold text-accent">11:00 - Bruno Sales</p>
                          <p className="text-text-muted mt-0.5 text-[7px]">Consulta Avaliação</p>
                          <span className="mt-1 inline-block bg-accent text-white text-[5px] px-1 rounded-sm">PENDENTE</span>
                        </div>
                        <div className="bg-[#E5E7EB] border border-[#D1D5DB] p-2 rounded flex flex-col justify-between">
                          <div>
                            <p className="font-bold text-[#4B5563]">14:00 - Horário Vago</p>
                            <p className="text-text-muted text-[6px]">Disponível para agendamento</p>
                          </div>
                          <span className="text-[6px] text-accent font-bold self-start mt-2">Disparar link</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab.mockupType === "crm" && (
                    <div className="space-y-2 text-[8px] h-full flex flex-col">
                      <div className="grid grid-cols-3 gap-2 flex-1">
                        {/* Coluna 1 */}
                        <div className="bg-[#F8F8F6] border border-[#E5E7EB] rounded p-1.5 space-y-1.5">
                          <p className="font-bold text-[#1A1A1A] border-b border-[#E5E7EB] pb-1">Novos Leads (3)</p>
                          <div className="bg-white border border-[#E5E7EB] p-1 rounded shadow-2xs">
                            <p className="font-bold">Camila Silva</p>
                            <p className="text-text-muted mt-0.5 text-[6px]">Origem: Anúncio Botox</p>
                          </div>
                          <div className="bg-white border border-[#E5E7EB] p-1 rounded shadow-2xs">
                            <p className="font-bold">Gabriel Dias</p>
                            <p className="text-text-muted mt-0.5 text-[6px]">Origem: Instagram Direct</p>
                          </div>
                        </div>
                        {/* Coluna 2 */}
                        <div className="bg-[#F8F8F6] border border-[#E5E7EB] rounded p-1.5 space-y-1.5">
                          <p className="font-bold text-[#1A1A1A] border-b border-[#E5E7EB] pb-1">Agendamento Pendente (1)</p>
                          <div className="bg-white border border-[#E5E7EB] p-1 rounded shadow-2xs border-l-2 border-accent">
                            <p className="font-bold">Vanessa Souza</p>
                            <p className="text-text-muted mt-0.5 text-[6px]">Interesse: Bioestimulador</p>
                            <span className="text-[6px] text-[#E94560] font-bold block mt-1">Aguardando Resposta</span>
                          </div>
                        </div>
                        {/* Coluna 3 */}
                        <div className="bg-[#F8F8F6] border border-[#E5E7EB] rounded p-1.5 space-y-1.5">
                          <p className="font-bold text-[#1A1A1A] border-b border-[#E5E7EB] pb-1">Agendado/Ganho (2)</p>
                          <div className="bg-[#10B981]/5 border border-[#10B981]/25 p-1 rounded shadow-2xs">
                            <p className="font-bold text-[#10B981]">Rafaela Pinto</p>
                            <p className="text-text-muted mt-0.5 text-[6px]">Consulta: 05 Jun - 10:00</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab.mockupType === "chat" && (
                    <div className="space-y-2 text-[8px] h-full flex flex-col">
                      <div className="grid grid-cols-12 gap-2 flex-1">
                        {/* Sidebar conversas */}
                        <div className="col-span-4 bg-[#F8F8F6] border border-[#E5E7EB] rounded p-1 space-y-1 overflow-hidden">
                          <p className="font-bold text-[#1A1A1A] text-[7px] pb-1 border-b border-[#E5E7EB]">Conversas</p>
                          <div className="bg-white p-1 rounded border border-[#E5E7EB] text-[6px]">
                            <p className="font-bold">Daniela Ramos</p>
                            <p className="text-text-muted truncate">Olá, gostaria de saber o valor...</p>
                          </div>
                          <div className="p-1 text-[6px] opacity-70">
                            <p className="font-bold">Felipe Neves</p>
                            <p className="text-text-muted truncate">Já enviei o comprovante.</p>
                          </div>
                        </div>

                        {/* Janela de Chat */}
                        <div className="col-span-8 bg-white border border-[#E5E7EB] rounded p-1.5 flex flex-col justify-between">
                          <div className="border-b border-[#E5E7EB] pb-1 flex justify-between items-center">
                            <span className="font-bold text-[#1A1A1A]">Daniela Ramos</span>
                            <span className="text-[6px] bg-[#0F3460]/10 text-[#0F3460] px-1 rounded">Atendente: Paula</span>
                          </div>

                          <div className="space-y-1.5 flex-1 py-1.5 overflow-hidden">
                            <div className="bg-[#F8F8F6] p-1 rounded max-w-[120px] self-start">
                              Olá! Gostaria de saber os valores para sessão de microagulhamento?
                            </div>
                            <div className="bg-accent/10 border border-accent/20 p-1 rounded max-w-[130px] ml-auto text-right relative">
                              <p>Oi Daniela! O preço varia de R$ 250 a R$ 400 por sessão dependendo dos ativos.</p>
                              <span className="bg-[#E94560] text-white text-[5px] px-1 rounded-sm scale-[0.7] absolute bottom-0.5 left-0.5">Copiloto IA</span>
                            </div>
                          </div>

                          <div className="border-t border-[#E5E7EB] pt-1 flex items-center">
                            <div className="bg-[#F8F8F6] rounded flex-1 p-1 text-[6px] text-text-muted">Escreva sua resposta...</div>
                            <div className="bg-[#1A1A2E] text-white p-1 rounded ml-1 font-bold">Enviar</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab.mockupType === "prontuario" && (
                    <div className="space-y-2 text-[8px] h-full flex flex-col justify-between">
                      <div className="border border-[#E5E7EB] rounded p-2 bg-[#F8F8F6]">
                        <div className="flex justify-between items-center border-b border-[#E5E7EB] pb-1 mb-1">
                          <span className="font-bold text-[#1A1A1A]">Prontuário Eletrônico: Letícia Bastos</span>
                          <span className="text-[6px] text-text-muted">CPF: 123.***.***-00</span>
                        </div>
                        <div className="space-y-1 text-[7px]">
                          <p><span className="font-semibold text-primary">Alergias:</span> Nenhuma relatada.</p>
                          <p><span className="font-semibold text-primary">Histórico Clínico:</span> Realizou toxina botulínica há 6 meses.</p>
                          <div className="border-t border-[#E5E7EB] pt-1 mt-1 space-y-0.5">
                            <p className="font-bold text-[#1A1A1A]">Evolução do tratamento — 01 Jun 2026</p>
                            <p className="text-text-muted">Aplicação de 50U de toxina em região frontal e glabela. Retorno em 15 dias.</p>
                          </div>
                        </div>
                      </div>

                      {/* Caixa de assinatura digital */}
                      <div className="border border-[#10B981]/30 bg-[#10B981]/5 rounded p-1.5 flex justify-between items-center">
                        <div>
                          <p className="font-bold text-[#10B981] text-[7px]">Assinatura PluzDocs Pendente</p>
                          <p className="text-text-muted text-[6px]">Termo de Consentimento - Toxina Botulínica</p>
                        </div>
                        <span className="bg-[#10B981] text-white text-[6px] px-2 py-0.5 rounded font-bold">ENVIAR LINK WA</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
