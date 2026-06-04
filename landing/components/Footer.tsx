import React from "react";
import Link from "next/link";
import { LINKS } from "@/lib/constants";
import { Calendar, MessageSquare, Shield, FileText } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#E5E7EB] text-sm text-[#4B5563]">
      {/* Seção Principal */}
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12">
        {/* Coluna 1: Marca */}
        <div className="lg:col-span-2 space-y-4">
          <Link href="/" className="flex items-center space-x-2 select-none group">
            <div className="w-8 h-8 rounded-[8px] bg-primary flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-[1.03]">
              <Calendar className="w-4 h-4 text-accent fill-accent/10" />
            </div>
            <span className="text-base font-bold tracking-tight text-[#1A1A1A]">
              Secretária <span className="text-accent">Pluz</span>
            </span>
          </Link>
          <p className="max-w-xs text-xs text-text-muted leading-relaxed">
            Plataforma completa de gestão, CRM e secretária com Inteligência Artificial para clínicas e consultórios médicos e de estética.
          </p>
          <div className="flex space-x-3 pt-2">
            <a
              href={LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-[#E5E7EB] flex items-center justify-center text-text-muted hover:text-accent hover:border-accent/40 transition-colors"
              aria-label="Instagram"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href={LINKS.whatsapp_sales}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-[#E5E7EB] flex items-center justify-center text-text-muted hover:text-accent hover:border-accent/40 transition-colors"
              aria-label="WhatsApp Vendas"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Coluna 2: Recursos */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider">Recursos</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/recursos/agenda" className="hover:text-accent transition-colors">
                Agenda inteligente
              </Link>
            </li>
            <li>
              <Link href="/recursos/crm" className="hover:text-accent transition-colors">
                CRM e Funil de Leads
              </Link>
            </li>
            <li>
              <Link href="/recursos/pluzia" className="hover:text-accent transition-colors">
                PluzIA (Secretária IA)
              </Link>
            </li>
            <li>
              <Link href="/recursos/pluzchat" className="hover:text-accent transition-colors">
                PluzChat (Multi-agentes)
              </Link>
            </li>
            <li>
              <Link href="/recursos/atendimentos" className="hover:text-accent transition-colors">
                Prontuário Digital
              </Link>
            </li>
          </ul>
        </div>

        {/* Coluna 3: Institucional */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider">Institucional</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/planos" className="hover:text-accent transition-colors">
                Planos & Preços
              </Link>
            </li>
            <li>
              <Link href="/demo" className="hover:text-accent transition-colors">
                Agendar Demonstração
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-accent transition-colors">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/termos" className="hover:text-accent transition-colors flex items-center space-x-1">
                <FileText className="w-3.5 h-3.5 inline text-text-muted" />
                <span>Termos de Uso</span>
              </Link>
            </li>
            <li>
              <Link href="/privacidade" className="hover:text-accent transition-colors flex items-center space-x-1">
                <Shield className="w-3.5 h-3.5 inline text-text-muted" />
                <span>Privacidade</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Coluna 4: Contato */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-[#1A1A1A] uppercase tracking-wider">Suporte & Vendas</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <a href={LINKS.whatsapp_sales} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                Falar com Consultor
              </a>
            </li>
            <li>
              <a href={LINKS.whatsapp_support} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                Suporte Técnico
              </a>
            </li>
            <li className="text-[10px] text-text-muted mt-2 leading-relaxed">
              Dúvidas ou feedbacks:<br />
              <span className="text-[#1A1A1A] font-semibold">suporte@secretariapluz.com.br</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Faixa Inferior */}
      <div className="border-t border-[#E5E7EB] bg-[#F8F8F6] py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-[11px] text-text-muted gap-4">
          <span>
            © {new Date().getFullYear()} Secretária Pluz. Todos os direitos reservados.
          </span>
          <span className="text-center md:text-right">
            Desenvolvido sob o projeto Pluz Tech. CNPJ: 00.000.000/0001-00 (Exemplo)
          </span>
        </div>
      </div>
    </footer>
  );
}
