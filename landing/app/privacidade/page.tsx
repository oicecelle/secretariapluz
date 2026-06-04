"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function PrivacidadePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white text-[#1A1A1A]">
      <Navbar />

      <main className="flex-grow pt-24 pb-20">
        <article className="max-w-3xl mx-auto px-6 py-12 space-y-8">
          <div className="space-y-2 border-b border-[#E5E7EB] pb-6">
            <h1 className="text-3xl font-extrabold tracking-tight">Política de Privacidade</h1>
            <p className="text-xs text-text-muted">Última atualização: 04 de Junho de 2026</p>
          </div>

          <div className="space-y-6 text-xs md:text-sm text-[#4B5563] leading-relaxed">
            <p>
              A <b>Secretária Pluz</b>, sob a gestão da <b>Pluz Tech</b>, valoriza a privacidade e a segurança das informações de seus clientes e dos pacientes por eles cadastrados. Esta Política de Privacidade explica como coletamos, protegemos, armazenamos e tratamos os dados em nossa plataforma.
            </p>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-[#1A1A1A]">1. Coleta de Informações</h2>
              <p>
                Coletamos dados em duas esferas principais:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 pt-1">
                <li>
                  <b>Dados Cadastrais da Clínica (Clientes):</b> Nome do responsável, e-mail comercial, telefone/WhatsApp corporativo, CNPJ, dados de cobrança e endereço.
                </li>
                <li>
                  <b>Dados Clínicos e Administrativos (Pacientes):</b> Nomes de pacientes, CPFs, datas de nascimento, fotos de acompanhamento clínico, anamneses, prescrições e logs de mensagens enviados pela clínica.
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-[#1A1A1A]">2. Isolamento de Dados (Tenant Isolation)</h2>
              <p>
                Utilizamos a arquitetura Row Level Security (RLS) no Supabase. Isso significa que as informações de uma clínica estão logicamente isoladas das demais em nível de banco de dados, impedindo acessos cruzados ou vazamento de dados entre clínicas diferentes.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-[#1A1A1A]">3. Propriedade e Uso dos Dados dos Pacientes</h2>
              <p>
                A Secretária Pluz atua como <b>Operadora de Dados</b>, processando as informações de acordo com as instruções da clínica contratante (que atua como <b>Controladora de Dados</b>).
              </p>
              <ul className="list-disc pl-5 space-y-1.5 pt-1">
                <li>Nunca venderemos, alugaremos ou compartilharemos informações pessoais de seus pacientes com fins de publicidade ou terceiros sem relação direta com os serviços prestados.</li>
                <li>As informações de saúde contidas em prontuários e anamneses pertencem única e exclusivamente ao paciente e à clínica, sendo mantidas sob sigilo profissional.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-[#1A1A1A]">4. Segurança da Informação</h2>
              <p>
                Empregamos medidas técnicas e organizacionais avançadas para garantir a proteção de todos os registros armazenados, incluindo criptografia SSL em trânsito, backups automáticos periódicos e restrições estritas de acesso à infraestrutura de servidores da Pluz Tech.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-[#1A1A1A]">5. Integração com WhatsApp e Meta</h2>
              <p>
                Os logs de mensagens, horários de consultas e contatos são compartilhados com as APIs oficiais do WhatsApp apenas no limite necessário para garantir o funcionamento do chat multi-agente e do robo de agendamento virtual PluzIA. A Meta (WhatsApp) trata esses dados conforme sua própria Política de Privacidade.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-sm font-bold text-[#1A1A1A]">6. Direitos sob a LGPD</h2>
              <p>
                A clínica e seus pacientes possuem direitos de acesso, retificação, exclusão e portabilidade de dados. Caso deseje solicitar a exportação ou exclusão total dos dados da sua clínica cadastrada em nosso banco de dados, entre em contato diretamente pelo e-mail <b>suporte@secretariapluz.com.br</b>.
              </p>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
