"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { useAppStore } from "@/store/useAppStore";
import { Avatar } from "@/components/ui/Avatar";
import { Bell, ShieldCheck, ShieldAlert, Smartphone } from "lucide-react";

export function Header() {
  const pathname = usePathname();
  const { activeClinic, clinicUser } = useAppStore();

  // Gerar o Breadcrumb básico com base na rota
  const getBreadcrumbs = () => {
    const paths = pathname.split("/").filter((p) => p && p !== "app");
    if (paths.length === 0) return [{ label: "Agenda", active: true }];

    const routeNames: Record<string, string> = {
      agenda: "Agenda",
      dashboard: "Dashboard",
      crm: "CRM",
      contatos: "Contatos",
      pacientes: "Pacientes",
      profissionais: "Profissionais",
      fornecedores: "Fornecedores",
      leads: "Leads",
      aniversariantes: "Aniversariantes",
      frequencia: "Frequência",
      atendimentos: "Atendimentos",
      atestados: "Atestados e prescrições",
      guias: "Guias SP/SADT",
      estoque: "Estoque",
      lotes: "Lotes e validades",
      giro: "Giro",
      contagem: "Contagem",
      compras: "Compras",
      marcas: "Marcas",
      financeiro: "Financeiro",
      "contas-receber": "Contas a receber",
      "contas-pagar": "Contas a pagar",
      relatorios: "Relatórios",
      comunicacao: "Comunicação",
      canais: "Canais de atendimento",
      modelos: "Modelos de mensagens",
      disparos: "Disparos",
      notificacoes: "Central de notificações",
      documentos: "Documentos",
      vendas: "Vendas",
      pacotes: "Relatório de pacotes",
      automacoes: "Automações",
      marketing: "Marketing",
      configuracoes: "Configurações",
    };

    return paths.map((path, index) => {
      const isLast = index === paths.length - 1;
      return {
        label: routeNames[path] || path.charAt(0).toUpperCase() + path.slice(1),
        active: isLast,
      };
    });
  };

  const breadcrumbs = getBreadcrumbs();
  const waConnected = activeClinic?.whatsapp_status === "connected";

  return (
    <header className="h-12 border-b border-[#E8E8E5] bg-white flex items-center justify-between px-6 select-none flex-shrink-0">
      {/* Esquerda: Breadcrumb */}
      <nav className="flex items-center space-x-1.5 text-xs font-medium text-[#6B6B6B]">
        <span className="hover:text-[#1A1A1A] transition-colors cursor-pointer">
          Secretária Pluz
        </span>
        {breadcrumbs.map((crumb, idx) => (
          <React.Fragment key={crumb.label}>
            <span>/</span>
            <span
              className={`transition-colors ${
                crumb.active ? "text-[#1A1A1A] font-semibold" : "hover:text-[#1A1A1A] cursor-pointer"
              }`}
            >
              {crumb.label}
            </span>
          </React.Fragment>
        ))}
      </nav>

      {/* Direita: Ações rápidas */}
      <div className="flex items-center space-x-4">
        {/* Status WhatsApp */}
        <div
          className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-[4px] border text-[10px] font-bold uppercase tracking-wider select-none ${
            waConnected
              ? "bg-[#16A34A]/5 text-[#16A34A] border-[#16A34A]/15"
              : "bg-[#DC2626]/5 text-[#DC2626] border-[#DC2626]/15"
          }`}
          title={waConnected ? "WhatsApp Conectado" : "WhatsApp Desconectado"}
        >
          <Smartphone className="w-3 h-3 flex-shrink-0" />
          <span className="hidden sm:inline">WhatsApp:</span>
          <span className="flex items-center gap-1 font-extrabold">
            <span
              className={`w-1.5 h-1.5 rounded-full inline-block ${
                waConnected ? "bg-[#16A34A] animate-pulse" : "bg-[#DC2626]"
              }`}
            />
            {waConnected ? "Ativo" : "Off"}
          </span>
        </div>

        {/* Notificações */}
        <button className="relative p-1 rounded-md text-[#6B6B6B] hover:text-[#1A1A1A] hover:bg-[#F1F1EF] transition-colors">
          <Bell className="w-4.5 h-4.5" />
          {/* Ponto indicador de novas notificações */}
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#DC2626] border border-white" />
        </button>

        {/* Perfil Mini */}
        <div className="flex items-center space-x-2 border-l border-[#E8E8E5] pl-4">
          <Avatar
            name={clinicUser?.name || "Usuário"}
            color={clinicUser?.avatar_color}
            size="sm"
          />
        </div>
      </div>
    </header>
  );
}
