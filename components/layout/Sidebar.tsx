"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppStore } from "@/store/useAppStore";
import { Avatar } from "@/components/ui/Avatar";
import {
  Calendar,
  BarChart3,
  Users,
  TrendingUp,
  Stethoscope,
  Package,
  DollarSign,
  MessageSquare,
  FileText,
  ShoppingCart,
  Zap,
  Palette,
  Settings,
  ChevronDown,
  ChevronRight,
  LogOut,
  ChevronLeft,
  Menu,
} from "lucide-react";

interface MenuItem {
  label: string;
  href?: string;
  icon: React.ComponentType<any>;
  badge?: number;
  subMenu?: { label: string; href: string }[];
}

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen, toggleSidebar, clinicUser, activeClinic } = useAppStore();
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({});

  const toggleSubMenu = (menuLabel: string) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [menuLabel]: !prev[menuLabel],
    }));
  };

  const menuItems: MenuItem[] = [
    { label: "Agenda", href: "/app/agenda", icon: Calendar },
    { label: "Dashboard", href: "/app/dashboard", icon: BarChart3 },
    {
      label: "Contatos",
      icon: Users,
      subMenu: [
        { label: "Pacientes", href: "/app/contatos/pacientes" },
        { label: "Profissionais", href: "/app/contatos/profissionais" },
        { label: "Fornecedores", href: "/app/contatos/fornecedores" },
        { label: "Leads", href: "/app/contatos/leads" },
        { label: "Todos os contatos", href: "/app/contatos" },
        { label: "Aniversariantes", href: "/app/contatos/aniversariantes" },
        { label: "Frequência", href: "/app/contatos/frequencia" },
      ],
    },
    { label: "CRM", href: "/app/crm", icon: TrendingUp },
    {
      label: "Atendimentos",
      icon: Stethoscope,
      subMenu: [
        { label: "Listagem", href: "/app/atendimentos" },
        { label: "Atestados e prescrições", href: "/app/atendimentos/atestados" },
        { label: "Guias SP/SADT", href: "/app/atendimentos/guias" },
      ],
    },
    {
      label: "Estoque",
      icon: Package,
      subMenu: [
        { label: "Controle", href: "/app/estoque" },
        { label: "Lotes e validades", href: "/app/estoque/lotes" },
        { label: "Giro", href: "/app/estoque/giro" },
        { label: "Contagem", href: "/app/estoque/contagem" },
        { label: "Compras", href: "/app/estoque/compras" },
        { label: "Marcas", href: "/app/estoque/marcas" },
      ],
    },
    {
      label: "Financeiro",
      icon: DollarSign,
      subMenu: [
        { label: "Visão geral", href: "/app/financeiro" },
        { label: "Contas a receber", href: "/app/financeiro/contas-receber" },
        { label: "Contas a pagar", href: "/app/financeiro/contas-pagar" },
        { label: "Relatórios", href: "/app/financeiro/relatorios" },
      ],
    },
    {
      label: "Comunicação",
      icon: MessageSquare,
      subMenu: [
        { label: "Canais de atendimento", href: "/app/comunicacao/canais" },
        { label: "Modelos de mensagens", href: "/app/comunicacao/modelos" },
        { label: "Disparos", href: "/app/comunicacao/disparos" },
        { label: "Central de notificações", href: "/app/comunicacao/notificacoes" },
      ],
    },
    { label: "Documentos", href: "/app/documentos", icon: FileText },
    {
      label: "Vendas",
      icon: ShoppingCart,
      subMenu: [
        { label: "Visão geral", href: "/app/vendas" },
        { label: "Relatório de pacotes", href: "/app/vendas/pacotes" },
      ],
    },
    { label: "Automações", href: "/app/automacoes", icon: Zap },
    { label: "Marketing", href: "/app/marketing", icon: Palette },
    { label: "Configurações", href: "/app/configuracoes", icon: Settings },
  ];

  const handleLogout = async () => {
    // Implementação de logout posterior
    console.log("Sair");
  };

  return (
    <aside
      className={`h-screen border-r border-[#E8E8E5] bg-[#FBFBFA] flex flex-col justify-between select-none transition-all duration-200 ease-in-out ${
        sidebarOpen ? "w-[240px]" : "w-[52px]"
      }`}
    >
      {/* Topo / Marca */}
      <div className="flex items-center justify-between h-12 px-3 border-b border-[#E8E8E5] overflow-hidden">
        {sidebarOpen ? (
          <div className="flex items-center space-x-2 font-sans">
            <Zap className="w-4 h-4 text-[#2B6CB0] fill-[#2B6CB0]/15 flex-shrink-0" />
            <span className="text-sm font-bold tracking-tight text-[#1A1A1A]">
              Secretária <span className="text-[#2B6CB0]">Pluz</span>
            </span>
          </div>
        ) : (
          <Zap className="w-4 h-4 text-[#2B6CB0] mx-auto flex-shrink-0" />
        )}
        
        {sidebarOpen && (
          <button
            onClick={toggleSidebar}
            className="p-1 rounded hover:bg-[#F1F1EF] text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Conteúdo Central - Menu */}
      <div className="flex-1 overflow-y-auto px-2 py-3 space-y-1 scrollbar-thin">
        {!sidebarOpen && (
          <button
            onClick={toggleSidebar}
            className="w-full flex items-center justify-center p-2 rounded hover:bg-[#F1F1EF] text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors mb-2"
          >
            <Menu className="w-4 h-4" />
          </button>
        )}

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isSubMenu = !!item.subMenu;
          const isExpanded = expandedMenus[item.label];
          
          // Verificar se o menu ou algum sub-item está ativo
          const isMenuRouteActive = item.href ? pathname === item.href : false;
          const isAnySubRouteActive = item.subMenu
            ? item.subMenu.some((sub) => pathname === sub.href)
            : false;
          const isActive = isMenuRouteActive || isAnySubRouteActive;

          return (
            <div key={item.label} className="w-full">
              {isSubMenu ? (
                // Menu com Sub-menu
                <div>
                  <button
                    onClick={() => sidebarOpen ? toggleSubMenu(item.label) : toggleSidebar()}
                    className={`w-full flex items-center p-2 rounded-[6px] transition-colors ${
                      isActive
                        ? "bg-[#E8E8E5] text-[#1A1A1A]"
                        : "text-[#6B6B6B] hover:text-[#1A1A1A] hover:bg-[#F1F1EF]"
                    }`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    {sidebarOpen && (
                      <span className="ml-2.5 text-sm font-medium flex-1 text-left">
                        {item.label}
                      </span>
                    )}
                    {sidebarOpen && (
                      isExpanded ? (
                        <ChevronDown className="w-3.5 h-3.5 text-[#9B9B9B]" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-[#9B9B9B]" />
                      )
                    )}
                  </button>

                  {/* Sub-menu expansível */}
                  {sidebarOpen && isExpanded && (
                    <div className="pl-6 pr-1 py-1 space-y-1 animate-in slide-in-from-top-1 duration-150">
                      {item.subMenu!.map((sub) => {
                        const isSubActive = pathname === sub.href;
                        return (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            className={`block p-1.5 rounded-[6px] text-xs font-medium transition-colors ${
                              isSubActive
                                ? "bg-[#F1F1EF] text-[#1A1A1A]"
                                : "text-[#6B6B6B] hover:text-[#1A1A1A] hover:bg-[#F1F1EF]/50"
                            }`}
                          >
                            {sub.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                // Menu Link Simples
                <Link
                  href={item.href!}
                  className={`flex items-center p-2 rounded-[6px] transition-colors ${
                    isActive
                      ? "bg-[#E8E8E5] text-[#1A1A1A]"
                      : "text-[#6B6B6B] hover:text-[#1A1A1A] hover:bg-[#F1F1EF]"
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  {sidebarOpen && (
                    <span className="ml-2.5 text-sm font-medium flex-1 text-left">
                      {item.label}
                    </span>
                  )}
                  {item.badge !== undefined && sidebarOpen && (
                    <span className="px-1.5 py-0.5 rounded-full bg-[#2B6CB0]/15 text-[#2B6CB0] text-[10px] font-bold">
                      {item.badge}
                    </span>
                  )}
                </Link>
              )}
            </div>
          );
        })}
      </div>

      {/* Rodapé / Usuário */}
      <div className="p-2 border-t border-[#E8E8E5]">
        {sidebarOpen ? (
          <div className="flex items-center justify-between p-1.5 rounded-[6px] hover:bg-[#F1F1EF] transition-colors">
            <div className="flex items-center space-x-2.5 min-w-0">
              <Avatar
                name={clinicUser?.name || "Usuário"}
                color={clinicUser?.avatar_color}
                size="sm"
              />
              <div className="flex flex-col min-w-0 leading-tight">
                <span className="text-xs font-semibold text-[#1A1A1A] truncate">
                  {clinicUser?.name || "Carregando..."}
                </span>
                <span className="text-[10px] text-[#6B6B6B] truncate">
                  {activeClinic?.name || "Clínica"}
                </span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="p-1 rounded text-[#6B6B6B] hover:text-[#DC2626] hover:bg-red-50 transition-colors"
              title="Sair"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center p-2 rounded hover:bg-[#F1F1EF] text-[#6B6B6B] hover:text-[#DC2626] transition-colors"
            title="Sair"
          >
            <LogOut className="w-4 h-4" />
          </button>
        )}
      </div>
    </aside>
  );
}
