"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LINKS } from "@/lib/constants";
import { Calendar, ChevronDown, Menu, X, ArrowRight, Zap, ChevronRight } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => {
    setMenuOpen(false);
    setMegaMenuOpen(false);
  };

  const megaMenuData = {
    gestao: {
      title: "Gestão",
      items: [
        { label: "Agenda inteligente", desc: "Grade médica com inteligência de conflitos e salas.", slug: "agenda" },
        { label: "Atendimentos e prontuário", desc: "Prontuário digital customizável e histórico clínico.", slug: "atendimentos" },
        { label: "CRM e leads", desc: "Funil de captação e triagem integrado ao WhatsApp.", slug: "crm" },
        { label: "Financeiro completo", desc: "Fluxo de caixa, conciliação e comissões automáticas.", slug: "financeiro" },
        { label: "Estoque", desc: "Controle de lotes, validades e giro de produtos.", slug: "estoque" },
        { label: "Vendas e pacotes", desc: "Controle de sessões, validades de planos e pacotes.", slug: "vendas" },
      ],
    },
    comunicacao: {
      title: "Comunicação & IA",
      items: [
        { label: "PluzChat", desc: "WhatsApp integrado ao sistema com multi-atendentes.", slug: "pluzchat" },
        { label: "PluzIA", desc: "Secretária virtual com IA que atende e agenda 24h.", slug: "pluzia" },
        { label: "Automações", desc: "Disparos automáticos por alteração de status.", slug: "automacoes" },
        { label: "Disparos em massa", desc: "Campanhas ativas para reativação de pacientes.", slug: "disparos" },
      ],
    },
    adicionais: {
      title: "Adicionais",
      items: [
        { label: "PluzDocs", desc: "Assinatura digital e envio automático de anamneses.", slug: "pluzdocs" },
        { label: "PluzSite", desc: "Portal do paciente com agendamento online e bio.", slug: "pluzsite" },
        { label: "PluzNotas", desc: "Emissão fiscal e notas de serviço com 1 clique.", slug: "pluznotas" },
        { label: "Link da Bio", desc: "Árvore de links e agendamento para redes sociais.", slug: "link-da-bio" },
      ],
    },
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full h-16 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-md border-b border-[#E5E7EB] shadow-sm"
            : "bg-transparent border-b border-transparent"
        } ${pathname !== "/" && scrolled ? "bg-white" : ""}`}
      >
        <div className="max-w-7xl mx-auto w-full h-full flex items-center justify-between px-6 md:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 select-none group" onClick={closeMenu}>
            <div className="w-8 h-8 rounded-[8px] bg-primary flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-[1.03]">
              <Calendar className="w-4 h-4 text-accent fill-accent/10" />
            </div>
            <span className={`text-base font-bold tracking-tight transition-colors ${
              scrolled || pathname !== "/" ? "text-[#1A1A1A]" : "text-white"
            }`}>
              Secretária <span className="text-accent">Pluz</span>
            </span>
          </Link>

          {/* Links Desktop */}
          <nav className="hidden lg:flex items-center space-x-8 text-sm font-semibold select-none">
            {/* Dropdown Recursos */}
            <div
              className="relative"
              onMouseEnter={() => setMegaMenuOpen(true)}
              onMouseLeave={() => setMegaMenuOpen(false)}
            >
              <button
                className={`flex items-center space-x-1 transition-colors py-2 cursor-pointer ${
                  scrolled || pathname !== "/" ? "text-[#4B5563] hover:text-accent" : "text-white/80 hover:text-white"
                } ${megaMenuOpen ? "text-accent! font-bold" : ""}`}
              >
                <span>Recursos</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${megaMenuOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Mega Menu Dropdown */}
              {megaMenuOpen && (
                <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[920px] bg-white border border-[#E5E7EB] rounded-[12px] p-6 shadow-md grid grid-cols-3 gap-8 animate-in fade-in slide-in-from-top-2 duration-200">
                  {/* Coluna 1: Gestão */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-accent uppercase tracking-widest border-b border-[#E5E7EB] pb-2">
                      {megaMenuData.gestao.title}
                    </h4>
                    <div className="space-y-3">
                      {megaMenuData.gestao.items.map((item) => (
                        <Link
                          key={item.label}
                          href={`/recursos/${item.slug}`}
                          className="block rounded-lg p-2 hover:bg-[#F8F8F6] group transition-colors"
                        >
                          <div className="text-xs font-semibold text-[#1A1A1A] group-hover:text-accent flex items-center justify-between">
                            <span>{item.label}</span>
                            <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0" />
                          </div>
                          <p className="text-[10px] text-text-muted mt-0.5 leading-snug">{item.desc}</p>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Coluna 2: Comunicação & IA */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-accent-2 uppercase tracking-widest border-b border-[#E5E7EB] pb-2">
                      {megaMenuData.comunicacao.title}
                    </h4>
                    <div className="space-y-3">
                      {megaMenuData.comunicacao.items.map((item) => (
                        <Link
                          key={item.label}
                          href={`/recursos/${item.slug}`}
                          className="block rounded-lg p-2 hover:bg-[#F8F8F6] group transition-colors"
                        >
                          <div className="text-xs font-semibold text-[#1A1A1A] group-hover:text-accent-2 flex items-center justify-between">
                            <span>{item.label}</span>
                            <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0" />
                          </div>
                          <p className="text-[10px] text-text-muted mt-0.5 leading-snug">{item.desc}</p>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Coluna 3: Adicionais */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold text-primary uppercase tracking-widest border-b border-[#E5E7EB] pb-2">
                      {megaMenuData.adicionais.title}
                    </h4>
                    <div className="space-y-3">
                      {megaMenuData.adicionais.items.map((item) => (
                        <Link
                          key={item.label}
                          href={`/recursos/${item.slug}`}
                          className="block rounded-lg p-2 hover:bg-[#F8F8F6] group transition-colors"
                        >
                          <div className="text-xs font-semibold text-[#1A1A1A] group-hover:text-primary flex items-center justify-between">
                            <span>{item.label}</span>
                            <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0" />
                          </div>
                          <p className="text-[10px] text-text-muted mt-0.5 leading-snug">{item.desc}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/planos"
              className={`transition-colors ${
                scrolled || pathname !== "/" ? "text-[#4B5563] hover:text-accent" : "text-white/80 hover:text-white"
              } ${pathname === "/planos" ? "text-accent font-bold" : ""}`}
            >
              Planos
            </Link>

            <Link
              href="/demo"
              className={`transition-colors ${
                scrolled || pathname !== "/" ? "text-[#4B5563] hover:text-accent" : "text-white/80 hover:text-white"
              } ${pathname === "/demo" ? "text-accent font-bold" : ""}`}
            >
              Demonstração
            </Link>

            <Link
              href="/blog"
              className={`transition-colors ${
                scrolled || pathname !== "/" ? "text-[#4B5563] hover:text-accent" : "text-white/80 hover:text-white"
              }`}
            >
              Blog
            </Link>
          </nav>

          {/* Botões Desktop */}
          <div className="hidden lg:flex items-center space-x-4 select-none">
            <Link
              href={LINKS.signin}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-4 py-2 text-sm font-semibold rounded-md border transition-all ${
                scrolled || pathname !== "/"
                  ? "border-[#E5E7EB] text-[#1A1A1A] hover:bg-[#F8F8F6]"
                  : "border-white/20 text-white hover:bg-white/10"
              }`}
            >
              Entrar
            </Link>
            <Link
              href={LINKS.signup}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:bg-accent/95 text-white px-5 py-2 text-sm font-semibold rounded-md flex items-center space-x-1 shadow-md hover:shadow-lg transition-all"
            >
              <span>Testar grátis</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={toggleMenu}
            className={`lg:hidden focus:outline-none p-1 rounded-md cursor-pointer ${
              scrolled || pathname !== "/" ? "text-[#1A1A1A] hover:bg-[#F8F8F6]" : "text-white hover:bg-white/10"
            }`}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-white lg:hidden flex flex-col pt-20 px-6 pb-6 shadow-lg animate-in fade-in slide-in-from-right duration-250">
          <div className="flex-1 overflow-y-auto space-y-6">
            {/* Links principais mobile */}
            <div className="flex flex-col space-y-4">
              <span className="text-xs font-bold text-accent uppercase tracking-widest pb-1 border-b border-[#E5E7EB]">
                Recursos
              </span>
              <div className="grid grid-cols-2 gap-3 pl-2">
                <Link href="/recursos/agenda" onClick={closeMenu} className="text-sm font-semibold text-[#1A1A1A]">Agenda</Link>
                <Link href="/recursos/crm" onClick={closeMenu} className="text-sm font-semibold text-[#1A1A1A]">CRM & Leads</Link>
                <Link href="/recursos/pluzia" onClick={closeMenu} className="text-sm font-semibold text-[#1A1A1A]">PluzIA</Link>
                <Link href="/recursos/pluzchat" onClick={closeMenu} className="text-sm font-semibold text-[#1A1A1A]">PluzChat</Link>
                <Link href="/recursos/pluzdocs" onClick={closeMenu} className="text-sm font-semibold text-[#1A1A1A]">PluzDocs</Link>
                <Link href="/recursos/pluzsite" onClick={closeMenu} className="text-sm font-semibold text-[#1A1A1A]">PluzSite</Link>
              </div>

              <span className="text-xs font-bold text-[#6B7280] uppercase tracking-widest pt-2 pb-1 border-b border-[#E5E7EB]">
                Navegação
              </span>
              <div className="flex flex-col space-y-3 pl-2">
                <Link href="/planos" onClick={closeMenu} className="text-sm font-semibold text-[#1A1A1A]">Planos & Preços</Link>
                <Link href="/demo" onClick={closeMenu} className="text-sm font-semibold text-[#1A1A1A]">Demonstração</Link>
                <Link href="/blog" onClick={closeMenu} className="text-sm font-semibold text-[#1A1A1A]">Blog</Link>
              </div>
            </div>
          </div>

          {/* Botões mobile */}
          <div className="border-t border-[#E5E7EB] pt-6 flex flex-col space-y-3">
            <Link
              href={LINKS.signin}
              target="_blank"
              onClick={closeMenu}
              className="w-full text-center py-2.5 border border-[#E5E7EB] text-[#1A1A1A] font-semibold rounded-md hover:bg-[#F8F8F6]"
            >
              Entrar
            </Link>
            <Link
              href={LINKS.signup}
              target="_blank"
              onClick={closeMenu}
              className="w-full text-center py-2.5 bg-accent text-white font-semibold rounded-md flex items-center justify-center space-x-1.5 shadow-md"
            >
              <span>Testar grátis</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
