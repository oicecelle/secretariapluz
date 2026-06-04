"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function TermosPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#1A1A1A]">
      <Navbar />

      <main className="flex-grow pt-24 pb-20">
        <article className="max-w-3xl mx-auto px-6 py-12 space-y-8">
          <div className="space-y-2 border-b border-[#E5E7EB] pb-6">
            <h1 className="text-3xl font-extrabold tracking-tight">Termos de Uso</h1>
            <p className="text-xs text-text-muted">Última atualização: 04 de Junho de 2026</p>
          </div>

          <div className="space-y-6 text-xs md:text-sm text-[#4B5563] leading-relaxed">
            <p>
              Bem-vindo à <b>Secretária Pluz</b>, uma marca e serviço fornecido sob o ecossistema <b>Pluz Tech</b>. Ao contratar e utilizar nosso software de gestão clínica, você concorda em cumprir e vincular-se aos seguintes Termos de Uso. Por favor, leia-os atentamente.
            </p>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-[#1A1A1A]">1. Aceitação dos Termos</h2>
              <p>
                A contratação de qualquer plano de serviço da Secretária Pluz (Starter, Pro ou Ultra) e o acesso ao painel administrativo configuram plena aceitação destes Termos. Se você não concorda com qualquer parte das diretrizes aqui especificadas, não deverá utilizar o serviço.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-[#1A1A1A]">2. Cadastro de Conta e Multi-Tenant</h2>
              <p>
                A Secretária Pluz é um sistema multi-tenant, garantindo o isolamento lógico e de segurança total entre os dados de diferentes clínicas e consultórios. Cada usuário contratante é inteiramente responsável por manter o sigilo de suas credenciais de acesso, bem como por todas as atividades realizadas em sua conta.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-[#1A1A1A]">3. Uso Responsável do WhatsApp e Regras de Spam</h2>
              <p>
                Nossa integração com o WhatsApp (seja via API Cloud ou canais multi-atendimento) destina-se ao relacionamento com pacientes ativos e leads qualificados que entraram em contato de livre e espontânea vontade.
              </p>
              <ul className="list-disc pl-5 space-y-1.5 pt-1">
                <li>O usuário compromete-se a não enviar mensagens em massa de spam para contatos frios.</li>
                <li>Qualquer bloqueio ou banimento do número comercial efetuado pela própria Meta (WhatsApp) decorrente de práticas abusivas de disparo é de responsabilidade única do usuário, não cabendo qualquer direito de reembolso ou indenização.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-[#1A1A1A]">4. Responsabilidade Sobre Prontuários e LGPD</h2>
              <p>
                O sistema fornece infraestrutura técnica segura e criptografada compatível com as regras da LGPD (Lei Geral de Proteção de Dados) e CFM (Conselho Federal de Medicina) para o armazenamento de prontuários.
              </p>
              <p>
                Entretanto, cabe exclusivamente ao profissional de saúde e à equipe da clínica obter os devidos consentimentos informados de seus pacientes, bem como manter os registros clínicos atualizados e corretos.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-[#1A1A1A]">5. Faturamento, Planos e Reembolso</h2>
              <p>
                Nossos planos de assinatura são cobrados de forma recorrente (mensal ou anual de acordo com a contratação). O cancelamento pode ser feito de forma autônoma a qualquer momento a partir do painel de administração da clínica.
              </p>
              <p>
                Após a solicitação de cancelamento, a assinatura continuará ativa até o fim do período já faturado, não havendo reembolso proporcional de mensalidades em andamento.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-[#1A1A1A]">6. Modificação dos Serviços e Termos</h2>
              <p>
                A Pluz Tech reserva-se o direito de atualizar, modificar ou descontinuar recursos do software de forma a aprimorar o sistema, mantendo os usuários informados sobre mudanças significativas.
              </p>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
