"use client";

import React from "react";
import { Accordion } from "@/components/ui/Accordion";
import { HelpCircle } from "lucide-react";

export function FaqSection() {
  const faqItems = [
    {
      question: "Preciso de um número de WhatsApp exclusivo para usar o Secretária Pluz?",
      answer: "Não necessariamente. Você pode conectar o número comercial que sua clínica já utiliza hoje. Toda a sua equipe poderá atender no mesmo número simultaneamente, e a PluzIA também responderá por ele quando ativada.",
    },
    {
      question: "Como a PluzIA sabe quais horários e procedimentos agendar?",
      answer: "A PluzIA é integrada diretamente com a sua agenda interna e catálogo de procedimentos. Ela lê os horários vagos em tempo real e conhece a duração de cada procedimento. Se você bloquear um horário no painel, a IA saberá na mesma hora e não oferecerá essa vaga aos clientes.",
    },
    {
      question: "Consigo limitar o que cada recepcionista ou médico pode ver no sistema?",
      answer: "Sim. O sistema possui controle de permissões por perfil de usuário. Você pode definir se um profissional de saúde verá apenas a própria agenda e prontuários de seus pacientes, enquanto a recepção tem acesso total à agenda geral e o administrador vê o faturamento e comissões.",
    },
    {
      question: "Como funciona o período de teste grátis?",
      answer: "Você pode se cadastrar e utilizar a plataforma completa por 7 dias grátis, sem precisar cadastrar cartão de crédito. Se decidir continuar após o teste, basta escolher seu plano e realizar o pagamento.",
    },
    {
      question: "Existe algum contrato de fidelidade ou multa para cancelamento?",
      answer: "Nenhum. Nossos planos são mensais ou anuais recorrentes sem qualquer fidelidade comercial. Você pode cancelar sua assinatura a qualquer momento diretamente pelo painel administrativo, sem multas ou pegadinhas.",
    },
    {
      question: "Os prontuários eletrônicos e fichas estão protegidos por lei (LGPD)?",
      answer: "Sim, com segurança absoluta. Toda a nossa estrutura de banco de dados é criptografada e segue os padrões rígidos exigidos pelo CFM (Conselho Federal de Medicina) e pela LGPD (Lei Geral de Proteção de Dados). Seus dados estão seguros e salvos em nuvem de alta confiabilidade.",
    },
    {
      question: "Como funciona a assinatura digital de anamneses (PluzDocs)?",
      answer: "Antes da consulta, o sistema gera o link do documento de anamnese ou termo de consentimento e envia automaticamente via WhatsApp para o paciente. Ele lê, preenche as informações e assina na tela do celular com assinatura digital. O documento assinado entra imediatamente como anexo no prontuário dele.",
    },
  ];

  return (
    <section className="bg-[#F8F8F6] py-20 md:py-28 relative border-t border-[#E5E7EB]">
      <div className="max-w-4xl mx-auto px-6">
        {/* Cabeçalho */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-accent/5 border border-accent/10 text-accent mb-2">
            <HelpCircle className="w-5 h-5" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#1A1A1A]">
            Perguntas Frequentes
          </h2>
          <p className="text-sm text-text-muted leading-relaxed max-w-lg mx-auto">
            Tire suas dúvidas rápidas sobre a integração de WhatsApp, uso de inteligência artificial e segurança dos dados na Secretária Pluz.
          </p>
        </div>

        {/* Accordion FAQ */}
        <Accordion items={faqItems} />
      </div>
    </section>
  );
}
