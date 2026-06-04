import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowRight, CheckCircle, Sparkles, MessageCircle, Calendar } from "lucide-react";
import Link from "next/link";
import { LINKS } from "@/lib/constants";

interface FeatureContent {
  title: string;
  badge: string;
  description: string;
  bullets: string[];
  ctaText: string;
  darkTheme?: boolean;
}

const FEATURES_DATA: Record<string, FeatureContent> = {
  agenda: {
    badge: "Gestão de Agenda",
    title: "Agenda Inteligente para Clínicas e Consultórios",
    description: "Uma agenda médica pensada para a produtividade da recepção. Bloqueie salas e equipamentos, visualize horários por profissional e evite marcações duplicadas automaticamente.",
    bullets: [
      "Confirmação Automática por WhatsApp com alteração automática de status no painel.",
      "Vinculação de Equipamentos e Salas para evitar conflito de aparelhos alugados ou concorrentes.",
      "Link de Agendamento Online personalizável para captação direta de pacientes nas redes sociais.",
      "Lista de espera inteligente que preenche horários cancelados de forma automática."
    ],
    ctaText: "Testar Agenda Grátis",
  },
  atendimentos: {
    badge: "Prontuário Digital",
    title: "Prontuários Eletrônicos no Padrão CFM",
    description: "Mantenha o histórico clínico completo de seus pacientes em uma plataforma segura, criptografada e totalmente personalizável de acordo com sua especialidade.",
    bullets: [
      "Evolução clínica com fotos de antes e depois organizadas lado a lado.",
      "Anamneses customizáveis criadas especificamente para estética, dermatologia ou cirurgia.",
      "Prescrição digital de receitas, atestados e orientações com layout profissional.",
      "Histórico de tratamentos, sessões realizadas e compras anteriores de forma rápida."
    ],
    ctaText: "Ver Prontuário em Ação",
  },
  crm: {
    badge: "Vendas e CRM",
    title: "CRM e Funil Comercial para Captação de Leads",
    description: "Nunca mais perca um lead interessado. Acompanhe toda a jornada comercial desde o primeiro contato no Instagram ou anúncios de tráfego pago até o fechamento do procedimento.",
    bullets: [
      "Quadro Kanban de arrastar e soltar integrado ao status de atendimento.",
      "Distribuição automática de novos leads entre suas vendedoras e recepcionistas.",
      "Rastreamento de origem de tráfego (Facebook Ads, Google Ads, Orgânico).",
      "Histórico completo de negociação e mensagens trocadas via WhatsApp."
    ],
    ctaText: "Melhorar Minhas Vendas",
  },
  financeiro: {
    badge: "Financeiro & Comissões",
    title: "Financeiro Completo e Cálculo de Comissões",
    description: "Controle todo o fluxo de caixa da clínica. Contas a pagar e receber, fluxo de caixa diário, e cálculo automatizado de comissões para doutores e esteticistas com um clique.",
    bullets: [
      "Cálculo automatizado de comissão por profissional (fixo, percentual ou por procedimento).",
      "Fluxo de caixa consolidado com gráficos visuais de receitas e despesas.",
      "Conciliação bancária simples com baixa automática de pagamentos.",
      "DRE gerencial para acompanhar a lucratividade real da clínica."
    ],
    ctaText: "Organizar Meu Financeiro",
  },
  estoque: {
    badge: "Estoque e Insumos",
    title: "Controle de Estoque Inteligente",
    description: "Evite a falta de produtos no meio de procedimentos. Monitore o giro de estoque, controle lotes e datas de validade dos insumos da sua clínica de forma automatizada.",
    bullets: [
      "Alerta de nível mínimo e vencimento de produtos via e-mail ou painel.",
      "Baixa automática de estoque vinculada à realização de procedimentos específicos.",
      "Gerenciamento de lotes e fornecedores com histórico de compras.",
      "Relatório de custo de insumos por tratamento para cálculo preciso de margem."
    ],
    ctaText: "Controlar Meu Estoque",
  },
  vendas: {
    badge: "Vendas e Pacotes",
    title: "Controle de Vendas de Pacotes e Sessões",
    description: "Gerencie a venda de tratamentos recorrentes, pacotes de sessões e planos de tratamento com total controle sobre o saldo de sessões de cada paciente.",
    bullets: [
      "Controle estrito de sessões realizadas e saldo restante de pacotes contratados.",
      "Agendamento direto das sessões a partir do plano de tratamento do paciente.",
      "Venda parcelada com controle de parcelas a receber integrada ao financeiro.",
      "Contratos de pacotes padronizados vinculados à assinatura digital."
    ],
    ctaText: "Começar Agora",
  },
  pluzchat: {
    badge: "WhatsApp Multi-Agente",
    title: "PluzChat: WhatsApp Centralizado para Equipes",
    description: "Conecte um único número comercial de WhatsApp e permita que toda a sua equipe de recepção e vendas atenda e converse simultaneamente pelo navegador.",
    bullets: [
      "Múltiplos atendentes conversando ao mesmo tempo no mesmo número oficial.",
      "Divisão inteligente de conversas e transferência entre setores da clínica.",
      "Mensagens rápidas, respostas prontas e atalhos para acelerar o atendimento.",
      "Supervisão total das conversas em tempo real pelo gestor da clínica."
    ],
    ctaText: "Centralizar Meu WhatsApp",
  },
  pluzia: {
    badge: "Inteligência Artificial",
    title: "PluzIA: Sua Secretária Virtual com IA 24h",
    description: "Uma inteligência artificial altamente avançada que atende seus clientes interessados, quebra objeções de preço e agenda consultas diretamente no WhatsApp.",
    bullets: [
      "Atendimento instantâneo de leads 24 horas por dia, 7 dias por semana.",
      "Conversa natural e humanizada treinada especificamente no nicho de estética.",
      "Verificação de horários em tempo real e agendamento direto na agenda oficial.",
      "Redução drástica de cancelamentos através de lembretes e renegociação por IA."
    ],
    ctaText: "Ativar PluzIA na Clínica",
    darkTheme: true,
  },
  automacoes: {
    badge: "Automações de Status",
    title: "Automações de Notificações e Status",
    description: "Reduza o trabalho operacional da sua equipe. Configure gatilhos automáticos para enviar mensagens, atualizar status e gerar alertas com base em ações no sistema.",
    bullets: [
      "Lembretes de consultas enviados no tempo ideal por WhatsApp de forma automática.",
      "Mensagem de pós-procedimento enviada 24h ou 7 dias após o atendimento.",
      "Aviso de aniversário com cupons de desconto automáticos.",
      "Pesquisas de satisfação (NPS) enviadas logo após o fechamento da consulta."
    ],
    ctaText: "Automatizar Minha Clínica",
  },
  disparos: {
    badge: "Disparos em Massa",
    title: "Campanhas de Disparos em Massa por WhatsApp",
    description: "Reative pacientes antigos ou lance ofertas sazonais de forma segura e estratégica, enviando campanhas ativas de WhatsApp para sua base de clientes.",
    bullets: [
      "Segmentação avançada de base: pacientes que não voltam há 6 meses, aniversariantes, etc.",
      "Envios inteligentes com variáveis personalizadas (nome do paciente, data, procedimento).",
      "Métricas completas de entrega, leitura e resposta da campanha.",
      "Filtros de proteção anti-bloqueio para manter a integridade do seu número."
    ],
    ctaText: "Criar Minha Campanha",
  },
  pluzdocs: {
    badge: "Assinatura Digital",
    title: "PluzDocs: Termos e Assinatura Digital",
    description: "Elimine o papel físico da sua clínica. Envie contratos, termos de consentimento livre e esclarecido (TCLE) e fichas para o paciente assinar digitalmente pelo celular.",
    bullets: [
      "Assinaturas digitais com validade jurídica aceita em todo o território nacional.",
      "Envio automático do link do documento via WhatsApp antes da consulta.",
      "Anexação automática do termo assinado no prontuário eletrônico do paciente.",
      "Modelos prontos de termos de estética, preenchimento e cirurgias em geral."
    ],
    ctaText: "Testar Assinatura Digital",
  },
  pluzsite: {
    badge: "Portal do Paciente",
    title: "PluzSite: Site e Agendamento Online da Clínica",
    description: "Tenha um portal profissional com o nome da sua clínica. Seus pacientes encontram os tratamentos oferecidos, conhecem a equipe e agendam sozinhos na hora.",
    bullets: [
      "Portal responsivo e moderno otimizado para celulares e redes sociais.",
      "Grade de agendamento online integrada em tempo real com a agenda física.",
      "Configuração de procedimentos que podem ou não ser agendados online.",
      "Integração perfeita com o link da bio para impulsionar agendamentos no Instagram."
    ],
    ctaText: "Criar Site da Minha Clínica",
  },
  pluznotas: {
    badge: "Módulo Fiscal",
    title: "PluzNotas: Emissão Fiscal com 1 Clique",
    description: "Acelere a emissão de notas fiscais de serviço da sua clínica. Integração nativa com as prefeituras para faturar consultas e tratamentos de forma rápida e segura.",
    bullets: [
      "Emissão de NFS-e diretamente a partir do recebimento da consulta.",
      "Cálculo automático de impostos retidos de acordo com o regime tributário da clínica.",
      "Envio automático da nota fiscal em PDF e XML para o e-mail do paciente.",
      "Relatório consolidado para contabilidade com total de notas emitidas no mês."
    ],
    ctaText: "Facilitar Minhas Notas",
  },
  "link-da-bio": {
    badge: "Marketing Médico",
    title: "Link da Bio Profissional para Redes Sociais",
    description: "Otimize o tráfego do seu Instagram. Agrupe seus contatos, canais de atendimento e o agendamento online da clínica em uma única página personalizada e de carregamento ultrarrápido.",
    bullets: [
      "Layout clean Notion-inspired que valoriza a marca da sua clínica.",
      "Botão de agendamento online destacado com maior taxa de conversão.",
      "Links de contato direto e localização integrados em um clique.",
      "Métricas de visualização e cliques para monitorar a conversão das redes."
    ],
    ctaText: "Criar Meu Link da Bio",
  },
};

export default async function FeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const content = FEATURES_DATA[slug];

  if (!content) {
    return (
      <div className="flex flex-col min-h-screen bg-white">
        <Navbar />
        <main className="flex-grow flex flex-col items-center justify-center pt-32 pb-20 px-6 text-center space-y-6">
          <h1 className="text-3xl font-extrabold text-[#1A1A1A]">Recurso não encontrado</h1>
          <p className="text-text-muted text-sm max-w-md">
            Desculpe, o recurso especificado não pôde ser localizado ou foi movido para outra seção.
          </p>
          <Link href="/" className="bg-primary text-white font-bold px-6 py-2.5 rounded-lg text-xs hover:bg-primary/95 transition-all">
            Voltar para a Página Inicial
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const isDark = content.darkTheme;

  return (
    <div className={`flex flex-col min-h-screen ${isDark ? "bg-[#1A1A2E] text-white" : "bg-white text-[#1A1A1A]"}`}>
      <Navbar />

      <main className="flex-grow pt-24 pb-20">
        {/* Hero do Recurso */}
        <section className={`py-16 md:py-24 border-b border-[#E5E7EB]/10 relative overflow-hidden ${isDark ? "bg-[#1A1A2E]" : "bg-[#F8F8F6]"}`}>
          {isDark ? (
            <div className="absolute inset-0 grid-pattern-dark opacity-35 pointer-events-none" />
          ) : (
            <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
          )}

          {/* Glow Decorative */}
          {isDark && (
            <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-accent/20 rounded-full filter blur-[100px] pointer-events-none" />
          )}

          <div className="max-w-5xl mx-auto px-6 relative z-10 space-y-6 text-center md:text-left">
            <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
              isDark ? "bg-accent/20 border-accent/30 text-accent" : "bg-primary/5 border-primary/10 text-primary"
            }`}>
              {content.badge}
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              {content.title}
            </h1>
            <p className={`text-sm md:text-base leading-relaxed max-w-3xl ${isDark ? "text-white/80" : "text-text-muted"}`}>
              {content.description}
            </p>
          </div>
        </section>

        {/* Detalhes e Benefícios */}
        <section className="max-w-5xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Lista Benefícios */}
            <div className="space-y-6">
              <h2 className="text-xl md:text-2xl font-extrabold">Por que utilizar a nossa solução?</h2>
              <div className="space-y-4">
                {content.bullets.map((bullet, idx) => (
                  <div key={idx} className="flex items-start space-x-3 text-xs md:text-sm">
                    <CheckCircle className={`w-5 h-5 shrink-0 mt-0.5 ${isDark ? "text-accent" : "text-emerald-500"}`} />
                    <p className={isDark ? "text-white/80" : "text-[#4B5563]"}>{bullet}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Caixa CTA Interna */}
            <div className={`p-8 rounded-2xl border text-center space-y-6 ${
              isDark ? "bg-[#16213E]/60 border-white/10" : "bg-[#F8F8F6] border-[#E5E7EB]"
            }`}>
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 text-accent">
                {slug === "agenda" ? <Calendar className="w-6 h-6" /> : <Sparkles className="w-6 h-6" />}
              </div>
              <h3 className="text-lg font-bold">Impulsione sua operação clínica</h3>
              <p className={`text-xs ${isDark ? "text-white/70" : "text-text-muted"} leading-relaxed`}>
                Chega de retrabalho com planilhas e processos manuais. Comece a economizar horas de trabalho da recepção e aumente o faturamento.
              </p>
              <div className="space-y-3">
                <a
                  href={LINKS.signup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-accent hover:bg-accent/95 text-white font-bold text-xs rounded-lg flex items-center justify-center space-x-1.5 shadow-sm transition-all"
                >
                  <span>{content.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={LINKS.whatsapp_sales}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3 border rounded-lg font-semibold text-xs flex items-center justify-center space-x-1.5 transition-all ${
                    isDark ? "border-white/20 hover:bg-white/5" : "border-[#E5E7EB] hover:bg-[#F8F8F6]"
                  }`}
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
                  <span>Falar com Especialista</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
export async function generateStaticParams() {
  return [
    { slug: "agenda" },
    { slug: "atendimentos" },
    { slug: "crm" },
    { slug: "financeiro" },
    { slug: "estoque" },
    { slug: "vendas" },
    { slug: "pluzchat" },
    { slug: "pluzia" },
    { slug: "automacoes" },
    { slug: "disparos" },
    { slug: "pluzdocs" },
    { slug: "pluzsite" },
    { slug: "pluznotas" },
    { slug: "link-da-bio" },
  ];
}
