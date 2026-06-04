"use client";

import React from "react";
import { useClinic } from "@/hooks/useClinic";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Calendar, Plus } from "lucide-react";

export default function AgendaPage() {
  const { activeClinic } = useClinic();

  return (
    <div className="h-full flex flex-col justify-between space-y-6">
      {/* Cabeçalho de Ações da Página */}
      <div className="flex items-center justify-between border-b border-[#E8E8E5] pb-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-semibold text-[#1A1A1A]">Agenda</h1>
            <Badge variant="success" withDot>
              Operando
            </Badge>
          </div>
          <p className="text-xs text-[#6B6B6B]">
            Gerencie os agendamentos e horários de funcionamento da clínica{" "}
            <span className="font-semibold">{activeClinic?.name}</span>.
          </p>
        </div>
        <Button variant="primary" className="text-xs">
          <Plus className="w-3.5 h-3.5 mr-1.5" /> Novo Agendamento
        </Button>
      </div>

      {/* Área Provisória do Calendário */}
      <div className="flex-1 bg-white border border-[#E8E8E5] rounded-[8px] p-12 flex flex-col items-center justify-center text-center space-y-4 shadow-sm min-h-[400px]">
        <div className="w-12 h-12 rounded-full bg-[#2B6CB0]/10 flex items-center justify-center text-[#2B6CB0]">
          <Calendar className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-[#1A1A1A]">
            Calendário da Clínica
          </h3>
          <p className="text-xs text-[#6B6B6B] max-w-sm">
            Aqui será renderizado o calendário interativo integrado com FullCalendar. A estrutura base do frontend está rodando perfeitamente.
          </p>
        </div>
      </div>
    </div>
  );
}
